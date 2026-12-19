<?php
/**
 * Plugin Name: MMDU ERP Date Sheet API
 * Description: Answers /api/web_display_exam_date_sheet/{year} (GET) and /api/web_display_get_date_sheet (POST) on this domain by forwarding them to the ERP with server-side credentials. Used by the Angular exam date sheet page. Settings → ERP Date Sheet.
 * Version: 1.0.0
 * Requires PHP: 7.4
 *
 * Why this exists: nginx serves the Angular build as static files and hands every
 * other path to WordPress, so this is the only server-side code that runs for
 * /api/... on www.mmumullana.org. It mirrors the Express routes in server.ts
 * (production SSR) and src/proxy.conf.mjs (ng serve).
 *
 * Credentials, first match wins (never put them in the Angular code):
 *   1. wp-config.php:  define('MMDU_ERP_AUTHORIZATION', 'Basic ...'); define('MMDU_ERP_API_KEY', '...');
 *   2. env vars:       ERP_AUTHORIZATION / ERP_API_KEY
 *   3. wp-admin:       Settings → ERP Date Sheet
 */

if (!defined('ABSPATH')) {
    exit;
}

const MMDU_ERP_OPTION     = 'mmdu_erp_date_sheet';
const MMDU_ERP_TIMEOUT    = 20;
const MMDU_ERP_DETAIL_KEYS = ['exam_index_id', 'institute_id', 'programme_id', 'course_duration_type', 'sem_year'];

// Before themes/other plugins do any work, so these requests never render a page.
add_action('plugins_loaded', 'mmdu_erp_route', 0);

function mmdu_erp_config(): array
{
    $saved = get_option(MMDU_ERP_OPTION, []);
    $saved = is_array($saved) ? $saved : [];

    $pick = function ($constant, $env, $key, $default = '') use ($saved) {
        if (defined($constant) && (string) constant($constant) !== '') {
            return (string) constant($constant);
        }
        $value = getenv($env);
        if ($value !== false && $value !== '') {
            return $value;
        }
        return isset($saved[$key]) && $saved[$key] !== '' ? (string) $saved[$key] : $default;
    };

    return [
        'base' => rtrim($pick('MMDU_ERP_BASE_URL', 'ERP_BASE_URL', 'base_url', 'https://academics.mmumullana.org'), '/'),
        'auth' => $pick('MMDU_ERP_AUTHORIZATION', 'ERP_AUTHORIZATION', 'authorization'),
        'key'  => $pick('MMDU_ERP_API_KEY', 'ERP_API_KEY', 'api_key'),
    ];
}

/** Sends a JSON response and stops WordPress. $body is a raw JSON string or data to encode. */
function mmdu_erp_send(int $status, $body): void
{
    status_header($status);
    nocache_headers();
    header('Cache-Control: no-store');
    header('Content-Type: application/json; charset=utf-8');
    echo is_string($body) ? $body : wp_json_encode($body);
    exit;
}

function mmdu_erp_route(): void
{
    $path = parse_url(isset($_SERVER['REQUEST_URI']) ? $_SERVER['REQUEST_URI'] : '', PHP_URL_PATH);
    if (!is_string($path) || strpos($path, '/api/web_display_') !== 0) {
        return;
    }
    $method = isset($_SERVER['REQUEST_METHOD']) ? strtoupper($_SERVER['REQUEST_METHOD']) : 'GET';

    // GET /api/web_display_exam_date_sheet[/{year}]
    if (preg_match('#^/api/web_display_exam_date_sheet(?:/([^/]*))?/?$#', $path, $m)) {
        if ($method !== 'GET' && $method !== 'HEAD') {
            mmdu_erp_send(405, ['status' => false, 'error' => 'Method not allowed.']);
        }
        $year = isset($m[1]) ? $m[1] : '';
        // Appended to the upstream URL, so only a plain 4-digit year is allowed.
        if ($year !== '' && !preg_match('/^\d{4}$/', $year)) {
            mmdu_erp_send(400, ['status' => false, 'error' => 'Invalid year.']);
        }
        mmdu_erp_relay(
            'GET exam_date_sheet' . ($year !== '' ? ' ' . $year : ''),
            '/api/web_display_exam_date_sheet' . ($year !== '' ? '/' . $year : ''),
            ['method' => 'GET']
        );
    }

    // POST /api/web_display_get_date_sheet — only the fields the ERP expects are forwarded.
    if (preg_match('#^/api/web_display_get_date_sheet/?$#', $path)) {
        if ($method !== 'POST') {
            mmdu_erp_send(405, ['status' => false, 'error' => 'Method not allowed.']);
        }
        $input = json_decode((string) file_get_contents('php://input'), true);
        $input = is_array($input) ? $input : [];

        $payload = [];
        foreach (MMDU_ERP_DETAIL_KEYS as $key) {
            if (!isset($input[$key]) || $input[$key] === '' || !is_scalar($input[$key])) {
                mmdu_erp_send(400, ['status' => false, 'error' => 'Missing date sheet parameters.']);
            }
            $payload[$key] = $input[$key];
        }

        mmdu_erp_relay(
            'POST get_date_sheet exam_index_id=' . $payload['exam_index_id'],
            '/api/web_display_get_date_sheet',
            ['method' => 'POST', 'headers' => ['Content-Type' => 'application/json'], 'body' => wp_json_encode($payload)]
        );
    }

    // Any other /api/web_display_* path is not ours to answer — let WordPress 404 it.
}

/** Calls the ERP and relays its status + JSON body unchanged. Always exits. */
function mmdu_erp_relay(string $label, string $path, array $args): void
{
    $cfg = mmdu_erp_config();
    if ($cfg['auth'] === '' || $cfg['key'] === '') {
        error_log("[mmdu-erp] $label: ERP credentials are not configured");
        mmdu_erp_send(500, ['status' => false, 'error' => 'Exam date sheet service is not configured.']);
    }

    $args['timeout']     = MMDU_ERP_TIMEOUT;
    $args['redirection'] = 0;
    $args['headers']     = array_merge(isset($args['headers']) ? $args['headers'] : [], [
        'Accept'        => 'application/json',
        'Authorization' => $cfg['auth'],
        'X-API-KEY'     => $cfg['key'],
    ]);

    $started  = microtime(true);
    $response = wp_remote_request($cfg['base'] . $path, $args);
    $ms       = (int) round((microtime(true) - $started) * 1000);

    if (is_wp_error($response)) {
        $timedOut = stripos($response->get_error_message(), 'timed out') !== false;
        error_log("[mmdu-erp] $label: " . ($timedOut ? 'timed out' : 'request failed') . " ({$ms}ms) " . $response->get_error_message());
        mmdu_erp_send($timedOut ? 504 : 502, ['status' => false, 'error' => 'Unable to reach exam date sheet service.']);
    }

    $status = (int) wp_remote_retrieve_response_code($response);
    $body   = (string) wp_remote_retrieve_body($response);

    json_decode($body);
    if (json_last_error() !== JSON_ERROR_NONE) {
        error_log("[mmdu-erp] $label: upstream returned non-JSON (status $status, {$ms}ms)");
        mmdu_erp_send(502, ['status' => false, 'error' => 'Invalid response from exam date sheet service.']);
    }

    if ($status >= 400 || (defined('WP_DEBUG') && WP_DEBUG)) {
        error_log("[mmdu-erp] $label -> $status ({$ms}ms)");
    }
    mmdu_erp_send($status ?: 502, $body);
}

// ── wp-admin settings (Settings → ERP Date Sheet) ─────────────────────────────

add_action('admin_menu', function () {
    add_options_page('ERP Date Sheet', 'ERP Date Sheet', 'manage_options', 'mmdu-erp-date-sheet', 'mmdu_erp_settings_page');
});

add_action('admin_init', function () {
    register_setting('mmdu_erp_date_sheet', MMDU_ERP_OPTION, [
        'type'              => 'array',
        'sanitize_callback' => 'mmdu_erp_sanitize',
        'default'           => [],
    ]);
});

/** Blank secret fields keep the stored value, so saving the form never wipes them. */
function mmdu_erp_sanitize($input): array
{
    $old   = get_option(MMDU_ERP_OPTION, []);
    $old   = is_array($old) ? $old : [];
    $input = is_array($input) ? $input : [];

    $base = isset($input['base_url']) ? esc_url_raw(trim($input['base_url'])) : '';
    $auth = isset($input['authorization']) ? trim(sanitize_text_field($input['authorization'])) : '';
    $key  = isset($input['api_key']) ? trim(sanitize_text_field($input['api_key'])) : '';

    return [
        'base_url'      => $base !== '' ? $base : 'https://academics.mmumullana.org',
        'authorization' => $auth !== '' ? $auth : (isset($old['authorization']) ? $old['authorization'] : ''),
        'api_key'       => $key !== '' ? $key : (isset($old['api_key']) ? $old['api_key'] : ''),
    ];
}

function mmdu_erp_settings_page(): void
{
    if (!current_user_can('manage_options')) {
        return;
    }
    $saved = get_option(MMDU_ERP_OPTION, []);
    $saved = is_array($saved) ? $saved : [];
    $cfg   = mmdu_erp_config();
    ?>
    <div class="wrap">
        <h1>ERP Date Sheet API</h1>
        <p>Serves <code>/api/web_display_exam_date_sheet/{year}</code> and <code>/api/web_display_get_date_sheet</code> for the exam date sheet page.
            Values defined in <code>wp-config.php</code> or environment variables override this form.</p>
        <p>Status: <strong><?php echo ($cfg['auth'] !== '' && $cfg['key'] !== '') ? 'credentials configured' : 'credentials missing'; ?></strong>
            — <a href="<?php echo esc_url(home_url('/api/web_display_exam_date_sheet/' . gmdate('Y'))); ?>" target="_blank" rel="noopener">test this year's date sheet</a></p>
        <form method="post" action="options.php">
            <?php settings_fields('mmdu_erp_date_sheet'); ?>
            <table class="form-table" role="presentation">
                <tr>
                    <th scope="row"><label for="mmdu-erp-base">ERP base URL</label></th>
                    <td><input id="mmdu-erp-base" class="regular-text" type="url" name="<?php echo esc_attr(MMDU_ERP_OPTION); ?>[base_url]"
                               value="<?php echo esc_attr(isset($saved['base_url']) ? $saved['base_url'] : 'https://academics.mmumullana.org'); ?>"></td>
                </tr>
                <tr>
                    <th scope="row"><label for="mmdu-erp-auth">Authorization header</label></th>
                    <td><input id="mmdu-erp-auth" class="regular-text" type="password" autocomplete="new-password" name="<?php echo esc_attr(MMDU_ERP_OPTION); ?>[authorization]"
                               placeholder="<?php echo !empty($saved['authorization']) ? 'saved — leave blank to keep' : 'Basic …'; ?>"></td>
                </tr>
                <tr>
                    <th scope="row"><label for="mmdu-erp-key">X-API-KEY</label></th>
                    <td><input id="mmdu-erp-key" class="regular-text" type="password" autocomplete="new-password" name="<?php echo esc_attr(MMDU_ERP_OPTION); ?>[api_key]"
                               placeholder="<?php echo !empty($saved['api_key']) ? 'saved — leave blank to keep' : ''; ?>"></td>
                </tr>
            </table>
            <?php submit_button(); ?>
        </form>
    </div>
    <?php
}

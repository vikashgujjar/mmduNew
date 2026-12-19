<?php
declare(strict_types=1);

// Exam date sheet proxy v2.
// ERP credentials — simplest option: paste them here. This file runs on the
// server, so its contents are never sent to the browser. Leave empty to use
// env vars or exam-date-sheet-proxy.config.php instead (see below).
const ERP_AUTHORIZATION_INLINE = '';
const ERP_API_KEY_INLINE = '';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$allowedOrigin = 'https://www.mmumullana.org';
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

if ($origin !== '' && $origin !== $allowedOrigin) {
    http_response_code(403);
    echo json_encode(['error' => 'Origin not allowed']);
    exit;
}

if ($origin === $allowedOrigin) {
    header('Access-Control-Allow-Origin: ' . $allowedOrigin);
    header('Vary: Origin');
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? 'list';

if ($method === 'OPTIONS') {
    header('Allow: GET, POST, OPTIONS');
    http_response_code(204);
    exit;
}

if ($action === 'list' && $method === 'GET') {
    $year = $_GET['year'] ?? '';

    if ($year !== '' && !preg_match('/^\d{4}$/', $year)) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid year']);
        exit;
    }

    $upstreamUrl = 'https://academics.mmumullana.org/api/web_display_exam_date_sheet'
        . ($year !== '' ? '/' . $year : '');
} elseif ($action === 'detail' && $method === 'POST') {
    $upstreamUrl = 'https://academics.mmumullana.org/api/web_display_get_date_sheet';
} else {
    header('Allow: GET, POST, OPTIONS');
    http_response_code(405);
    echo json_encode(['error' => 'Unsupported request']);
    exit;
}

// Credentials: env vars if the host passes them to PHP (PHP-FPM usually doesn't),
// otherwise exam-date-sheet-proxy.config.php — one folder above the web root
// if the hosting allows it, else next to this file. It's a .php file, so
// requesting it over HTTP returns nothing.
$config = [];
foreach ([dirname(__DIR__) . '/exam-date-sheet-proxy.config.php', __DIR__ . '/exam-date-sheet-proxy.config.php'] as $configFile) {
    if (@is_file($configFile)) {
        $loaded = require $configFile;
        $config = is_array($loaded) ? $loaded : [];
        break;
    }
}

$authorization = ERP_AUTHORIZATION_INLINE ?: (getenv('ERP_AUTHORIZATION') ?: (string) ($config['ERP_AUTHORIZATION'] ?? ''));
$apiKey = ERP_API_KEY_INLINE ?: (getenv('ERP_API_KEY') ?: (string) ($config['ERP_API_KEY'] ?? ''));

if (!$authorization || !$apiKey) {
    // Says where it looked (file names only, never values) so a wrong upload is easy to spot.
    http_response_code(500);
    echo json_encode([
        'error'   => 'ERP credentials are not configured',
        'version' => 'v2',
        'checked' => [
            'inline'                      => false,
            'env'                         => false,
            'config_above_web_root'       => @is_file(dirname(__DIR__) . '/exam-date-sheet-proxy.config.php'),
            'config_next_to_this_file'    => @is_file(__DIR__ . '/exam-date-sheet-proxy.config.php'),
        ],
    ]);
    exit;
}

$headers = [
    'Authorization: ' . $authorization,
    'X-API-KEY: ' . $apiKey,
    'Accept: application/json',
];

$body = false;

if ($method === 'POST') {
    $body = file_get_contents('php://input');
    $payload = json_decode($body ?: '', true);

    if (!is_array($payload)) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid JSON body']);
        exit;
    }

    $requiredFields = [
        'exam_index_id',
        'institute_id',
        'programme_id',
        'course_duration_type',
        'sem_year',
    ];

    foreach ($requiredFields as $field) {
        if (!array_key_exists($field, $payload)) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing required field: ' . $field]);
            exit;
        }
    }

    $body = json_encode(array_intersect_key(
        $payload,
        array_flip($requiredFields)
    ));

    $headers[] = 'Content-Type: application/json';
}

if (!function_exists('curl_init')) {
    http_response_code(500);
    echo json_encode(['error' => 'PHP cURL extension is unavailable']);
    exit;
}

$ch = curl_init($upstreamUrl);

curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FOLLOWLOCATION => false,
    CURLOPT_CONNECTTIMEOUT => 5,
    CURLOPT_TIMEOUT => 20,
    CURLOPT_HTTPHEADER => $headers,
    CURLOPT_CUSTOMREQUEST => $method,
]);

if ($method === 'POST') {
    curl_setopt($ch, CURLOPT_POSTFIELDS, $body);
}

$response = curl_exec($ch);
$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$error = curl_error($ch);

curl_close($ch);

if ($response === false) {
    error_log('Exam date sheet proxy failed: ' . $error);
    http_response_code(502);
    echo json_encode(['error' => 'Unable to reach ERP service']);
    exit;
}

http_response_code($status ?: 502);
echo $response;
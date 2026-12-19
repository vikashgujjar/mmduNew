// Dev-server proxy — used by `ng serve` only (angular.json → serve.options.proxyConfig).
// Production does NOT use this file: there the same /api/web_display_* routes are
// served by the Express server in server.ts.
//
// ERP credentials come from the project-root .env file (see .env.example), never source.
try {
  process.loadEnvFile();
} catch {
  // no .env file — rely on real environment variables
}

const { ERP_AUTHORIZATION, ERP_API_KEY } = process.env;
if (!ERP_AUTHORIZATION || !ERP_API_KEY) {
  console.warn('[proxy] ERP_AUTHORIZATION / ERP_API_KEY not set — exam date sheet API calls will fail. See .env.example');
}

const erp = {
  target: process.env.ERP_BASE_URL || 'https://academics.mmumullana.org',
  secure: true,
  changeOrigin: true,
  logLevel: 'debug',
  headers: {
    ...(ERP_AUTHORIZATION && { Authorization: ERP_AUTHORIZATION }),
    ...(ERP_API_KEY && { 'X-API-KEY': ERP_API_KEY }),
  },
};

// Order matters: the specific ERP routes must stay above the generic /api fallback.
export default {
  // Exam date sheet: ComponentLoaderService calls exam-date-sheet-proxy.php, which
  // on live is a PHP file. ng serve can't run PHP, so do the same job here: map
  // the PHP URL to the matching ERP endpoint and add the .env credentials.
  //   ?year=2026      -> GET  /api/web_display_exam_date_sheet/2026
  //   ?action=detail  -> POST /api/web_display_get_date_sheet
  '/exam-date-sheet-proxy.php': {
    ...erp,
    rewrite: (path) => {
      const params = new URL(path, 'http://localhost').searchParams;
      if (params.get('action') === 'detail') return '/api/web_display_get_date_sheet';
      const year = params.get('year');
      return '/api/web_display_exam_date_sheet' + (year ? '/' + encodeURIComponent(year) : '');
    },
  },
  '/api/web_display_exam_date_sheet': erp,
  '/api/web_display_get_date_sheet': erp,
  '/api': {
    target: 'https://web.mm-edu.in',
    secure: false,
    changeOrigin: true,
    logLevel: 'debug',
    pathRewrite: {
      '^/api': '',
    },
  },
};

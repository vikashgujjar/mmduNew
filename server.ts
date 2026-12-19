import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine } from '@angular/ssr';
import express from 'express';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import AppServerModule from './src/main.server';

// ── Environment ───────────────────────────────────────────────────────────────
// ERP credentials live in server-side env vars only (see .env.example). A local
// .env file is loaded when present; on the live server set real env vars
// (pm2 / systemd) or place a .env next to where the server is started.
try {
  (process as any).loadEnvFile?.();
} catch {
  // no .env file — rely on real environment variables
}

const ERP_BASE_URL      = (process.env['ERP_BASE_URL'] || 'https://academics.mmumullana.org').replace(/\/+$/, '');
const ERP_AUTHORIZATION = process.env['ERP_AUTHORIZATION'] || '';
const ERP_API_KEY       = process.env['ERP_API_KEY'] || '';
const ERP_TIMEOUT_MS    = 20_000;

if (!ERP_AUTHORIZATION || !ERP_API_KEY) {
  console.warn('[api] ERP_AUTHORIZATION / ERP_API_KEY not set — exam date sheet API routes will return 500.');
}

// ── SSR page cache ────────────────────────────────────────────────────────────
// Caches fully-rendered HTML so repeat hits bypass Angular engine entirely.
// TTL = 5 min; max 500 entries (evicted oldest-first via Map insertion order).
interface CacheEntry { html: string; ts: number }
const PAGE_CACHE = new Map<string, CacheEntry>();
const CACHE_TTL   = 5 * 60 * 1000;
const CACHE_MAX   = 500;

function getCached(key: string): string | null {
  const entry = PAGE_CACHE.get(key);
  if (!entry) return null;
  if (Date.now() - entry.ts > CACHE_TTL) { PAGE_CACHE.delete(key); return null; }
  return entry.html;
}

function setCached(key: string, html: string): void {
  if (PAGE_CACHE.size >= CACHE_MAX) {
    PAGE_CACHE.delete(PAGE_CACHE.keys().next().value!);
  }
  PAGE_CACHE.set(key, { html, ts: Date.now() });
}

// ── ERP API proxy ─────────────────────────────────────────────────────────────
// The ERP API rejects the browser's CORS preflight (OPTIONS) with 401, so it
// can't be called with auth headers directly from the browser. Proxying it
// same-origin avoids the preflight and keeps the credentials out of the bundle.
// proxy.conf.mjs does the same job under `ng serve`.

/** Calls the ERP and relays its status + JSON body. Never throws. */
async function relayErp(res: express.Response, label: string, path: string, init: RequestInit = {}): Promise<void> {
  res.setHeader('Cache-Control', 'no-store');

  if (!ERP_AUTHORIZATION || !ERP_API_KEY) {
    console.error(`[api] ${label}: ERP credentials are not configured`);
    res.status(500).json({ status: false, error: 'Exam date sheet service is not configured.' });
    return;
  }

  const started = Date.now();
  try {
    const upstream = await fetch(`${ERP_BASE_URL}${path}`, {
      ...init,
      headers: {
        ...(init.headers as Record<string, string> | undefined),
        'Accept': 'application/json',
        'Authorization': ERP_AUTHORIZATION,
        'X-API-KEY': ERP_API_KEY,
      },
      signal: AbortSignal.timeout(ERP_TIMEOUT_MS),
    });

    const text = await upstream.text();
    console.log(`[api] ${label} -> ${upstream.status} (${Date.now() - started}ms)`);

    let data: unknown;
    try {
      data = JSON.parse(text);
    } catch {
      console.error(`[api] ${label}: upstream returned non-JSON (status ${upstream.status})`);
      res.status(502).json({ status: false, error: 'Invalid response from exam date sheet service.' });
      return;
    }

    res.status(upstream.status).json(data);
  } catch (err: any) {
    const timedOut = err?.name === 'TimeoutError';
    console.error(`[api] ${label}: ${timedOut ? 'timed out' : 'request failed'} (${Date.now() - started}ms)`, err?.message);
    res.status(timedOut ? 504 : 502).json({ status: false, error: 'Unable to reach exam date sheet service.' });
  }
}

function apiRouter(): express.Router {
  const api = express.Router();

  // ③ Exam date sheet list. Year is optional but, if present, must be a plain
  // 4-digit year — it is appended to the upstream URL, so this also stops the
  // route being used to proxy arbitrary paths.
  api.get('/web_display_exam_date_sheet/:year?', (req: express.Request, res: express.Response) => {
    const { year } = req.params;
    if (year && !/^\d{4}$/.test(year)) {
      res.setHeader('Cache-Control', 'no-store');
      res.status(400).json({ status: false, error: 'Invalid year.' });
      return;
    }

    const path = year ? `/api/web_display_exam_date_sheet/${year}` : '/api/web_display_exam_date_sheet';
    return relayErp(res, `GET exam_date_sheet${year ? ' ' + year : ''}`, path);
  });

  // ④ Exam date sheet detail (paper-wise schedule for a single exam).
  // Only the fields the ERP expects are forwarded.
  api.post('/web_display_get_date_sheet', express.json({ limit: '10kb' }), (req: express.Request, res: express.Response) => {
    const { exam_index_id, institute_id, programme_id, course_duration_type, sem_year } = req.body ?? {};
    if ([exam_index_id, institute_id, programme_id, course_duration_type, sem_year].some(v => v === undefined || v === null || v === '')) {
      res.setHeader('Cache-Control', 'no-store');
      res.status(400).json({ status: false, error: 'Missing date sheet parameters.' });
      return;
    }

    return relayErp(res, `POST get_date_sheet exam_index_id=${exam_index_id}`, '/api/web_display_get_date_sheet', {
      method : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body   : JSON.stringify({ exam_index_id, institute_id, programme_id, course_duration_type, sem_year }),
    });
  });

  // Any other /api/* path (or wrong method) is a JSON 404 — never fall
  // through to the SSR catch-all, which would answer with HTML.
  api.use((req: express.Request, res: express.Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.status(404).json({ status: false, error: 'Not found.' });
  });

  return api;
}

export function app(): express.Express {
  const server = express();

  // ① Gzip/Brotli compress ALL responses (static assets + SSR HTML)
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const compression = require('compression');
  server.use(compression({ level: 6, threshold: 1024 }));

  const serverDistFolder  = dirname(fileURLToPath(import.meta.url));
  const browserDistFolder = resolve(serverDistFolder, '../browser');
  const indexHtml         = join(serverDistFolder, 'index.server.html');

  const commonEngine = new CommonEngine();

  server.set('view engine', 'html');
  server.set('views', browserDistFolder);

  // ② API routes first, so neither static files nor the SSR catch-all can answer /api/*
  server.use('/api', apiRouter());

  // Static assets — 1-year immutable cache (content-hashed filenames)
  server.use(
    express.static(browserDistFolder, {
      maxAge      : '1y',
      index       : false,
      etag        : true,
      lastModified: true,
      setHeaders(res, filePath) {
        if (/.(woff2?|ttf|otf|eot|webp|png|jpe?g|svg|avif|gif|ico)$/i.test(filePath)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        }
      },
    })
  );

  // ⑤ SSR routes — render once, cache 5 min server-side, short browser cache
  server.get('**', (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const { protocol, originalUrl, baseUrl, headers } = req;

    // Skip requests with a file extension (handled by static middleware above)
    if (/.w{2,5}$/.test(originalUrl.split('?')[0])) return next();

    const cacheKey = req.url;
    const cached   = getCached(cacheKey);

    if (cached) {
      res.setHeader('X-Cache',       'HIT');
      res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
      res.setHeader('Content-Type',  'text/html; charset=utf-8');
      return res.send(cached);
    }

    commonEngine
      .render({
        bootstrap       : AppServerModule,
        documentFilePath: indexHtml,
        url             : `${protocol}://${headers.host}${originalUrl}`,
        publicPath      : browserDistFolder,
        providers       : [{ provide: APP_BASE_HREF, useValue: baseUrl }],
      })
      .then((html) => {
        setCached(cacheKey, html);
        res.setHeader('X-Cache',       'MISS');
        res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
        res.setHeader('Content-Type',  'text/html; charset=utf-8');
        res.send(html);
      })
      .catch((err: any) => next(err));
  });

  return server;
}

function run(): void {
  const port = process.env['PORT'] || 4000;
  const server = app();
  server.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

run();

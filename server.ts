import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine } from '@angular/ssr';
import express from 'express';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import AppServerModule from './src/main.server';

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

  // ② Static assets — 1-year immutable cache (content-hashed filenames)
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

  // ③ SSR routes — render once, cache 5 min server-side, short browser cache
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

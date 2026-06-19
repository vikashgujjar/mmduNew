/**
 * Post-build script: injects <link rel="modulepreload"> for every JS chunk
 * in the browser output directory into index.html.
 *
 * This eliminates the JS critical chain (5,082ms) by letting the browser
 * fetch all chunks in parallel during HTML parsing, rather than discovering
 * them sequentially through the module dependency graph.
 *
 * Run automatically via: npm run build (postbuild hook in package.json)
 */
const fs = require('fs');
const path = require('path');

const BROWSER_DIR = path.join(__dirname, '..', 'dist', 'mmdu', 'browser');
const INDEX_HTML  = path.join(BROWSER_DIR, 'index.html');

if (!fs.existsSync(INDEX_HTML)) {
  console.log('[modulepreload] dist/mmdu/browser/index.html not found — skipping.');
  process.exit(0);
}

// Collect all JS files in the browser output (chunks + main + polyfills)
const jsFiles = fs.readdirSync(BROWSER_DIR).filter(f => f.endsWith('.js'));

// Separate entry scripts from chunks
const entryFiles  = jsFiles.filter(f => f.startsWith('main') || f.startsWith('polyfills'));
const chunkFiles  = jsFiles.filter(f => !entryFiles.includes(f));

// Polyfills and main are already loaded via <script> tags; only modulepreload the chunks
const toPreload = chunkFiles;

if (toPreload.length === 0) {
  console.log('[modulepreload] No chunk files found — skipping.');
  process.exit(0);
}

const preloadTags = toPreload
  .map(f => `  <link rel="modulepreload" href="/${f}">`)
  .join('\n');

let html = fs.readFileSync(INDEX_HTML, 'utf8');

// Inject just before </head>
if (html.includes('<!-- modulepreload-chunks -->')) {
  // Replace existing block on re-run
  html = html.replace(
    /<!-- modulepreload-chunks -->[\s\S]*?<!-- \/modulepreload-chunks -->/,
    `<!-- modulepreload-chunks -->\n${preloadTags}\n  <!-- /modulepreload-chunks -->`
  );
} else {
  html = html.replace(
    '</head>',
    `<!-- modulepreload-chunks -->\n${preloadTags}\n  <!-- /modulepreload-chunks -->\n</head>`
  );
}

fs.writeFileSync(INDEX_HTML, html, 'utf8');
console.log(`[modulepreload] Injected ${toPreload.length} modulepreload hints into index.html`);

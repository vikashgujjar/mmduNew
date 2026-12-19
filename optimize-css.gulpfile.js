const gulp = require("gulp");
const filter = require("gulp-filter");
const purify = require("gulp-purify-css");
const gzip = require("gulp-gzip");
const brotli = require("gulp-brotli");
const rename = require('gulp-rename');
const clean = require("gulp-clean");
const { series, parallel } = require("gulp");

// #1 | Optimize CSS
gulp.task("css", () => {
    return gulp
        .src(["dist/mmdu/browser/*.css", "dist/mmdu/browser/assets/css/*.css"])
        // Scan every prerendered page, not just the home page, so classes used
        // only on inner pages (or in CMS HTML rendered into them) are kept.
        .pipe(purify(["dist/mmdu/browser/*.js", "dist/mmdu/browser/**/*.html"], {
            info: true,
            minify: true,
            rejected: true,
            whitelist: [
                // States toggled by JS at runtime (not in compiled templates)
                '*active*', '*show*', '*open*', '*sticky*',
                // Bootstrap dynamic component states
                '*modal*', '*dropdown*', '*collaps*', '*fade*',
                // Carousel plugin classes injected dynamically
                '*slick*', '*owl*',
                // Animation libraries
                '*animate*', '*wow*',
                // Icon fonts — names often come from API data, not compiled templates
                '*lnr*', '*icofont*', '*fa-*', '*zmdi*', '*flaticon*',
                // Bootstrap responsive display utilities that may be dynamically bound
                '*d-none*', '*d-block*', '*d-flex*', '*d-md-*', '*d-lg-*', '*d-xl-*'
            ]
        }))
        .pipe(gulp.dest("dist/mmdu-optimized/"));
});

// #2 | Generate GZIP files
gulp.task("css-gzip", () => {
    return gulp
        .src("dist/mmdu-optimized/*.css")
        .pipe(gzip({ append: false }))
        .pipe(rename(path => { path.extname = ".gzip" + path.extname; }))
        .pipe(gulp.dest("dist/mmdu-optimized/"));
});

// #3 | Generate BROTLI files
gulp.task("css-br", () => {
    return gulp
        .src("dist/mmdu-optimized/*.css")
        .pipe(brotli.compress())
        .pipe(rename(path => {
            path.extname = ".br" + path.basename.substring(path.basename.lastIndexOf("."));
            path.basename = path.basename.substring(0, path.basename.lastIndexOf("."));
        }))
        .pipe(gulp.dest("dist/mmdu-optimized"));
});

// #4 | Organize Folders (JS and original CSS cleanup)
gulp.task("organize-js", () => {
    return gulp.src("dist/mmdu/browser/*.js")
        .pipe(gulp.dest("dist/mmdu/browser/js/"));
});

gulp.task("clear-root-js", () => {
    return gulp.src(["dist/mmdu/browser/*.js", "dist/mmdu/browser/*.js.map"], {read: false, allowEmpty: true})
        .pipe(clean({force: true}));
});

gulp.task("clear-ng-css", () => {
    return gulp.src("dist/mmdu/browser/*.css", {read: false}).pipe(clean({force: true}));
});

// #5 | Copy optimized CSS to css/ folder (Including the purified .css files)
gulp.task("copy-op-css", () => {
    return gulp.src(["dist/mmdu-optimized/*.css", "dist/mmdu-optimized/*.br.*", "dist/mmdu-optimized/*.gzip.*"])
        .pipe(gulp.dest("dist/mmdu/browser/css/"));
});

const fs = require('fs');
const path = require('path');

// #6 | Point every HTML file at the moved JS/CSS
// Covers the root index.html, index.csr.html, all prerendered route pages
// (dist/mmdu/browser/<route>/index.html) and the SSR template in dist/mmdu/server.
// Only bare filenames that were actually moved into js/ or css/ are rewritten,
// in both src= and href= (script tags, stylesheets, preload/modulepreload links),
// so paths such as assets/fonts/stylesheet.css are left alone.
const BROWSER_DIR = path.join(__dirname, "dist/mmdu/browser");
const SERVER_DIR = path.join(__dirname, "dist/mmdu/server");

function listFiles(dir) {
    return fs.existsSync(dir) ? fs.readdirSync(dir) : [];
}

function htmlFiles(dir, recursive) {
    const out = [];
    for (const entry of listFiles(dir)) {
        const full = path.join(dir, entry);
        const stat = fs.statSync(full);
        if (stat.isDirectory()) {
            if (recursive && entry !== "assets" && entry !== "js" && entry !== "css") out.push(...htmlFiles(full, true));
        } else if (entry.endsWith(".html")) {
            out.push(full);
        }
    }
    return out;
}

gulp.task("update-index", (done) => {
    const movedJs = new Set(listFiles(path.join(BROWSER_DIR, "js")));
    const movedCss = new Set(listFiles(path.join(BROWSER_DIR, "css")));
    const ref = /\b(src|href)=(["'])(\/?)([^"'\/?#]+\.(?:js|css))\2/g;

    const files = [...htmlFiles(BROWSER_DIR, true), ...htmlFiles(SERVER_DIR, false)];
    let changed = 0;
    for (const file of files) {
        const before = fs.readFileSync(file, "utf8");
        const after = before.replace(ref, (m, attr, q, slash, name) => {
            if (name.endsWith(".js") && movedJs.has(name)) return `${attr}=${q}${slash}js/${name}${q}`;
            if (name.endsWith(".css") && movedCss.has(name)) return `${attr}=${q}${slash}css/${name}${q}`;
            return m;
        });
        if (after !== before) {
            fs.writeFileSync(file, after);
            changed++;
        }
    }
    console.log(`[update-index] rewrote asset paths in ${changed} of ${files.length} HTML files`);
    done();
});

// #6b | Rebuild ngsw.json so the service worker's file list and hashes match
// the moved JS and the purified CSS (otherwise the SW fails to install).
gulp.task("ngsw", (done) => {
    if (!fs.existsSync(path.join(BROWSER_DIR, "ngsw.json"))) return done();
    const { execFileSync } = require("child_process");
    execFileSync(process.execPath, [
        // Not listed in the package's "exports", so require.resolve() can't reach it.
        path.join(__dirname, "node_modules/@angular/service-worker/ngsw-config.js"),
        "dist/mmdu/browser",
        "ngsw-config.json",
        "/"
    ], { cwd: __dirname, stdio: "inherit" });
    done();
});

// #7 | Clear temp folder
gulp.task("clear-temp", () => {
    return gulp.src("dist/mmdu-optimized/", { read: false, allowEmpty: true })
        .pipe(clean({ force: true }));
});

exports.default = series(
    "css",
    parallel("css-gzip", "css-br"),
    "organize-js",
    parallel("clear-root-js", "clear-ng-css"),
    "copy-op-css",
    "update-index",
    "ngsw",
    "clear-temp"
);
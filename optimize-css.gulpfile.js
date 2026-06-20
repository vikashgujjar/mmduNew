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
        .pipe(purify(["dist/mmdu/browser/*.js", "dist/mmdu/browser/index.html"], {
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

// #6 | Update index.html paths
gulp.task("update-index", (done) => {
    const indexPath = path.join(__dirname, "dist/mmdu/browser/index.html");
    if (fs.existsSync(indexPath)) {
        let content = fs.readFileSync(indexPath, "utf8");
        content = content.replace(/src="(?!(http|https|\/\/))([^"]+\.js)"/g, 'src="js/$2"');
        content = content.replace(/href="(?!(http|https|\/\/))([^"]+\.css)"/g, 'href="css/$2"');
        fs.writeFileSync(indexPath, content);
    }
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
    "clear-temp"
);
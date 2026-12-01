#!/usr/bin/env node
/*
 * optimize-site-images.cjs
 *
 * Derives the delivered copies of three oversized site images at
 * build time (mirrors scripts/generate-thumbs.cjs: outputs are
 * gitignored and ship with the built tree; the sources in img/
 * stay untouched as the originals).
 *
 *   img/uraura-web.webp (1700x2000, ~741 KB) is displayed at
 *     238 CSS px in Biography and capped by the Gallery modal, so
 *     docs/img/uraura-opt.webp is resized to 640 px wide.
 *   img/shinju.jpg (1920x1080, ~202 KB) and img/couryoku.jpg
 *     (1300x768, ~293 KB) are only ever shown washed out (page
 *     background at opacity 0.1, TOP card slides under overlays
 *     and a blur), so their docs copies are recompressed at a
 *     quality where the difference is invisible in that use.
 *
 * Deterministic for a given sharp version, so check:docs-sync
 * and check:generated stay stable.
 */
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const ROOT = path.join(__dirname, "..");
const SRC_DIR = path.join(ROOT, "img");
const OUT_DIR = path.join(ROOT, "docs", "img");

const JOBS = [
  { src: "uraura-web.webp", out: "uraura-opt.webp", width: 640, format: "webp", quality: 82 },
  { src: "shinju.jpg", out: "shinju-opt.jpg", width: 1600, format: "jpeg", quality: 62 },
  { src: "couryoku.jpg", out: "couryoku-opt.jpg", width: null, format: "jpeg", quality: 60 },
];

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const job of JOBS) {
    const srcPath = path.join(SRC_DIR, job.src);
    const outPath = path.join(OUT_DIR, job.out);
    let pipeline = sharp(srcPath);
    if (job.width) pipeline = pipeline.resize({ width: job.width });
    if (job.format === "webp") pipeline = pipeline.webp({ quality: job.quality });
    else pipeline = pipeline.jpeg({ quality: job.quality, mozjpeg: true });
    const tmpPath = outPath + ".tmp";
    await pipeline.toFile(tmpPath);
    fs.renameSync(tmpPath, outPath);
    const before = fs.statSync(srcPath).size;
    const after = fs.statSync(outPath).size;
    console.log(`optimize-site-images: ${job.out} ${before} -> ${after} bytes`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

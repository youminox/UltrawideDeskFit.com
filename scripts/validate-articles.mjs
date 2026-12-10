#!/usr/bin/env node
/**
 * Validates generated articles in src/content/articles/*.json:
 * - Informational >= 850 words, NO image field, NO <img> in text
 * - Transactional >= 1100 words, valid .webp image < 100 KB in public/images/articles/
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const MAX_BYTES = 100 * 1024;

if (!fs.existsSync(ARTICLES_DIR)) {
  console.log("No articles directory yet.");
  process.exit(0);
}

function countWords(article) {
  const chunks = [
    article.title || "",
    article.directAnswer || "",
    ...(article.sections || []).flatMap((s) => [
      s.heading || "",
      ...(s.paragraphs || []),
      ...(s.bullets || []),
      ...(s.table ? [s.table.headers.join(" "), ...s.table.rows.map((r) => r.join(" "))] : []),
    ]),
    ...(article.quickTable
      ? [article.quickTable.headers.join(" "), ...article.quickTable.rows.map((r) => r.join(" "))]
      : []),
    ...(article.products || []).flatMap((p) => [
      p.name || "",
      p.summary || "",
      ...(p.pros || []),
      ...(p.cons || []),
    ]),
    ...(article.buyingGuide ? [article.buyingGuide.heading || "", ...(article.buyingGuide.paragraphs || [])] : []),
    ...(article.faqs || []).flatMap((f) => [f.question || "", f.answer || ""]),
  ];
  return chunks.join(" ").trim().split(/\s+/).filter(Boolean).length;
}

const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
const errors = [];
let infoCount = 0;
let transCount = 0;

for (const file of files) {
  const full = path.join(ARTICLES_DIR, file);
  const art = JSON.parse(fs.readFileSync(full, "utf8"));
  const wc = countWords(art);

  if (art.type === "informational") {
    infoCount++;
    if (wc < 850) {
      errors.push(`${art.slug} (informational): wordCount ${wc} < 850`);
    }
    if (art.image) {
      errors.push(`${art.slug} (informational): must NOT have image field`);
    }
    if (JSON.stringify(art).includes("<img")) {
      errors.push(`${art.slug} (informational): contains <img> tag`);
    }
  } else if (art.type === "transactional") {
    transCount++;
    if (wc < 1100) {
      errors.push(`${art.slug} (transactional): wordCount ${wc} < 1100`);
    }
    if (!art.image || !art.image.endsWith(".webp")) {
      errors.push(`${art.slug} (transactional): missing .webp image path`);
    } else {
      const imgPath = path.join(ROOT, "public", art.image.replace(/^\//, ""));
      if (!fs.existsSync(imgPath)) {
        errors.push(`${art.slug} (transactional): image file missing at ${imgPath}`);
      } else {
        const size = fs.statSync(imgPath).size;
        if (size >= MAX_BYTES || size < 1000) {
          errors.push(`${art.slug} (transactional): image size invalid (${size} bytes)`);
        }
      }
    }
  } else {
    errors.push(`${file}: invalid type ${art.type}`);
  }
}

if (errors.length > 0) {
  console.error(`ARTICLE VALIDATION FAILED (${errors.length} errors):`);
  errors.slice(0, 30).forEach((e) => console.error(" -", e));
  process.exit(1);
}

console.log(
  `OK: ${files.length} articles validated (${transCount} transactional, ${infoCount} informational), all word minimums met, 0 images in informational, all transactional .webp < 100 KB.`
);

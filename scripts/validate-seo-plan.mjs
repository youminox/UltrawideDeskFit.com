#!/usr/bin/env node
/**
 * Validates data/seo-plan.json for:
 * - Exact counts: 1500 transactional, 100 informational, 1600 total
 * - Zero duplicate slugs, zero duplicate normalized primaryKeywords, zero duplicate titles
 * - Zero cannibalization (no identical normalized keyword stems)
 * - Valid targetTransactionalSlug references and strict image rules
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
if (!fs.existsSync(PLAN_PATH)) {
  console.error("ERROR: data/seo-plan.json not found");
  process.exit(1);
}

const lines = fs
  .readFileSync(PLAN_PATH, "utf8")
  .split("\n")
  .map((l) => l.trim())
  .filter((l) => l.startsWith("{"));

const items = lines.map((l) => JSON.parse(l));

const transactional = items.filter((x) => x.type === "transactional");
const informational = items.filter((x) => x.type === "informational");

const errors = [];

if (transactional.length !== 1500) {
  errors.push(`Expected 1500 transactional items, got ${transactional.length}`);
}
if (informational.length !== 100) {
  errors.push(`Expected 100 informational items, got ${informational.length}`);
}
if (items.length !== 1600) {
  errors.push(`Expected 1600 total items, got ${items.length}`);
}

const slugSet = new Set();
const kwSet = new Set();
const titleSet = new Set();
const transactionalSlugs = new Set(transactional.map((x) => x.slug));

const normalizeKw = (kw) =>
  String(kw || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .sort()
    .join(" ");

for (const item of items) {
  if (slugSet.has(item.slug)) {
    errors.push(`Duplicate slug: ${item.slug}`);
  }
  slugSet.add(item.slug);

  const normKw = normalizeKw(item.primaryKeyword);
  if (kwSet.has(normKw)) {
    errors.push(`Cannibalized/duplicate primaryKeyword (${item.slug}): "${item.primaryKeyword}"`);
  }
  kwSet.add(normKw);

  const normTitle = String(item.title || "").toLowerCase().trim();
  if (titleSet.has(normTitle)) {
    errors.push(`Duplicate title (${item.slug}): "${item.title}"`);
  }
  titleSet.add(normTitle);

  if (item.type === "informational") {
    if (item.requiresImage !== false) {
      errors.push(`Informational item must have requiresImage: false (${item.slug})`);
    }
    if (item.minWords < 850) {
      errors.push(`Informational item minWords < 850 (${item.slug})`);
    }
    if (!transactionalSlugs.has(item.targetTransactionalSlug)) {
      errors.push(`Invalid targetTransactionalSlug on ${item.slug}: ${item.targetTransactionalSlug}`);
    }
  } else if (item.type === "transactional") {
    if (item.requiresImage !== true) {
      errors.push(`Transactional item must have requiresImage: true (${item.slug})`);
    }
    if (item.minWords < 1100) {
      errors.push(`Transactional item minWords < 1100 (${item.slug})`);
    }
    if (!item.uniqueVisualBrief) {
      errors.push(`Transactional item missing uniqueVisualBrief (${item.slug})`);
    }
  } else {
    errors.push(`Unknown type on ${item.slug}: ${item.type}`);
  }
}

if (errors.length > 0) {
  console.error(`VALIDATION FAILED (${errors.length} errors):`);
  errors.slice(0, 25).forEach((e) => console.error(" -", e));
  process.exit(1);
}

console.log(
  `OK: ${transactional.length} transactional, ${informational.length} informational, ${items.length} total, 0 duplicates, 0 cannibalization conflicts.`
);

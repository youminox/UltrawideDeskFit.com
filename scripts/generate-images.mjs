#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for UltrawideDeskFit.com
 * STRICT RULE: ONLY runs for items with type === "transactional" and requiresImage === true.
 * Calls Supabase Edge Function `ultrawidedeskfit-images` (gpt-image-2.5-flare, quality="low", output_format="webp"),
 * compresses via `sharp` to strictly < 100 KB, and enforces anti-similarity in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/ultrawidedeskfit-images";
const TOKEN = "udf-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling (< 100 KB)

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level three-quarter view across a clean home office desk",
  "50mm shallow depth-of-field close-up on a heavy-duty monitor arm C-clamp and desk edge",
  "wide-angle architectural view showing full ultrawide monitor and bookshelf speakers",
  "45-degree diagonal overhead angle highlighting keyboard depth and stand footprint",
  "low-angle side profile emphasizing curved monitor bezel and under-monitor soundbar clearance",
  "28mm studio desk perspective showing dual-QHD 49-inch monitor spanning a wide walnut tabletop",
  "85mm detail shot of VESA mounting plate, articulated aluminum arm joint, and routed cables",
  "straight-on ergonomic seating perspective showing monitor eye-level alignment and desk mat",
];

const ACTIONS = [
  "displaying a clean code editor and spreadsheet side by side",
  "mounted on an articulated gas-spring arm hovering above a compact mechanical keyboard",
  "flanked symmetrically by compact studio monitor speakers on angled isolation pads",
  "paired with a slim under-monitor soundbar and wireless mouse on a felt desk mat",
  "positioned on a solid wood standing desk with neatly tucked cable tray underneath",
  "showing a dual-window productivity layout with generous wrist and notebook clearance",
];

const SETTINGS = [
  "modern minimalist home office with natural oak desk and matte plaster wall",
  "architectural walnut standing desk in a sunlit urban apartment studio",
  "dark matte acoustic-paneled creator workstation with subtle bias lighting",
  "Scandinavian birch countertop desk beside a bright north-facing window",
  "industrial steel-frame 60x30 desk with concrete loft backdrop",
  "compact bedroom corner desk setup optimized for tight space efficiency",
];

const LIGHTINGS = [
  "soft diffused morning daylight from a side window",
  "warm 3500K architectural desk lamp and gentle monitor bias glow",
  "crisp neutral 5000K overhead studio lighting with soft natural shadows",
  "golden late-afternoon sunlight casting clean geometric shadows",
  "balanced overcast daylight with subtle cool ambient reflections",
  "evening warm tungsten accent lamp paired with soft screen luminance",
];

const PALETTES = [
  "matte black aluminum, warm American walnut wood, slate gray felt, brushed steel",
  "natural white oak, anodized silver arm, charcoal desk mat, crisp white wall",
  "deep espresso tabletop, matte black monitor bezel, sage plant accent, warm brass",
  "nordic birch wood, space-gray hardware, soft off-white, muted navy",
  "charcoal ash desk, gunmetal monitor arm, terracotta ceramic mug, warm oak",
  "light maple desktop, matte graphite speakers, slate blue accent, brushed aluminum",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n");
}

function loadPlan() {
  const lines = fs.readFileSync(SEO_PLAN_PATH, "utf8").split("\n").filter(Boolean);
  return lines.map((l) => JSON.parse(l));
}

function pickUniqueCombo(item, usedList) {
  const usedSignatures = new Set(usedList.map((u) => u.signature));
  for (let offset = 0; offset < 128; offset++) {
    const idx = item.id + offset;
    const cameraAngle = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
    const action = ACTIONS[(idx + 1) % ACTIONS.length];
    const setting = SETTINGS[(idx + 2) % SETTINGS.length];
    const lighting = LIGHTINGS[(idx + 3) % LIGHTINGS.length];
    const palette = PALETTES[(idx + 5) % PALETTES.length];
    const signature = `${cameraAngle}|${action}|${setting}|${lighting}|${palette}`;
    if (!usedSignatures.has(signature)) {
      return { cameraAngle, action, setting, lighting, palette, signature };
    }
  }
  const idx = item.id;
  return {
    cameraAngle: CAMERA_ANGLES[idx % CAMERA_ANGLES.length],
    action: ACTIONS[(idx + 2) % ACTIONS.length],
    setting: SETTINGS[(idx + 3) % SETTINGS.length],
    lighting: LIGHTINGS[(idx + 4) % LIGHTINGS.length],
    palette: PALETTES[(idx + 1) % PALETTES.length],
    signature: `fallback-${item.id}-${Date.now()}`,
  };
}

async function compressUnder100KB(buffer, outPath) {
  let width = 960;
  let quality = 76;

  for (let attempt = 0; attempt < 10; attempt++) {
    const out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toBuffer();

    if (out.length < MAX_BYTES) {
      fs.writeFileSync(outPath, out);
      return out.length;
    }

    if (quality > 45) {
      quality -= 8;
    } else {
      width = Math.max(640, Math.round(width * 0.85));
      quality = Math.max(36, quality - 4);
    }
  }

  const finalBuf = await sharp(buffer)
    .resize({ width: 640, withoutEnlargement: true })
    .webp({ quality: 35, effort: 6 })
    .toBuffer();
  fs.writeFileSync(outPath, finalBuf);
  return finalBuf.length;
}

export async function generateImageForItem(item, { force = false } = {}) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`BLOCKED: Refusing image generation for non-transactional item: ${item?.slug}`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (!force && fs.existsSync(outPath) && fs.statSync(outPath).size < MAX_BYTES && fs.statSync(outPath).size > 2000) {
    return { slug: item.slug, skipped: true, bytes: fs.statSync(outPath).size };
  }

  const used = loadUsedPrompts();
  const combo = pickUniqueCombo(item, used);
  const subject = item.uniqueVisualBrief || item.amazonProductFocus || item.title;
  const prompt = `${subject}, ${combo.action}, photographed in a ${combo.setting}, ${combo.cameraAngle}, ${combo.lighting}, color palette of ${combo.palette}`;

  let resJson = null;
  let lastErr = null;

  for (let retry = 0; retry < 3; retry++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-udf-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt,
          size: "landscape",
        }),
      });
      resJson = await res.json();
      if (res.ok && resJson?.ok && resJson?.b64_json) {
        break;
      }
      lastErr = new Error(resJson?.error || `HTTP ${res.status}`);
    } catch (err) {
      lastErr = err;
    }
    await new Promise((r) => setTimeout(r, 1500 * (retry + 1)));
  }

  if (!resJson?.b64_json) {
    throw lastErr || new Error(`Image API failed for ${item.slug}`);
  }

  const rawBuffer = Buffer.from(resJson.b64_json, "base64");
  const finalBytes = await compressUnder100KB(rawBuffer, outPath);

  if (finalBytes >= MAX_BYTES) {
    throw new Error(`Image for ${item.slug} exceeded 100 KB (${finalBytes} bytes)`);
  }

  const filtered = used.filter((u) => u.slug !== item.slug);
  filtered.push({
    slug: item.slug,
    subject,
    action: combo.action,
    setting: combo.setting,
    cameraAngle: combo.cameraAngle,
    lighting: combo.lighting,
    palette: combo.palette,
    signature: combo.signature,
    bytes: finalBytes,
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(filtered);

  return { slug: item.slug, skipped: false, bytes: finalBytes };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const slugIdx = args.indexOf("--slug");
  const force = args.includes("--force");

  if (slugIdx !== -1 && args[slugIdx + 1]) {
    const slug = args[slugIdx + 1];
    const plan = loadPlan();
    const item = plan.find((x) => x.slug === slug);
    if (!item) {
      console.error(`Slug not found in seo-plan.json: ${slug}`);
      process.exit(1);
    }
    const r = await generateImageForItem(item, { force });
    console.log(JSON.stringify(r));
  }
}

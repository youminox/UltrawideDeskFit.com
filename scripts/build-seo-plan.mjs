#!/usr/bin/env node
/**
 * Generates data/seo-plan.json with:
 * - 1,500 unique transactional pages (requiresImage: true, minWords: 1100, targetWords: "1200-1800")
 * - 100 unique informational pages (requiresImage: false, minWords: 850, targetWords: "900-1300")
 * - 0% keyword cannibalization across 8 semantic clusters.
 * Format: compact 1 JSON object per line.
 */
import fs from "node:fs";
import path from "node:path";

const OUT_PATH = path.join(process.cwd(), "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const normKw = (kw) =>
  kw
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .sort()
    .join(" ");

const items = [];
const seenSlugs = new Set();
const seenKws = new Set();
const seenTitles = new Set();
let nextId = 1;

function addItem(entry) {
  const slug = slugify(entry.slug);
  const kwKey = normKw(entry.primaryKeyword);
  const titleKey = entry.title.toLowerCase().trim();
  if (seenSlugs.has(slug) || seenKws.has(kwKey) || seenTitles.has(titleKey)) {
    return false;
  }
  seenSlugs.add(slug);
  seenKws.add(kwKey);
  seenTitles.add(titleKey);
  items.push({
    id: nextId++,
    ...entry,
    slug,
    status: "pending",
  });
  return true;
}

// Helper to fill exact quota for a cluster's transactional items
function addTransactional(cluster, targetCount, candidates) {
  let added = 0;
  for (const c of candidates) {
    if (added >= targetCount) break;
    const ok = addItem({
      type: "transactional",
      cluster,
      slug: c.slug,
      primaryKeyword: c.primaryKeyword,
      searchIntentSummary: c.searchIntentSummary,
      title: c.title,
      targetTransactionalSlug: slugify(c.slug),
      amazonProductFocus: c.amazonProductFocus,
      targetWords: "1200-1800",
      minWords: 1100,
      requiresImage: true,
      uniqueVisualBrief: c.uniqueVisualBrief,
    });
    if (ok) added++;
  }
  if (added < targetCount) {
    throw new Error(`Cluster ${cluster} transactional short: ${added}/${targetCount}`);
  }
}

function addInformational(cluster, targetCount, candidates, defaultTargetSlug) {
  let added = 0;
  for (const c of candidates) {
    if (added >= targetCount) break;
    const ok = addItem({
      type: "informational",
      cluster,
      slug: c.slug,
      primaryKeyword: c.primaryKeyword,
      searchIntentSummary: c.searchIntentSummary,
      title: c.title,
      targetTransactionalSlug: slugify(c.targetTransactionalSlug || defaultTargetSlug),
      amazonProductFocus: c.amazonProductFocus,
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
    });
    if (ok) added++;
  }
  if (added < targetCount) {
    throw new Error(`Cluster ${cluster} informational short: ${added}/${targetCount}`);
  }
}

// ============================================================================
// CLUSTER 1: desk-size-ultrawides (260 transactional, 16 informational)
// ============================================================================
{
  const deskWidths = [36, 40, 42, 44, 46, 47, 48, 50, 52, 54, 55, 59, 60, 63, 64, 66, 68, 70, 72, 74, 78, 80];
  const deskDepths = [18, 20, 22, 24, 26, 28, 30, 32];
  const useCases = ["gaming", "coding", "video editing", "trading", "dual-laptop work", "music production", "MacBook Pro", "compact speakers"];
  const brandDesks = [
    "IKEA Karlby 74-inch", "IKEA Karlby 98-inch", "IKEA Alex 55-inch", "IKEA Malm", "IKEA Lagkapten 55-inch",
    "IKEA Lagkapten 78-inch", "IKEA Utespelare", "IKEA Fredde", "IKEA Idasen", "IKEA Bekant 63-inch",
    "Uplift V2 60x30", "Uplift V2 72x30", "Uplift V2 48x30", "FlexiSpot E7 55x28", "FlexiSpot E7 60x30",
    "Secretlab Magnus Pro", "Secretlab Magnus Pro XL", "Autonomous SmartDesk Pro", "Branch Standing Desk 60x30",
    "Vari Electric Standing Desk 60x30", "L-shaped corner desk 55-inch", "L-shaped corner desk 63-inch",
    "narrow hallway desk 20-inch deep", "dorm room 42-inch desk",
  ];
  const c1Trans = [];
  for (const w of deskWidths) {
    for (const d of deskDepths) {
      c1Trans.push({
        slug: `best-ultrawide-monitor-for-${w}x${d}-desk`,
        primaryKeyword: `best ultrawide monitor for ${w}x${d} desk`,
        searchIntentSummary: `Commercial buyer guide matching outer curved width and stand depth to a ${w}x${d}-inch desk.`,
        title: `Best Ultrawide Monitors for a ${w}x${d} Inch Desk (Clearance & Stand Fit)`,
        amazonProductFocus: `Ultrawide monitor sized for ${w}x${d} inch desk`,
        uniqueVisualBrief: `Ultrawide curved monitor centered on a ${w}-inch wide by ${d}-inch deep desk showing measured speaker and keyboard clearance`,
      });
    }
  }
  for (const bd of brandDesks) {
    for (const size of ["34-inch", "38-inch", "49-inch"]) {
      c1Trans.push({
        slug: `best-${size}-ultrawide-for-${slugify(bd)}`,
        primaryKeyword: `best ${size} ultrawide for ${bd.toLowerCase()}`,
        searchIntentSummary: `Commercial fit guide for ${size} ultrawide monitors on the ${bd} desk.`,
        title: `Best ${size} Ultrawide Monitors for ${bd} Desk (Fit & Arm Guide)`,
        amazonProductFocus: `${size} ultrawide monitor for ${bd}`,
        uniqueVisualBrief: `${size} curved ultrawide monitor installed on a ${bd} desk setup with compact peripherals`,
      });
    }
  }
  for (const w of [48, 55, 60, 72]) {
    for (const u of useCases) {
      c1Trans.push({
        slug: `best-ultrawide-for-${w}-inch-${slugify(u)}-desk`,
        primaryKeyword: `best ultrawide for ${w} inch ${u} desk`,
        searchIntentSummary: `Buyer guide for ${u} ultrawides that fit a ${w}-inch desk with peripheral clearance.`,
        title: `Best Ultrawide Monitors for a ${w}-Inch ${u.replace(/\b\w/g, (l) => l.toUpperCase())} Desk`,
        amazonProductFocus: `Ultrawide monitor for ${w}-inch ${u} desk`,
        uniqueVisualBrief: `${w}-inch ${u} desk workstation with an ultrawide display, keyboard, and studio audio`,
      });
    }
  }
  addTransactional("desk-size-ultrawides", 260, c1Trans);

  const c1Info = [
    {
      slug: "how-to-measure-desk-for-ultrawide-monitor",
      primaryKeyword: "how to measure desk for ultrawide monitor",
      searchIntentSummary: "Step-by-step measurement guide for width, depth, curvature, and speaker room.",
      title: "How to Measure Your Desk for an Ultrawide Monitor (Width, Depth & Speakers)",
      amazonProductFocus: "Compact-stand 34-inch ultrawide monitor",
    },
    {
      slug: "minimum-desk-depth-for-ultrawide-monitor",
      primaryKeyword: "minimum desk depth for ultrawide monitor",
      searchIntentSummary: "Technical breakdown of minimum viewing distance and stand depth on 20–30 inch desks.",
      title: "Minimum Desk Depth for an Ultrawide Monitor: 20\", 24\", 28\" & 30\" Guide",
      amazonProductFocus: "Heavy-duty VESA monitor arm",
    },
    {
      slug: "will-34-inch-ultrawide-fit-48-inch-desk",
      primaryKeyword: "will a 34 inch ultrawide fit on a 48 inch desk",
      searchIntentSummary: "Exact clearance math for a 32-inch outer width monitor on a 48-inch tabletop.",
      title: "Will a 34-Inch Ultrawide Fit on a 48-Inch Desk? Exact Speaker & Stand Math",
      amazonProductFocus: "34-inch curved ultrawide monitor",
    },
    {
      slug: "will-49-inch-ultrawide-fit-60-inch-desk",
      primaryKeyword: "will a 49 inch ultrawide fit on a 60 inch desk",
      searchIntentSummary: "Clearance calculation for 45.1-inch and 47-inch curved 49ers on a 60-inch desk.",
      title: "Will a 49-Inch Ultrawide Fit on a 60-Inch Desk? Remaining Space Breakdown",
      amazonProductFocus: "49-inch 1000R ultrawide monitor",
    },
    {
      slug: "24-inch-deep-desk-ultrawide-viewing-distance",
      primaryKeyword: "24 inch deep desk ultrawide viewing distance",
      searchIntentSummary: "Ergonomic viewing distance formulas for shallow 24-inch desks.",
      title: "24-Inch Deep Desk Ultrawide Viewing Distance: Eye Strain & Stand Solutions",
      amazonProductFocus: "Low-profile monitor arm for 24-inch desk",
    },
    {
      slug: "how-much-space-does-ultrawide-stand-take",
      primaryKeyword: "how much desk space does an ultrawide monitor stand take",
      searchIntentSummary: "Comparing V-leg, flat-plate, and VESA arm desk footprints.",
      title: "How Much Desk Space Does an Ultrawide Monitor Stand Actually Take?",
      amazonProductFocus: "Gas-spring VESA monitor arm",
    },
    {
      slug: "ikea-karlby-ultrawide-desk-sag-weight-guide",
      primaryKeyword: "ikea karlby ultrawide monitor sag weight limit",
      searchIntentSummary: "Load capacity and center-leg support rules for IKEA Karlby with heavy ultrawides.",
      title: "IKEA Karlby & Ultrawide Monitors: Preventing Sag and Clamp Damage",
      amazonProductFocus: "Steel monitor mount reinforcement plate",
    },
    {
      slug: "l-shaped-corner-desk-ultrawide-placement-guide",
      primaryKeyword: "l shaped corner desk ultrawide monitor placement",
      searchIntentSummary: "Corner vs wing placement geometry for curved ultrawides on L-desks.",
      title: "L-Shaped Corner Desk Ultrawide Placement: Diagonal Depth vs. Side Wing",
      amazonProductFocus: "Long-reach articulated monitor arm",
    },
    {
      slug: "curved-vs-flat-ultrawide-desk-width-difference",
      primaryKeyword: "curved vs flat ultrawide outer width difference",
      searchIntentSummary: "Chord length geometry showing how 1000R/1500R/1800R curves shrink outer width.",
      title: "How Much Desk Width Does Monitor Curvature (1000R vs 1800R) Actually Save?",
      amazonProductFocus: "1000R curved ultrawide monitor",
    },
    {
      slug: "how-to-fit-pc-tower-and-ultrawide-on-desk",
      primaryKeyword: "how to fit pc tower and ultrawide monitor on desk",
      searchIntentSummary: "Width budgeting for mid-tower cases alongside 34\" and 49\" displays.",
      title: "Fitting a PC Tower and Ultrawide Monitor on One Desk: Width & Clearance Guide",
      amazonProductFocus: "Under-desk PC tower mount",
    },
    {
      slug: "30-inch-deep-desk-benefits-for-ultrawide",
      primaryKeyword: "why 30 inch deep desk is better for ultrawide",
      searchIntentSummary: "Comparing 24-inch vs 30-inch depth for keyboard ergonomics and speaker toe-in.",
      title: "24-Inch vs. 30-Inch Desk Depth for Ultrawide Monitors: Comfort & Clearance",
      amazonProductFocus: "60x30 solid wood standing desk",
    },
    {
      slug: "glass-desk-ultrawide-monitor-weight-safety",
      primaryKeyword: "can a glass desk hold an ultrawide monitor",
      searchIntentSummary: "Tempered glass thickness limits and why C-clamps shatter glass tops.",
      title: "Can a Glass Desk Safely Hold an Ultrawide Monitor or VESA Clamp?",
      amazonProductFocus: "Freestanding heavy-duty monitor stand",
    },
    {
      slug: "ultrawide-monitor-overhang-wall-clearance",
      primaryKeyword: "ultrawide monitor wall clearance behind desk",
      searchIntentSummary: "Accounting for rear V-legs, VESA arm elbows, and DisplayPort cable bend radius.",
      title: "Wall Clearance Behind Your Desk: How Far an Ultrawide Stand Pushes Forward",
      amazonProductFocus: "Right-angle DisplayPort cable and slim arm",
    },
    {
      slug: "40-inch-desk-ultrawide-feasibility-guide",
      primaryKeyword: "can you put an ultrawide monitor on a 40 inch desk",
      searchIntentSummary: "Evaluating 29\" and 34\" monitors on ultra-compact 40-inch apartment desks.",
      title: "Can You Put an Ultrawide Monitor on a 40-Inch Desk? Practical Clearance Limits",
      amazonProductFocus: "29-inch compact ultrawide monitor",
    },
    {
      slug: "ultrawide-monitor-desk-depth-with-keyboard-tray",
      primaryKeyword: "under desk keyboard tray for ultrawide viewing distance",
      searchIntentSummary: "Adding 8–10 inches of effective viewing distance on shallow 20\"–22\" desks.",
      title: "Using an Under-Desk Keyboard Tray to Gain Ultrawide Viewing Distance",
      amazonProductFocus: "Clamp-on ergonomic keyboard tray",
    },
    {
      slug: "hollow-core-ikea-desk-ultrawide-clamp-risk",
      primaryKeyword: "hollow core ikea desk ultrawide monitor arm risk",
      searchIntentSummary: "Why honeycomb-core desks crush under heavy ultrawide clamps and how to reinforce them.",
      title: "Honeycomb & Hollow-Core Desks (Lagkapten/Linnmon) With Ultrawide Arms",
      amazonProductFocus: "Steel clamp reinforcement plate",
    },
  ];
  addInformational("desk-size-ultrawides", 16, c1Info, c1Trans[0].slug);
}

// ============================================================================
// CLUSTER 2: 34-inch-ultrawides (220 transactional, 12 informational)
// ============================================================================
{
  const models34 = [
    "Alienware AW3423DWF", "Alienware AW3423DW", "Dell UltraSharp U3425WE", "Dell S3422DWG",
    "LG 34GN850-B", "LG 34GP83A-B", "LG 34WQ75C-B", "LG 34GS95QE",
    "Samsung Odyssey OLED G8 34", "Samsung ViewFinity S65TC 34", "MSI MPG 341CQPX", "MSI MAG 345CQR",
    "ASUS ROG Swift PG34WCDM", "ASUS TUF VG34VQL3A", "Gigabyte M34WQ", "Gigabyte G34WQC",
    "BenQ MOBIUZ EX3415R", "HP OMEN 34c", "Lenovo Legion Y34wz-30", "AOC CU34G2XP",
    "Philips Evnia 34M2C8600", "Acer Predator X34 V", "Corsair Xeneon 34WQHD240", "ViewSonic VX3418-2KPC",
  ];
  const categories34 = [
    "best 34 inch ultrawide monitor with compact stand",
    "best 34 inch ultrawide monitor for 24 inch deep desk",
    "best 34 inch oled ultrawide monitor",
    "best 34 inch ips ultrawide monitor for coding",
    "best 34 inch ultrawide monitor for macbook pro usb c",
    "best budget 34 inch ultrawide under 400",
    "best 34 inch 240hz ultrawide gaming monitor",
    "best 34 inch ultrawide with built in kvm",
    "best 34 inch flat ultrawide monitor",
    "best 34 inch 1000r curved ultrawide monitor",
    "best 34 inch ultrawide monitor with thunderbolt 4",
    "best 34 inch ultrawide for small apartment desk",
  ];
  const c2Trans = [];
  for (const cat of categories34) {
    c2Trans.push({
      slug: slugify(cat),
      primaryKeyword: cat,
      searchIntentSummary: `Commercial buyer guide for ${cat} focusing on desk footprint and specs.`,
      title: `${cat.replace(/\b\w/g, (l) => l.toUpperCase())} (Desk Fit & Specs)`,
      amazonProductFocus: cat,
      uniqueVisualBrief: `34-inch ultrawide monitor setup showcasing ${cat} on a clean wooden desk`,
    });
  }
  for (const m of models34) {
    c2Trans.push({
      slug: `${slugify(m)}-desk-fit-review`,
      primaryKeyword: `${m.toLowerCase()} desk fit dimensions review`,
      searchIntentSummary: `Commercial review of ${m} covering outer width, stand depth, and desk fit.`,
      title: `${m} Desk Fit Review: Outer Width, Stand Depth & VESA Arm Guide`,
      amazonProductFocus: m,
      uniqueVisualBrief: `${m} 34-inch ultrawide monitor mounted on a modern desk showing stand footprint and bezel profile`,
    });
  }
  // Head-to-head comparisons A vs B (unique pairs)
  for (let i = 0; i < models34.length; i++) {
    for (let j = i + 1; j < models34.length; j++) {
      if (c2Trans.length >= 220) break;
      const a = models34[i];
      const b = models34[j];
      c2Trans.push({
        slug: `${slugify(a)}-vs-${slugify(b)}`,
        primaryKeyword: `${a.toLowerCase()} vs ${b.toLowerCase()}`,
        searchIntentSummary: `Direct comparison of ${a} and ${b} dimensions, stand depth, panel tech, and desk clearance.`,
        title: `${a} vs ${b}: Desk Footprint, Panel & Mount Comparison`,
        amazonProductFocus: `${a} vs ${b}`,
        uniqueVisualBrief: `Side-by-side workspace comparison featuring a 34-inch curved monitor setup with calibrated color and clean desk clearance`,
      });
    }
    if (c2Trans.length >= 220) break;
  }
  addTransactional("34-inch-ultrawides", 220, c2Trans);

  const c2Info = [
    {
      slug: "34-inch-ultrawide-actual-width-and-height-in-inches",
      primaryKeyword: "34 inch ultrawide monitor actual width and height in inches",
      searchIntentSummary: "Exact outer frame and viewable dimensions of flat vs curved 34-inch 21:9 panels.",
      title: "34-Inch Ultrawide Actual Width & Height in Inches (Flat vs. Curved)",
      amazonProductFocus: "34-inch curved ultrawide monitor",
    },
    {
      slug: "34-inch-ultrawide-vs-dual-27-inch-desk-space",
      primaryKeyword: "34 inch ultrawide vs dual 27 inch monitors desk space",
      searchIntentSummary: "Comparing total horizontal width, bezel gap, and speaker room.",
      title: "34-Inch Ultrawide vs. Dual 27-Inch Monitors: Which Saves More Desk Space?",
      amazonProductFocus: "34-inch ultrawide monitor",
    },
    {
      slug: "34-inch-1000r-vs-1800r-curvature-for-work",
      primaryKeyword: "34 inch 1000r vs 1800r curvature for productivity",
      searchIntentSummary: "Distortion, desk width savings, and viewing distance differences.",
      title: "1000R vs. 1800R on a 34-Inch Ultrawide: Desk Depth & Work Comfort",
      amazonProductFocus: "1800R 34-inch IPS ultrawide",
    },
    {
      slug: "34-inch-ultrawide-stand-depth-comparison",
      primaryKeyword: "34 inch ultrawide stand depth comparison",
      searchIntentSummary: "Why some 34-inch V-legs eat 12 inches of desk depth while flat bases take 9 inches.",
      title: "34-Inch Ultrawide Stand Depth: V-Legs vs. Flat Bases on Shallow Desks",
      amazonProductFocus: "Compact-stand 34-inch monitor",
    },
    {
      slug: "34-inch-ultrawide-ppi-text-clarity-mac-windows",
      primaryKeyword: "34 inch 3440x1440 ppi text clarity macos windows",
      searchIntentSummary: "109 PPI scaling behavior on macOS and Windows for coding and documents.",
      title: "Is 34-Inch 3440x1440 Sharp Enough for Mac & Coding? PPI & Scaling Guide",
      amazonProductFocus: "Dell UltraSharp U3425WE",
    },
    {
      slug: "how-heavy-is-a-34-inch-ultrawide-without-stand",
      primaryKeyword: "34 inch ultrawide weight without stand for monitor arm",
      searchIntentSummary: "Panel-only weights (11 to 17 lb) for matching gas-spring arm tension.",
      title: "How Heavy Is a 34-Inch Ultrawide Without Its Stand? Arm Tension Guide",
      amazonProductFocus: "Mid-duty gas spring monitor arm",
    },
    {
      slug: "can-a-34-inch-ultrawide-fit-two-speakers-on-55-desk",
      primaryKeyword: "34 inch ultrawide with studio monitors on 55 inch desk",
      searchIntentSummary: "Calculating remaining lateral inches for 4\" and 6.5\" speakers on 55\" desks.",
      title: "Fitting Studio Speakers Beside a 34-Inch Ultrawide on a 55-Inch Desk",
      amazonProductFocus: "Audioengine A2+ compact speakers",
    },
    {
      slug: "oled-vs-ips-34-inch-ultrawide-for-office-burn-in",
      primaryKeyword: "34 inch oled vs ips ultrawide for work burn in",
      searchIntentSummary: "Subpixel text fringing and static taskbar risk for 8-hour workdays.",
      title: "34-Inch QD-OLED vs. IPS Black for 8-Hour Office Work & Desk Setups",
      amazonProductFocus: "Dell UltraSharp U3425WE",
    },
    {
      slug: "34-inch-ultrawide-optimal-eye-level-height",
      primaryKeyword: "34 inch ultrawide optimal height and tilt ergonomics",
      searchIntentSummary: "Setting top-bezel height to avoid neck strain when seated.",
      title: "Optimal Height, Tilt & Viewing Angle for a 34-Inch Ultrawide Monitor",
      amazonProductFocus: "Ergonomic VESA monitor arm",
    },
    {
      slug: "34-inch-ultrawide-on-20-inch-deep-desk",
      primaryKeyword: "34 inch ultrawide on 20 inch deep desk",
      searchIntentSummary: "Making ultra-shallow 20-inch desks workable with wall mounts or keyboard trays.",
      title: "Can You Use a 34-Inch Ultrawide on a 20-Inch Deep Desk? Honest Fix Guide",
      amazonProductFocus: "Low-profile VESA wall mount",
    },
    {
      slug: "34-inch-ultrawide-usb-c-power-delivery-guide",
      primaryKeyword: "34 inch ultrawide usb c power delivery 90w vs 65w",
      searchIntentSummary: "One-cable desk decluttering for MacBook Pro and Windows workstations.",
      title: "Single-Cable 34-Inch Ultrawides: 65W vs. 90W USB-C Desk Decluttering",
      amazonProductFocus: "USB-C 90W 34-inch ultrawide monitor",
    },
    {
      slug: "34-inch-ultrawide-with-vertical-24-inch-side-monitor",
      primaryKeyword: "34 inch ultrawide plus vertical 24 inch monitor desk width",
      searchIntentSummary: "Total horizontal width (44+ inches) for a 34\" + 24\" portrait dual setup.",
      title: "34-Inch Ultrawide + Vertical 24-Inch Side Monitor: Total Desk Width Needed",
      amazonProductFocus: "Dual VESA monitor arm",
    },
  ];
  addInformational("34-inch-ultrawides", 12, c2Info, c2Trans[0].slug);
}

// ============================================================================
// CLUSTER 3: 49-57-inch-super-ultrawides (190 transactional, 12 informational)
// ============================================================================
{
  const models49 = [
    "Samsung Odyssey G9 49", "Samsung Odyssey Neo G9 49", "Samsung Odyssey OLED G9 49",
    "Samsung Odyssey Neo G9 57", "LG 49WQ95C-W", "LG UltraGear 49GR85DC",
    "Dell UltraSharp U4924DW", "ASUS ROG Strix XG49WCR", "ASUS ROG Swift OLED PG49WCD",
    "MSI MPG 491CQP", "AOC AGON AG493UCX2", "Philips Evnia 49M2C8900",
    "Corsair Xeneon Flex 45", "Acer Nitro EI491CR", "Gigabyte AORUS CO49DQ", "ViewSonic VX4918",
  ];
  const niches49 = [
    "best 49 inch ultrawide monitor for productivity",
    "best 49 inch ultrawide monitor for sim racing desk",
    "best 49 inch ultrawide monitor with compact stand",
    "best 49 inch oled ultrawide monitor",
    "best 49 inch ultrawide monitor for video editing",
    "best 49 inch ultrawide monitor for day trading",
    "best 49 inch ultrawide monitor for macbook pro",
    "best 57 inch super ultrawide monitor setup",
    "best 49 inch 1000r curved monitor",
    "best 49 inch ultrawide with built in kvm switch",
  ];
  const c3Trans = [];
  for (const n of niches49) {
    c3Trans.push({
      slug: slugify(n),
      primaryKeyword: n,
      searchIntentSummary: `Commercial guide for ${n} with desk depth and arm weight requirements.`,
      title: `${n.replace(/\b\w/g, (l) => l.toUpperCase())} (Clearance & Weight Guide)`,
      amazonProductFocus: n,
      uniqueVisualBrief: `49-inch super-ultrawide curved display on a wide executive desk setup`,
    });
  }
  for (const m of models49) {
    c3Trans.push({
      slug: `${slugify(m)}-desk-clearance-review`,
      primaryKeyword: `${m.toLowerCase()} desk clearance dimensions review`,
      searchIntentSummary: `Detailed desk fit and VESA weight review of ${m}.`,
      title: `${m} Desk Clearance Review: Width, 1000R Depth & Arm Weight`,
      amazonProductFocus: m,
      uniqueVisualBrief: `${m} super-ultrawide monitor mounted above a clean mechanical keyboard on a 60-inch desk`,
    });
  }
  for (let i = 0; i < models49.length; i++) {
    for (let j = i + 1; j < models49.length; j++) {
      if (c3Trans.length >= 190) break;
      const a = models49[i];
      const b = models49[j];
      c3Trans.push({
        slug: `${slugify(a)}-vs-${slugify(b)}`,
        primaryKeyword: `${a.toLowerCase()} vs ${b.toLowerCase()}`,
        searchIntentSummary: `Head-to-head comparison of ${a} and ${b} dimensions, curve radius, and stand footprint.`,
        title: `${a} vs ${b}: Width, Curve Radius & Desk Fit Compared`,
        amazonProductFocus: `${a} vs ${b}`,
        uniqueVisualBrief: `Wide-angle studio desk featuring a 49-inch dual-QHD curved display with balanced side clearance`,
      });
    }
    if (c3Trans.length >= 190) break;
  }
  // Fill remaining with 49" + desk width combos
  for (const w of [55, 58, 60, 63, 66, 70, 72, 74, 78, 80, 84, 96]) {
    for (const d of [24, 28, 30, 32]) {
      if (c3Trans.length >= 190) break;
      c3Trans.push({
        slug: `49-inch-ultrawide-setup-for-${w}x${d}-desk`,
        primaryKeyword: `best 49 inch monitor setup for ${w}x${d} desk`,
        searchIntentSummary: `Complete 49-inch monitor + arm + audio hardware pairing for a ${w}x${d} desk.`,
        title: `Best 49-Inch Ultrawide & Arm Combos for a ${w}x${d}-Inch Desk`,
        amazonProductFocus: `49-inch monitor and heavy-duty arm for ${w}x${d} desk`,
        uniqueVisualBrief: `49-inch super-ultrawide setup tailored to a ${w}x${d}-inch tabletop with compact under-monitor soundbar`,
      });
    }
  }
  addTransactional("49-57-inch-super-ultrawides", 190, c3Trans);

  const c3Info = [
    {
      slug: "34-inch-vs-49-inch-ultrawide-which-fits-your-desk",
      primaryKeyword: "34 inch vs 49 inch ultrawide which fits my desk",
      searchIntentSummary: "Comparing 32\" vs 45\"–47\" width, neck rotation, and desk depth needs.",
      title: "34-Inch vs. 49-Inch Ultrawide: Which One Actually Fits Your Desk?",
      amazonProductFocus: "34-inch vs 49-inch ultrawide monitor",
    },
    {
      slug: "49-inch-ultrawide-actual-width-1000r-vs-1800r",
      primaryKeyword: "49 inch ultrawide actual width 1000r vs 1800r",
      searchIntentSummary: "Why 1000R curves measure 45.1\" wide while 1800R spans 47.0\"–47.8\".",
      title: "49-Inch Ultrawide Actual Width: 1000R (45.1\") vs. 1800R (47.2\") Explained",
      amazonProductFocus: "Samsung Odyssey G9 49-inch",
    },
    {
      slug: "samsung-odyssey-g9-stand-depth-vs-ergotron-hx",
      primaryKeyword: "samsung odyssey g9 stand depth vs monitor arm",
      searchIntentSummary: "Reclaiming 10+ inches of front desk space by replacing the stock G9 V-legs.",
      title: "Odyssey G9 Stock Stand Depth (16.4\") vs. Heavy-Duty VESA Arm Footprint",
      amazonProductFocus: "Ergotron HX heavy-duty monitor arm",
    },
    {
      slug: "can-a-55-inch-desk-fit-a-49-inch-ultrawide",
      primaryKeyword: "can a 55 inch desk fit a 49 inch ultrawide",
      searchIntentSummary: "Side clearance analysis (4\"–5\" per side) and audio placement on 55-inch desks.",
      title: "Can a 55-Inch Desk Fit a 49-Inch Ultrawide? Audio & Tower Trade-Offs",
      amazonProductFocus: "Under-monitor PC soundbar",
    },
    {
      slug: "57-inch-odyssey-neo-g9-desk-requirements",
      primaryKeyword: "57 inch ultrawide monitor desk size and weight requirements",
      searchIntentSummary: "52.3\" outer width, 19.7\" stand depth, and 34 lb panel weight planning.",
      title: "57-Inch Super-Ultrawide Desk Requirements: Width, Depth & Arm Limits",
      amazonProductFocus: "Samsung Odyssey Neo G9 57-inch",
    },
    {
      slug: "49-inch-1000r-curve-center-of-gravity-arm-tilt",
      primaryKeyword: "why 49 inch 1000r monitors sag on standard monitor arms",
      searchIntentSummary: "Physics of forward-shifted center of gravity on deep 1000R curved screens.",
      title: "Why Deep 1000R 49-Inch Monitors Sag on Standard Arms (Tilt Pivot Physics)",
      amazonProductFocus: "Ergotron HX HD Tilt Pivot",
    },
    {
      slug: "49-inch-ultrawide-picture-by-picture-pbp-guide",
      primaryKeyword: "49 inch ultrawide picture by picture dual 27 inch mode",
      searchIntentSummary: "Splitting 5120x1440 into two bezel-free 2560x1440 inputs on one desk.",
      title: "Using Picture-by-Picture (PbP) on a 49-Inch Monitor to Replace Dual 27s",
      amazonProductFocus: "Dell UltraSharp U4924DW",
    },
    {
      slug: "minimum-desk-depth-for-49-inch-1000r-monitor",
      primaryKeyword: "minimum desk depth for 49 inch 1000r monitor",
      searchIntentSummary: "Why 28\"–30\" depth is ideal and how to survive on 24\" with a VESA arm.",
      title: "Minimum Desk Depth for a 49-Inch 1000R Monitor: 24\" vs. 30\" Reality",
      amazonProductFocus: "HUANUO 44 lb heavy-duty monitor arm",
    },
    {
      slug: "49-inch-oled-g9-vs-neo-g9-desk-footprint",
      primaryKeyword: "oled g9 vs neo g9 49 inch dimensions and weight",
      searchIntentSummary: "Comparing 20.3 lb 1800R OLED G9 vs 28.4 lb 1000R Neo G9 desk footprints.",
      title: "Odyssey OLED G9 vs. Neo G9: Weight, Curve Depth & Desk Fit Differences",
      amazonProductFocus: "Samsung Odyssey OLED G9",
    },
    {
      slug: "how-to-position-speakers-with-49-inch-monitor",
      primaryKeyword: "where to put speakers with a 49 inch ultrawide monitor",
      searchIntentSummary: "Under-monitor soundbars vs clamp-on side shelves vs angled desk wedges.",
      title: "Where to Put Speakers With a 49-Inch Monitor When Side Space Is Tight",
      amazonProductFocus: "Clamp-on speaker stands",
    },
    {
      slug: "standing-desk-wobble-with-49-inch-ultrawide",
      primaryKeyword: "standing desk wobble with 49 inch ultrawide monitor",
      searchIntentSummary: "Dual-motor frame stability and why 4-leg frames matter at standing height.",
      title: "How to Stop Standing Desk Wobble With a 49-Inch Super-Ultrawide",
      amazonProductFocus: "Heavy-duty dual-motor standing desk",
    },
    {
      slug: "49-inch-ultrawide-eye-strain-viewing-distance",
      primaryKeyword: "49 inch ultrawide optimal viewing distance ergonomics",
      searchIntentSummary: "Matching 1000R (39\") and 1800R focal curves to seated eye distance.",
      title: "Optimal Viewing Distance for a 49-Inch Ultrawide Without Neck Fatigue",
      amazonProductFocus: "60x30 deep ergonomic desk",
    },
  ];
  addInformational("49-57-inch-super-ultrawides", 12, c3Info, c3Trans[0].slug);
}

// ============================================================================
// CLUSTER 4: mid-large-ultrawides (29", 30", 35", 38", 40", 45") (180 trans, 10 info)
// ============================================================================
{
  const sizes = [
    { size: "29-inch", desc: "compact 21:9 (27.1\" wide)" },
    { size: "30-inch", desc: "200Hz compact 21:9 (27.8\" wide)" },
    { size: "35-inch", desc: "1800R VA 21:9 (32.8\" wide)" },
    { size: "38-inch", desc: "3840x1600 24:10 (35.2\" wide)" },
    { size: "40-inch", desc: "5K2K 5120x2160 (37.3\" wide)" },
    { size: "45-inch", desc: "800R OLED / 32:9 (39.1\"–42.7\" wide)" },
  ];
  const modelsMid = [
    "LG 29WQ600-W", "LG 29WP60G-B", "Sceptre C305B-200UN1", "MSI Optix MAG301CR2",
    "LG 38WN95C-W", "LG 38WR85QC-W", "Alienware AW3821DW", "Dell UltraSharp U3824DW",
    "Dell UltraSharp U4025QW", "LG 40WP95C-W", "Lenovo ThinkVision P40w-20", "INNOCN 40C1R",
    "LG UltraGear 45GS95QE", "Corsair Xeneon Flex 45WQHD240", "Acer Predator X45", "ASUS ROG Swift PG42UQ",
  ];
  const usesMid = [
    "small desks", "coding and terminal splits", "MacBook Pro 5K2K", "video timeline editing",
    "shallow 22-inch desks", "photo editing", "flight and racing sims", "dual speaker setups",
    "home office under 500", "Thunderbolt 4 workstations",
  ];
  const c4Trans = [];
  for (const s of sizes) {
    for (const u of usesMid) {
      c4Trans.push({
        slug: `best-${s.size}-ultrawide-for-${slugify(u)}`,
        primaryKeyword: `best ${s.size} ultrawide monitor for ${u}`,
        searchIntentSummary: `Commercial guide to ${s.size} ${s.desc} monitors tailored for ${u}.`,
        title: `Best ${s.size} Ultrawide Monitors for ${u.replace(/\b\w/g, (l) => l.toUpperCase())}`,
        amazonProductFocus: `${s.size} ultrawide monitor for ${u}`,
        uniqueVisualBrief: `${s.size} ultrawide monitor setup configured for ${u} with measured desk clearance`,
      });
    }
  }
  for (const m of modelsMid) {
    c4Trans.push({
      slug: `${slugify(m)}-desk-fit-review`,
      primaryKeyword: `${m.toLowerCase()} desk dimensions review`,
      searchIntentSummary: `Desk clearance, stand depth, and VESA mount review for ${m}.`,
      title: `${m} Desk Fit Review: Outer Width, Stand Depth & Ergonomics`,
      amazonProductFocus: m,
      uniqueVisualBrief: `${m} ultrawide monitor positioned on a wooden desk with keyboard and studio speakers`,
    });
  }
  for (let i = 0; i < modelsMid.length; i++) {
    for (let j = i + 1; j < modelsMid.length; j++) {
      if (c4Trans.length >= 180) break;
      const a = modelsMid[i];
      const b = modelsMid[j];
      c4Trans.push({
        slug: `${slugify(a)}-vs-${slugify(b)}`,
        primaryKeyword: `${a.toLowerCase()} vs ${b.toLowerCase()}`,
        searchIntentSummary: `Comparing ${a} and ${b} physical width, vertical height, and stand depth.`,
        title: `${a} vs ${b}: Desk Width, Aspect Ratio & Mount Comparison`,
        amazonProductFocus: `${a} vs ${b}`,
        uniqueVisualBrief: `Clean home office desk featuring a large 38-to-45-inch ultrawide display and articulated arm`,
      });
    }
    if (c4Trans.length >= 180) break;
  }
  addTransactional("mid-large-ultrawides", 180, c4Trans);

  const c4Info = [
    {
      slug: "38-inch-vs-34-inch-ultrawide-vertical-height",
      primaryKeyword: "38 inch vs 34 inch ultrawide vertical height and width",
      searchIntentSummary: "Why 38\" 3840x1600 adds 160 vertical pixels and 3.3\" width over 34\" monitors.",
      title: "38-Inch vs. 34-Inch Ultrawide: Vertical Height, Desk Width & Coding Space",
      amazonProductFocus: "LG 38-inch curved ultrawide",
    },
    {
      slug: "40-inch-5k2k-ultrawide-vs-49-inch-dual-qhd",
      primaryKeyword: "40 inch 5k2k vs 49 inch ultrawide desk fit",
      searchIntentSummary: "Comparing 37.3\" 140 PPI 5K2K clarity against 45.1\" 32:9 horizontal span.",
      title: "40-Inch 5K2K vs. 49-Inch Ultrawide: Desk Width, PPI & Mac Scaling",
      amazonProductFocus: "Dell U4025QW 40-inch 5K2K",
    },
    {
      slug: "29-inch-ultrawide-vs-27-inch-16-9-size-comparison",
      primaryKeyword: "29 inch ultrawide vs 27 inch monitor height and width",
      searchIntentSummary: "Why a 29\" 21:9 has the vertical height of a 23\" 16:9 but fits 40\" desks.",
      title: "29-Inch Ultrawide vs. 27-Inch 16:9: Exact Height, Width & Desk Fit",
      amazonProductFocus: "LG 29-inch ultrawide monitor",
    },
    {
      slug: "45-inch-800r-oled-ultrawide-desk-depth-guide",
      primaryKeyword: "45 inch 800r oled ultrawide minimum desk depth",
      searchIntentSummary: "Handling aggressive 800R curvature and 14.3\" stand legs on 24\"–30\" desks.",
      title: "45-Inch 800R Curved OLED: Minimum Desk Depth & Viewing Distance Guide",
      amazonProductFocus: "LG 45-inch OLED ultrawide",
    },
    {
      slug: "38-inch-ultrawide-on-48-inch-desk-clearance",
      primaryKeyword: "will a 38 inch ultrawide fit on a 48 inch desk",
      searchIntentSummary: "6.4 inches per side clearance math for speakers and cable routing.",
      title: "Will a 38-Inch Ultrawide Fit on a 48-Inch Desk? Speaker & Stand Math",
      amazonProductFocus: "Compact 4-inch desktop speakers",
    },
    {
      slug: "30-inch-ultrawide-for-dorm-and-bedroom-desks",
      primaryKeyword: "30 inch ultrawide dimensions for small dorm desk",
      searchIntentSummary: "Measuring 27.8\" outer width on tight 36\"–42\" student desks.",
      title: "30-Inch Ultrawides for Small Dorm Desks: Exact Width & Stand Footprint",
      amazonProductFocus: "30-inch curved ultrawide monitor",
    },
    {
      slug: "40-inch-5k2k-ultrawide-arm-weight-compatibility",
      primaryKeyword: "40 inch 5k2k ultrawide weight for monitor arms",
      searchIntentSummary: "Matching 18–21 lb 40-inch panels to 25–30 lb gas-spring arms.",
      title: "Monitor Arm Weight Limits for 40-Inch 5K2K Displays (No Tilt Sag)",
      amazonProductFocus: "Heavy-duty VESA monitor arm",
    },
    {
      slug: "29-inch-ultrawide-with-laptop-side-by-side-width",
      primaryKeyword: "29 inch ultrawide plus 14 inch laptop stand desk width",
      searchIntentSummary: "Fitting a 27.1\" monitor and open laptop stand on a 48\" desk.",
      title: "29-Inch Ultrawide + Laptop Stand: Total Desk Width & Stand Spacing",
      amazonProductFocus: "Laptop + monitor dual VESA arm",
    },
    {
      slug: "45-inch-32-9-vs-49-inch-32-9-desk-space",
      primaryKeyword: "45 inch 32:9 vs 49 inch 32:9 ultrawide desk space",
      searchIntentSummary: "Comparing 42.7\" width against 45.1\"–47.2\" width on 55\" desks.",
      title: "45-Inch vs. 49-Inch Super-Ultrawides: When 3 Inches of Width Matters",
      amazonProductFocus: "45-inch super-ultrawide monitor",
    },
    {
      slug: "35-inch-ultrawide-vs-34-inch-desk-footprint",
      primaryKeyword: "35 inch ultrawide vs 34 inch monitor dimensions",
      searchIntentSummary: "Subtle 0.8-inch width difference and VESA 100x100 adapter checks.",
      title: "35-Inch vs. 34-Inch Ultrawides: Dimensions, Weight & VESA Differences",
      amazonProductFocus: "34-inch vs 35-inch ultrawide",
    },
  ];
  addInformational("mid-large-ultrawides", 10, c4Info, c4Trans[0].slug);
}

// ============================================================================
// CLUSTER 5: monitor-arms-mounts (230 transactional, 16 informational)
// ============================================================================
{
  const armWeights = [
    "20 lb", "25 lb", "30 lb", "35 lb", "40 lb", "42 lb", "44 lb", "45 lb", "50 lb",
  ];
  const armTypes = [
    "single heavy duty gas spring monitor arm",
    "tall pole stacked dual ultrawide mount",
    "wall mount heavy duty ultrawide arm",
    "grommet mount heavy duty ultrawide arm",
    "c clamp monitor arm for thick desk",
    "low profile ultrawide arm for shallow desk",
    "white heavy duty ultrawide monitor arm",
    "dual arm for 34 inch ultrawide and 27 inch monitor",
    "dual arm for 34 inch ultrawide and laptop tray",
    "mechanical spring monitor arm for 49 inch",
  ];
  const targetMonitorsForArms = [
    "Samsung Odyssey G9 49", "Samsung Odyssey Neo G9 57", "Samsung Odyssey OLED G9",
    "Alienware AW3423DWF", "Dell UltraSharp U3425WE", "Dell UltraSharp U4025QW",
    "Dell UltraSharp U4924DW", "LG 38WN95C-W", "LG 45GS95QE", "LG 49WQ95C-W",
    "LG 34GN850-B", "ASUS ROG Swift PG49WCD", "MSI MPG 491CQP", "Gigabyte M34WQ",
    "Philips Evnia 49M2C8900", "BenQ EX3415R", "AOC CU34G2XP", "Samsung ViewFinity S9",
  ];
  const armBrands = [
    "Ergotron HX", "Ergotron LX", "HUANUO HNSS8", "HUANUO HNSS12", "AVLT Heavy Duty 44 lb",
    "WALI GSM001XL", "VIVO STAND-V101G1", "VIVO STAND-V100H", "Secretlab Magnus Heavy Duty Arm",
    "MSI MAG MT201D", "Dell MSA20", "Mount-It Heavy Duty 44 lb", "Atdec AWMS", "HumanScale M8.1",
  ];
  const c5Trans = [];
  for (const t of armTypes) {
    for (const w of armWeights.slice(0, 6)) {
      c5Trans.push({
        slug: `best-${slugify(t)}-up-to-${slugify(w)}`,
        primaryKeyword: `best ${t} up to ${w}`,
        searchIntentSummary: `Commercial comparison of ${t} options rated up to ${w} for ultrawide monitors.`,
        title: `Best ${t.replace(/\b\w/g, (l) => l.toUpperCase())}s Up to ${w} (VESA & Depth)`,
        amazonProductFocus: `${t} ${w}`,
        uniqueVisualBrief: `Close-up of a ${t} rated to ${w} clamped to a solid wood desk holding an ultrawide display`,
      });
    }
  }
  for (const m of targetMonitorsForArms) {
    c5Trans.push({
      slug: `best-monitor-arm-for-${slugify(m)}`,
      primaryKeyword: `best monitor arm for ${m.toLowerCase()}`,
      searchIntentSummary: `Top VESA arms verified for the exact panel weight and curve of the ${m}.`,
      title: `Best Heavy-Duty Monitor Arms for ${m} (Weight & Tilt Tested)`,
      amazonProductFocus: `Heavy-duty monitor arm for ${m}`,
      uniqueVisualBrief: `Articulated monitor arm supporting a ${m} curved display with zero tilt droop`,
    });
  }
  for (const b of armBrands) {
    c5Trans.push({
      slug: `${slugify(b)}-ultrawide-weight-review`,
      primaryKeyword: `${b.toLowerCase()} monitor arm ultrawide review`,
      searchIntentSummary: `Load test, clamp thickness, and desk depth savings review for ${b}.`,
      title: `${b} Monitor Arm Review: Max Weight, Tilt Tension & Desk Fit`,
      amazonProductFocus: `${b} monitor arm`,
      uniqueVisualBrief: `${b} monitor arm installed on a home office desk showing cable channel and clamp clearance`,
    });
  }
  for (let i = 0; i < armBrands.length; i++) {
    for (let j = i + 1; j < armBrands.length; j++) {
      if (c5Trans.length >= 230) break;
      const a = armBrands[i];
      const b = armBrands[j];
      c5Trans.push({
        slug: `${slugify(a)}-vs-${slugify(b)}`,
        primaryKeyword: `${a.toLowerCase()} vs ${b.toLowerCase()} monitor arm`,
        searchIntentSummary: `Comparing ${a} and ${b} max weight capacity, tilt pivot strength, and price.`,
        title: `${a} vs ${b}: Weight Limit, Tilt Strength & Desk Clearance Compared`,
        amazonProductFocus: `${a} vs ${b} monitor arm`,
        uniqueVisualBrief: `Heavy-duty articulated VESA monitor arm holding a wide curved monitor above a clean desk`,
      });
    }
    if (c5Trans.length >= 230) break;
  }
  // Fill any remaining up to 230 with specific desk + arm combos
  for (const desk of ["24-inch-deep-desk", "ikea-karlby", "ikea-alex", "ikea-malm", "uplift-v2", "flexispot-e7", "secretlab-magnus", "standing-desk", "corner-desk"]) {
    for (const size of ["34-inch", "38-inch", "40-inch", "49-inch", "57-inch", "dual-stacked"]) {
      if (c5Trans.length >= 230) break;
      c5Trans.push({
        slug: `best-${size}-monitor-arm-for-${desk}`,
        primaryKeyword: `best ${size} monitor arm for ${desk.replace(/-/g, " ")}`,
        searchIntentSummary: `Best VESA arm for ${size} ultrawide on a ${desk.replace(/-/g, " ")}.`,
        title: `Best ${size.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())} Monitor Arms for ${desk.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}`,
        amazonProductFocus: `${size} monitor arm for ${desk.replace(/-/g, " ")}`,
        uniqueVisualBrief: `Heavy-duty ${size} monitor arm mounted cleanly on a ${desk.replace(/-/g, " ")}`,
      });
    }
  }
  addTransactional("monitor-arms-mounts", 230, c5Trans);

  const c5Info = [
    {
      slug: "how-to-check-monitor-arm-weight-capacity-ultrawide",
      primaryKeyword: "how to check monitor arm weight limit for curved ultrawide",
      searchIntentSummary: "Why curved panels require a 25–30% weight buffer beyond spec sheet weight.",
      title: "How to Check Monitor Arm Weight Capacity for Curved Ultrawides (25% Rule)",
      amazonProductFocus: "Ergotron HX heavy-duty arm",
    },
    {
      slug: "c-clamp-vs-grommet-mount-for-heavy-ultrawide",
      primaryKeyword: "c clamp vs grommet mount for 49 inch ultrawide",
      searchIntentSummary: "Torque distribution, desk overhang limits, and drilling considerations.",
      title: "C-Clamp vs. Grommet Mount for Heavy Ultrawides: Which Holds Better?",
      amazonProductFocus: "HUANUO heavy-duty monitor arm",
    },
    {
      slug: "why-curved-ultrawide-monitor-tilts-down-on-arm",
      primaryKeyword: "how to fix ultrawide monitor tilting down on monitor arm",
      searchIntentSummary: "Adjusting tilt-head friction bolts and gas-spring tension step by step.",
      title: "Why Your Ultrawide Monitor Tilts Down on an Arm (And How to Fix It)",
      amazonProductFocus: "Heavy-duty HD tilt pivot arm",
    },
    {
      slug: "vesa-75x75-vs-100x100-ultrawide-compatibility",
      primaryKeyword: "vesa 75x75 vs 100x100 for ultrawide monitors",
      searchIntentSummary: "Identifying recessed VESA pockets, standoff spacers, and adapter plates.",
      title: "VESA 75x75 vs. 100x100 on Ultrawides: Recessed Pockets & Standoff Screws",
      amazonProductFocus: "VESA standoff spacer kit",
    },
    {
      slug: "how-much-desk-depth-does-monitor-arm-save",
      primaryKeyword: "how much desk depth does a monitor arm save",
      searchIntentSummary: "Measuring real front-to-back clearance gained over stock V-stands.",
      title: "How Much Desk Depth Does a Monitor Arm Really Save on a 24\" Desk?",
      amazonProductFocus: "Low-profile gas spring monitor arm",
    },
    {
      slug: "dual-stacked-ultrawide-monitor-arm-ergonomics",
      primaryKeyword: "stacked dual ultrawide monitor setup neck ergonomics",
      searchIntentSummary: "Pole height, vertical tilt angle, and eye-level rules for stacked 34\"/49\" setups.",
      title: "Stacked Dual Ultrawides: Pole Height & Ergonomics Without Neck Strain",
      amazonProductFocus: "Tall-pole dual stacked monitor mount",
    },
    {
      slug: "gas-spring-vs-mechanical-spring-monitor-arm",
      primaryKeyword: "gas spring vs mechanical spring monitor arm",
      searchIntentSummary: "Longevity, minimum weight threshold, and sag resistance over 5+ years.",
      title: "Gas Spring vs. Mechanical Spring Monitor Arms for Heavy Ultrawides",
      amazonProductFocus: "Ergotron HX mechanical arm",
    },
    {
      slug: "desk-lip-clearance-for-c-clamp-monitor-arm",
      primaryKeyword: "monitor arm c clamp clearance with desk frame apron",
      searchIntentSummary: "Checking steel crossbar and drawer apron clearance before buying a C-clamp.",
      title: "C-Clamp Clearance Around Standing Desk Frames, Aprons & Cable Trays",
      amazonProductFocus: "Top-mount C-clamp monitor arm",
    },
    {
      slug: "minimum-desk-thickness-for-monitor-arm",
      primaryKeyword: "minimum and maximum desk thickness for monitor arm clamp",
      searchIntentSummary: "Handling ultra-thin 0.5\" desks and thick 3.5\" butcher blocks.",
      title: "Minimum & Maximum Desk Thickness for Ultrawide Monitor Arm Clamps",
      amazonProductFocus: "Steel monitor reinforcement plate",
    },
    {
      slug: "wall-mount-vs-desk-arm-for-49-inch-monitor",
      primaryKeyword: "wall mount vs desk arm for 49 inch ultrawide",
      searchIntentSummary: "Stud alignment, standing desk cable slack, and zero-wobble benefits.",
      title: "Wall Mount vs. Desk Arm for 49-Inch Monitors: Wobble & Sitting-Standing Pros",
      amazonProductFocus: "Heavy-duty VESA wall mount",
    },
    {
      slug: "can-one-dual-arm-hold-34-and-27-inch-monitors",
      primaryKeyword: "can a dual monitor arm hold a 34 ultrawide and 27 monitor",
      searchIntentSummary: "Arm reach geometry so wide screens don't collide at the center.",
      title: "Can One Dual Arm Hold a 34\" Ultrawide + 27\" Side Monitor? Reach Math",
      amazonProductFocus: "Long-reach dual monitor arm",
    },
    {
      slug: "how-to-install-ergotron-hx-on-curved-desk",
      primaryKeyword: "how to mount monitor arm on curved or beveled desk edge",
      searchIntentSummary: "Using spacer blocks and reinforcement plates on angled desk edges.",
      title: "Mounting a Heavy Monitor Arm on a Beveled or Curved Desk Edge Safely",
      amazonProductFocus: "Monitor mount reinforcement plate",
    },
    {
      slug: "samsung-odyssey-g9-vesa-adapter-ring-guide",
      primaryKeyword: "samsung odyssey g9 vesa adapter ring installation",
      searchIntentSummary: "Why the included circular VESA bracket is mandatory and how to torque it.",
      title: "Samsung Odyssey G9 VESA Adapter Bracket: Installation & Bolt Torque Guide",
      amazonProductFocus: "Ergotron HX with HD Pivot",
    },
    {
      slug: "ultrawide-arm-wall-collision-behind-desk",
      primaryKeyword: "monitor arm hits wall behind desk how to fix",
      searchIntentSummary: "Offsetting the C-clamp laterally so the lower arm joint doesn't hit the wall.",
      title: "Stop Your Monitor Arm From Hitting the Wall: Lateral Clamp Offset Trick",
      amazonProductFocus: "Slim-elbow monitor arm",
    },
    {
      slug: "how-to-balance-light-ultrawide-on-heavy-arm",
      primaryKeyword: "monitor arm floats up too high light ultrawide fix",
      searchIntentSummary: "Why 11 lb 34-inch panels float upward on 20–44 lb arms.",
      title: "Why Your 34-Inch Monitor Floats Upward on a Heavy Arm (Minimum Weight Rule)",
      amazonProductFocus: "Mid-duty 15-30 lb monitor arm",
    },
    {
      slug: "cable-management-through-ultrawide-monitor-arm",
      primaryKeyword: "best way to route thick displayport cables through monitor arm",
      searchIntentSummary: "Preventing DP 2.1 cable strain when rotating or raising standing desks.",
      title: "Routing Thick DisplayPort 2.1 & Power Cables Through Ultrawide Arms",
      amazonProductFocus: "Braided DisplayPort 2.1 cable",
    },
  ];
  addInformational("monitor-arms-mounts", 16, c5Info, c5Trans[0].slug);
}

// ============================================================================
// CLUSTER 6: desk-risers-shelves (130 transactional, 10 informational)
// ============================================================================
{
  const shelfWidths = ["36-inch", "38-inch", "40-inch", "42-inch", "44-inch", "46-inch", "48-inch", "50-inch", "52-inch", "54-inch"];
  const shelfMaterials = ["walnut", "oak", "bamboo", "matte black steel", "acrylic", "birch"];
  const shelfBrands = [
    "Grovemade Desk Shelf", "Balolo Setup Cockpit", "Oakywood Dual Monitor Stand", "Hexcal Studio",
    "VIVO 39-inch Monitor Riser", "HUANUO Wide Monitor Stand", "Aothia Large Dual Monitor Riser",
    "Fenge Dual Monitor Stand Riser", "Teamix 42-inch Monitor Shelf", "WALI Steel Reinforcement Plate",
    "VIVO Clamp-On Desk Extender", "VIVO Steel Clamp Reinforcement Plate",
  ];
  const c6Trans = [];
  for (const w of shelfWidths) {
    for (const mat of shelfMaterials) {
      c6Trans.push({
        slug: `best-${w}-${slugify(mat)}-monitor-desk-shelf`,
        primaryKeyword: `best ${w} ${mat} monitor desk shelf riser`,
        searchIntentSummary: `Buyer guide for ${w} ${mat} monitor risers rated for heavy ultrawide stands.`,
        title: `Best ${w} ${mat.replace(/\b\w/g, (l) => l.toUpperCase())} Monitor Desk Shelves for Ultrawides`,
        amazonProductFocus: `${w} ${mat} monitor desk shelf`,
        uniqueVisualBrief: `${w} ${mat} monitor desk shelf holding a curved ultrawide with a mechanical keyboard tucked underneath`,
      });
    }
  }
  for (const b of shelfBrands) {
    c6Trans.push({
      slug: `${slugify(b)}-ultrawide-fit-review`,
      primaryKeyword: `${b.toLowerCase()} ultrawide monitor fit review`,
      searchIntentSummary: `Load rating, depth, and under-shelf clearance review for ${b}.`,
      title: `${b} Review: Weight Limit, Depth & Ultrawide Stand Fit`,
      amazonProductFocus: b,
      uniqueVisualBrief: `${b} accessory installed on an ultrawide desk setup showing load support and under-shelf storage`,
    });
  }
  for (const acc of [
    "clamp on desk extender tray for keyboard", "steel monitor clamp reinforcement plate for ikea",
    "non-vesa monitor adapter bracket for ultrawide", "under-monitor storage drawer riser",
    "heavy duty 100 lb monitor riser for 49 inch", "clamp on desk shelf above ultrawide",
    "corner desk extender for l-shaped setup", "laptop tray vesa attachment for ultrawide arm",
    "dual-tier monitor riser with wireless charger", "clamp-on side shelf for audio interface",
  ]) {
    for (const mod of ["compact", "heavy-duty", "walnut", "matte-black", "adjustable", "wide"]) {
      if (c6Trans.length >= 130) break;
      c6Trans.push({
        slug: `best-${mod}-${slugify(acc)}`,
        primaryKeyword: `best ${mod} ${acc}`,
        searchIntentSummary: `Comparison of ${mod} ${acc} options for ultrawide desks.`,
        title: `Best ${mod.replace(/\b\w/g, (l) => l.toUpperCase())} ${acc.replace(/\b\w/g, (l) => l.toUpperCase())}s`,
        amazonProductFocus: `${mod} ${acc}`,
        uniqueVisualBrief: `${mod} ${acc} integrated into a clean ultrawide monitor workstation`,
      });
    }
    if (c6Trans.length >= 130) break;
  }
  addTransactional("desk-risers-shelves", 130, c6Trans);

  const c6Info = [
    {
      slug: "do-desk-shelves-save-depth-for-ultrawides",
      primaryKeyword: "do monitor desk shelves save desk depth",
      searchIntentSummary: "How under-shelf keyboard tucking reclaims usable desk depth on 24\" tables.",
      title: "Do Monitor Desk Shelves Actually Save Depth for Ultrawide Setups?",
      amazonProductFocus: "44-inch wooden monitor desk shelf",
    },
    {
      slug: "will-49-inch-monitor-stand-fit-on-desk-shelf",
      primaryKeyword: "will a 49 inch ultrawide stand fit on a desk shelf",
      searchIntentSummary: "Comparing 10\"–16\" deep V-legs against standard 9\"–10\" shelf depths.",
      title: "Why Most 49-Inch Stock Stands Don't Fit on Standard 9-Inch Desk Shelves",
      amazonProductFocus: "Wide 11-inch deep monitor riser",
    },
    {
      slug: "how-to-use-steel-reinforcement-plate-with-monitor-arm",
      primaryKeyword: "how to install monitor mount reinforcement plate on particleboard",
      searchIntentSummary: "Spreading C-clamp load across thin or hollow IKEA desks.",
      title: "How Steel Reinforcement Plates Protect Particleboard Desks From Ultrawide Clamps",
      amazonProductFocus: "WALI steel reinforcement plate",
    },
    {
      slug: "clamp-on-desk-extender-for-shallow-20-inch-desk",
      primaryKeyword: "clamp on desk extender to add depth for ultrawide",
      searchIntentSummary: "Adding 8–12 inches of wrist/keyboard space to shallow desks.",
      title: "Using Clamp-On Desk Extenders to Add 10 Inches of Depth for Ultrawides",
      amazonProductFocus: "Foldable clamp-on desk extender",
    },
    {
      slug: "monitor-shelf-weight-limit-guide-for-ultrawides",
      primaryKeyword: "monitor riser weight limit for 34 and 49 inch monitors",
      searchIntentSummary: "Preventing center sag on 40\"+ wooden shelves under 25–40 lb monitors.",
      title: "Monitor Shelf Weight Limits: Avoiding Bowing Under 34\" & 49\" Displays",
      amazonProductFocus: "100 lb rated steel-leg monitor riser",
    },
    {
      slug: "combining-monitor-arm-with-desk-shelf-riser",
      primaryKeyword: "can you use a monitor arm with a desk shelf",
      searchIntentSummary: "Rear cutout clearance and floating the bezel 1 inch above a desk cockpit.",
      title: "Combining a VESA Monitor Arm With a Desk Shelf: Rear Clearance Guide",
      amazonProductFocus: "Balolo-style desk shelf + VESA arm",
    },
    {
      slug: "non-vesa-ultrawide-adapter-pros-and-cons",
      primaryKeyword: "non vesa ultrawide monitor adapter clamp safety",
      searchIntentSummary: "When bezel-clamp VESA adapters work and when they block ports.",
      title: "Non-VESA Ultrawide Monitor Adapters: Port Clearance & Weight Safety",
      amazonProductFocus: "Universal VESA adapter kit",
    },
    {
      slug: "ergonomic-riser-height-4-inch-vs-5-inch",
      primaryKeyword: "best monitor riser height 3 inch vs 5 inch ergonomics",
      searchIntentSummary: "Matching riser height to torso height and chair armrest level.",
      title: "3-Inch vs. 5-Inch Monitor Risers: Choosing the Right Ergonomic Lift",
      amazonProductFocus: "Height-adjustable monitor riser",
    },
    {
      slug: "under-shelf-clearance-for-audio-interface-and-mac-mini",
      primaryKeyword: "desk shelf under clearance for focusrite scarlett and mac mini",
      searchIntentSummary: "Checking 3.5\"–4.2\" vertical under-shelf clearance for studio gear.",
      title: "Under-Shelf Clearance Guide: Fitting a Mac Mini, DAC & Keyboard Underneath",
      amazonProductFocus: "42-inch solid wood desk shelf",
    },
    {
      slug: "acrylic-vs-wood-vs-steel-monitor-risers",
      primaryKeyword: "acrylic vs wood vs steel monitor riser strength",
      searchIntentSummary: "Comparing deflection and scratch resistance for heavy curved monitors.",
      title: "Acrylic vs. Solid Wood vs. Steel Monitor Risers for Heavy Ultrawides",
      amazonProductFocus: "Solid walnut monitor riser",
    },
  ];
  addInformational("desk-risers-shelves", 10, c6Info, c6Trans[0].slug);
}

// ============================================================================
// CLUSTER 7: speakers-audio-clearance (140 transactional, 10 informational)
// ============================================================================
{
  const speakerTypes = [
    "compact studio monitor speakers", "under monitor pc soundbar", "clamp on desk speaker stands",
    "angled desktop speaker isolation pads", "narrow bookshelf speakers under 5 inches wide",
    "usb c desktop speakers for minimal desk", "wireless compact desk speakers",
    "low profile desktop dac amp", "clamp on headphone hanger under desk", "vertical speaker stands for 48 inch desk",
  ];
  const speakerBrands = [
    "Audioengine A2+", "Kanto YU2", "Kanto ORA", "Edifier M60", "Edifier MR4",
    "PreSonus Eris 3.5", "Creative Pebble V3", "Creative Sound Blaster Katana V2X",
    "Creative Stage SE", "Razer Leviathan V2", "Sonos Ray under monitor", "Bose Companion 2 Series III",
    "iLoud Micro Monitor", "Adam Audio D3V", "Yamaha HS3", "Mackie CR3-X",
  ];
  const c7Trans = [];
  for (const st of speakerTypes) {
    for (const ctx of ["34-inch ultrawide", "49-inch ultrawide", "48-inch desk", "55-inch desk", "60-inch desk", "24-inch deep desk"]) {
      c7Trans.push({
        slug: `best-${slugify(st)}-for-${ctx}`,
        primaryKeyword: `best ${st} for ${ctx}`,
        searchIntentSummary: `Commercial picks for ${st} sized to clear a ${ctx} setup.`,
        title: `Best ${st.replace(/\b\w/g, (l) => l.toUpperCase())} for ${ctx.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}`,
        amazonProductFocus: `${st} for ${ctx}`,
        uniqueVisualBrief: `${st} placed cleanly beside or beneath an ultrawide monitor on a ${ctx}`,
      });
    }
  }
  for (const sb of speakerBrands) {
    c7Trans.push({
      slug: `${slugify(sb)}-desk-clearance-review`,
      primaryKeyword: `${sb.toLowerCase()} dimensions desk clearance review`,
      searchIntentSummary: `Exact width, depth, and height clearance review of ${sb} for ultrawide desks.`,
      title: `${sb} Desk Fit Review: Width, Height & Ultrawide Clearance`,
      amazonProductFocus: sb,
      uniqueVisualBrief: `${sb} audio setup positioned neatly with a curved ultrawide monitor`,
    });
  }
  for (let i = 0; i < speakerBrands.length; i++) {
    for (let j = i + 1; j < speakerBrands.length; j++) {
      if (c7Trans.length >= 140) break;
      const a = speakerBrands[i];
      const b = speakerBrands[j];
      c7Trans.push({
        slug: `${slugify(a)}-vs-${slugify(b)}`,
        primaryKeyword: `${a.toLowerCase()} vs ${b.toLowerCase()}`,
        searchIntentSummary: `Comparing ${a} and ${b} speaker width, depth, and ultrawide desk placement.`,
        title: `${a} vs ${b}: Footprint, Clearance & Desk Audio Compared`,
        amazonProductFocus: `${a} vs ${b}`,
        uniqueVisualBrief: `Compact desktop studio audio setup alongside an ultrawide monitor with clean cable routing`,
      });
    }
    if (c7Trans.length >= 140) break;
  }
  addTransactional("speakers-audio-clearance", 140, c7Trans);

  const c7Info = [
    {
      slug: "how-to-calculate-speaker-clearance-for-ultrawide",
      primaryKeyword: "how to calculate speaker space next to ultrawide monitor",
      searchIntentSummary: "Formula: (Desk Width - Monitor Outer Width) / 2 vs speaker width + toe-in.",
      title: "How to Calculate Left & Right Speaker Clearance Next to an Ultrawide Monitor",
      amazonProductFocus: "Audioengine A2+ compact speakers",
    },
    {
      slug: "under-monitor-soundbar-vs-bookshelf-speakers",
      primaryKeyword: "under monitor soundbar vs desktop speakers for ultrawide",
      searchIntentSummary: "Acoustic staging vs zero horizontal footprint on 48\"–55\" desks.",
      title: "Under-Monitor Soundbar vs. Compact Speakers for Tight Ultrawide Desks",
      amazonProductFocus: "Creative Stage SE under-monitor soundbar",
    },
    {
      slug: "how-tall-can-under-monitor-soundbar-be",
      primaryKeyword: "maximum soundbar height under ultrawide monitor bezel",
      searchIntentSummary: "Measuring lower bezel height on stock stands vs raised VESA arms.",
      title: "How Tall Can a Soundbar Be Under an Ultrawide Monitor? Bezel Clearance Guide",
      amazonProductFocus: "Low-profile PC soundbar",
    },
    {
      slug: "can-you-lay-studio-monitors-on-their-side-under-ultrawide",
      primaryKeyword: "can you place studio speakers horizontally under ultrawide",
      searchIntentSummary: "Acoustic dispersion and tweeter alignment when placing speakers sideways.",
      title: "Placing Speakers Horizontally Under an Ultrawide: Acoustic Pros & Cons",
      amazonProductFocus: "Angled speaker isolation pads",
    },
    {
      slug: "clamp-on-speaker-stands-for-49-inch-setups",
      primaryKeyword: "clamp on speaker stands to save desk space with ultrawide",
      searchIntentSummary: "Floating 4\"–6\" speakers above or slightly off the desk edges.",
      title: "Using Clamp-On Speaker Stands to Reclaim Width Beside 34\" & 49\" Monitors",
      amazonProductFocus: "Clamp-on desktop speaker stands",
    },
    {
      slug: "angled-speaker-pads-reduce-desk-reflections",
      primaryKeyword: "do angled speaker pads improve sound under curved monitor",
      searchIntentSummary: "15-degree upward tilt to aim tweeters at ear level.",
      title: "Why 15° Angled Speaker Pads Matter Under Wide Curved Displays",
      amazonProductFocus: "Foam angled speaker isolation pads",
    },
    {
      slug: "rear-ported-speakers-wall-distance-on-24-inch-desk",
      primaryKeyword: "rear ported speakers wall clearance on shallow desk",
      searchIntentSummary: "Why front-ported or sealed speakers work better pushed against a wall.",
      title: "Rear-Ported vs. Front-Ported Speakers on Shallow Ultrawide Desks",
      amazonProductFocus: "Front-ported compact studio monitors",
    },
    {
      slug: "subwoofer-placement-under-standing-desk",
      primaryKeyword: "where to put subwoofer with standing desk and ultrawide",
      searchIntentSummary: "Floor placement vs cable length slack when raising a standing desk.",
      title: "Subwoofer Placement & Cable Slack Under a Height-Adjustable Ultrawide Desk",
      amazonProductFocus: "Compact 2.1 desktop speaker system",
    },
    {
      slug: "fitting-studio-monitors-behind-curved-ultrawide-edges",
      primaryKeyword: "is placing speakers behind ultrawide monitor bad for audio",
      searchIntentSummary: "Acoustic diffraction caused by curved monitor wings blocking tweeters.",
      title: "Why Hiding Speakers Behind Curved Monitor Edges Ruins Clarity (And Fixes)",
      amazonProductFocus: "Clamp-on elevated speaker stands",
    },
    {
      slug: "low-profile-usb-dac-placement-on-shallow-desk",
      primaryKeyword: "compact dac amp placement on shallow ultrawide desk",
      searchIntentSummary: "Under-desk adhesive mounts and slim DACs under 1.5\" tall.",
      title: "Low-Profile USB DACs & Under-Desk Mounts for Clutter-Free Ultrawide Audio",
      amazonProductFocus: "Compact desktop USB DAC amp",
    },
  ];
  addInformational("speakers-audio-clearance", 10, c7Info, c7Trans[0].slug);
}

// ============================================================================
// CLUSTER 8: ultrawide-desks-ergonomics (150 transactional, 14 informational)
// ============================================================================
{
  const deskSpecs = [
    "60x30", "63x31", "72x30", "74x25", "72x36", "55x28", "55x30", "80x30", "48x30", "60x36",
  ];
  const deskCategories = [
    "solid wood standing desk", "heavy duty dual motor standing desk", "4-leg standing desk for zero wobble",
    "butcher block desk top", "gaming desk with cable tray", "l-shaped standing desk",
  ];
  const spaceGear = [
    "65 percent mechanical keyboard for shallow desk", "75 percent wireless keyboard for ultrawide setup",
    "under desk pc tower mount heavy duty", "under desk cable management tray steel",
    "ergonomic monitor light bar for curved 1000r", "extended xl desk mat for 60 inch desk",
    "vertical laptop dock for ultrawide desk", "ergonomic footrest for standing desk",
    "heavy duty caster wheels for standing desk", "clamp on power strip for desk edge",
  ];
  const c8Trans = [];
  for (const ds of deskSpecs) {
    for (const dc of deskCategories) {
      c8Trans.push({
        slug: `best-${ds}-${slugify(dc)}`,
        primaryKeyword: `best ${ds} ${dc} for ultrawide`,
        searchIntentSummary: `Buyer guide for ${ds} ${dc} models built to support heavy ultrawides.`,
        title: `Best ${ds} ${dc.replace(/\b\w/g, (l) => l.toUpperCase())}s for Ultrawide Monitors`,
        amazonProductFocus: `${ds} ${dc}`,
        uniqueVisualBrief: `${ds} ${dc} supporting an ultrawide monitor with clean cable management`,
      });
    }
  }
  for (const sg of spaceGear) {
    for (const tier of ["best", "budget", "premium", "compact", "wireless", "heavy-duty", "ergonomic", "minimalist", "mac-compatible"]) {
      if (c8Trans.length >= 150) break;
      c8Trans.push({
        slug: `${tier}-${slugify(sg)}`,
        primaryKeyword: `${tier} ${sg}`,
        searchIntentSummary: `Commercial comparison of ${tier} ${sg} gear for ultrawide setups.`,
        title: `${tier.replace(/\b\w/g, (l) => l.toUpperCase())} ${sg.replace(/\b\w/g, (l) => l.toUpperCase())} for Ultrawide Desks`,
        amazonProductFocus: `${tier} ${sg}`,
        uniqueVisualBrief: `${sg} paired with an ultrawide monitor on a clean ergonomic desk`,
      });
    }
    if (c8Trans.length >= 150) break;
  }
  addTransactional("ultrawide-desks-ergonomics", 150, c8Trans);

  const c8Info = [
    {
      slug: "why-60x30-is-the-sweet-spot-desk-for-ultrawides",
      primaryKeyword: "is 60x30 desk big enough for ultrawide monitor",
      searchIntentSummary: "Breakdown of why 60x30 hits the ideal width, depth, and speaker balance.",
      title: "Why 60x30 Inches Is the Sweet-Spot Desk Size for Ultrawide Monitors",
      amazonProductFocus: "60x30 solid wood standing desk",
    },
    {
      slug: "2-leg-vs-4-leg-standing-desk-for-heavy-monitors",
      primaryKeyword: "2 leg vs 4 leg standing desk wobble with ultrawide",
      searchIntentSummary: "Comparing front-to-back deflection at 42\"–46\" standing height.",
      title: "2-Leg vs. 4-Leg Standing Desks With Heavy Ultrawides: Wobble Test",
      amazonProductFocus: "4-leg heavy-duty standing desk",
    },
    {
      slug: "how-compact-keyboards-save-depth-for-ultrawides",
      primaryKeyword: "65 percent vs full size keyboard desk space ultrawide",
      searchIntentSummary: "Gaining 4 inches of mouse sweep and forward wrist room on 24\" desks.",
      title: "How 65% & 75% Keyboards Free Up Desk Space Under Ultrawide Monitors",
      amazonProductFocus: "75% compact mechanical keyboard",
    },
    {
      slug: "curved-monitor-light-bar-glare-prevention",
      primaryKeyword: "do monitor light bars work on 1000r curved ultrawides",
      searchIntentSummary: "Asymmetric optics and weighted clamp fit on thick curved bezels.",
      title: "Do Monitor Light Bars Fit 1000R Curved Ultrawides Without Screen Glare?",
      amazonProductFocus: "Curved ultrawide monitor light bar",
    },
    {
      slug: "under-desk-pc-mount-weight-limit-guide",
      primaryKeyword: "under desk pc mount weight limit on standing desk",
      searchIntentSummary: "Balancing 30–45 lb PC towers under single-board standing desks.",
      title: "Under-Desk PC Tower Mounts: Weight Limits & Cable Slack on Standing Desks",
      amazonProductFocus: "Heavy-duty under-desk PC mount",
    },
    {
      slug: "standing-desk-weight-capacity-for-49-inch-setup",
      primaryKeyword: "how much standing desk weight capacity do i need for ultrawide",
      searchIntentSummary: "Adding tabletop, monitor, arm, speakers, and PC weight for dual-motor frames.",
      title: "Calculating Standing Desk Weight Capacity for a Full 49-Inch Workstation",
      amazonProductFocus: "Dual-motor 355 lb standing desk",
    },
    {
      slug: "butcher-block-vs-laminate-desktop-for-monitor-clamps",
      primaryKeyword: "butcher block vs laminate desk top for heavy monitor arms",
      searchIntentSummary: "Screw holding strength and clamp compression resistance compared.",
      title: "Solid Butcher Block vs. Laminate Particleboard for Heavy Monitor Arms",
      amazonProductFocus: "Solid wood desktop",
    },
    {
      slug: "desk-mat-sizing-guide-for-ultrawide-setups",
      primaryKeyword: "best desk mat size for 34 and 49 inch ultrawide",
      searchIntentSummary: "Matching 36x16 and 48x24 felt/leather mats to curved stands.",
      title: "Desk Mat Sizing Guide for Ultrawide Setups (Clearing V-Stands Cleanly)",
      amazonProductFocus: "XL felt desk mat",
    },
    {
      slug: "cable-management-slack-for-sit-stand-ultrawide-desks",
      primaryKeyword: "how long displayport cable for standing desk ultrawide",
      searchIntentSummary: "Why 6 ft cables snap at standing height and 10 ft DP 1.4/2.1 is required.",
      title: "DisplayPort & Power Cable Length Math for Sit-Stand Ultrawide Desks",
      amazonProductFocus: "10ft certified DisplayPort cable",
    },
    {
      slug: "ergonomic-chair-armrest-height-for-ultrawide-desk",
      primaryKeyword: "ergonomic desk height and chair armrest setup for ultrawide",
      searchIntentSummary: "90-degree elbow alignment and eye-to-top-bezel ergonomics.",
      title: "Desk Height & Chair Armrest Checklist for Long Ultrawide Sessions",
      amazonProductFocus: "Under-desk ergonomic footrest",
    },
    {
      slug: "vertical-laptop-stand-placement-with-ultrawide",
      primaryKeyword: "where to put vertical laptop dock with ultrawide monitor",
      searchIntentSummary: "Thermal airflow and Thunderbolt cable reach beside wide screens.",
      title: "Vertical Laptop Dock Placement Beside an Ultrawide Without Blocking Airflow",
      amazonProductFocus: "Aluminum vertical laptop dock",
    },
    {
      slug: "ultrawide-setup-glare-control-window-placement",
      primaryKeyword: "how to position ultrawide curved monitor near window",
      searchIntentSummary: "Perpendicular window orientation to eliminate curved-panel reflections.",
      title: "Positioning a Curved Ultrawide Near Windows to Eliminate Glare",
      amazonProductFocus: "Curved monitor light bar",
    },
    {
      slug: "power-strip-mounting-for-49-inch-monitor-brick",
      primaryKeyword: "how to mount heavy power brick under ultrawide desk",
      searchIntentSummary: "Securing 240W external power bricks inside steel cable trays.",
      title: "Hiding Heavy Ultrawide Power Bricks Inside Under-Desk Cable Trays",
      amazonProductFocus: "Steel under-desk cable tray",
    },
    {
      slug: "complete-ultrawide-desk-fit-checklist",
      primaryKeyword: "ultrawide monitor desk setup checklist before buying",
      searchIntentSummary: "10-point pre-purchase measurement checklist covering width, depth, VESA, and audio.",
      title: "10-Point Ultrawide Desk Fit Checklist Before You Click Buy",
      amazonProductFocus: "Heavy-duty VESA monitor arm",
    },
  ];
  addInformational("ultrawide-desks-ergonomics", 14, c8Info, c8Trans[0].slug);
}

// Write compact 1 line per JSON object
const outLines = items.map((item) => JSON.stringify(item));
fs.writeFileSync(OUT_PATH, outLines.join("\n") + "\n");
console.log(`Generated ${items.length} items in data/seo-plan.json`);

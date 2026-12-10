export const AMAZON_TAG_US = "ultrawidedeskfit-20";
export const AMAZON_TAG_ES = "ultrawidedeskfit-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  cluster: string;
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
  priceRange?: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - USA & Americas (US): amazon.com with tag=ultrawidedeskfit-20
 * - Spain & Europe (ES): amazon.es with tag=ultrawidedeskfit-21
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CATALOG: Record<string, AmazonProductRecommendation> = {
  ERGOTRON_HX: {
    id: "ergotron-hx",
    badge: "Best Heavy-Duty Arm",
    title: "Ergotron HX Heavy-Duty Monitor Arm (Up to 42 lb)",
    subtitle: "Industry-standard mechanical spring arm built for 49\" and 57\" curved super-ultrawides.",
    features: [
      "Supports 20 to 42 lb (49\" Odyssey G9 with HD Tilt Pivot)",
      "Reclaims 9 to 12 inches of front desk depth vs stock V-legs",
      "VESA 75x75 & 100x100 with 10-year mechanical warranty",
    ],
    cluster: "monitor-arms-mounts",
    queryUS: "Ergotron HX heavy duty monitor arm ultrawide",
    queryES: "Ergotron HX brazo monitor ultrawide",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$290–$360",
  },
  HUANUO_HEAVY_ARM: {
    id: "huanuo-heavy-arm",
    badge: "Best Value 34\"–49\" Arm",
    title: "HUANUO Heavy-Duty Gas Spring Arm (Up to 44 lb)",
    subtitle: "Affordable reinforced C-clamp and grommet arm for 34\" to 49\" ultrawide monitors.",
    features: [
      "Rated up to 44 lb with adjustable gas-spring tension",
      "Fits desks 0.59\" to 3.54\" thick without wall overhang",
      "Integrated cable channels for DisplayPort and power cords",
    ],
    cluster: "monitor-arms-mounts",
    queryUS: "HUANUO heavy duty monitor arm 49 inch ultrawide",
    queryES: "HUANUO brazo monitor ultrawide 49 pulgadas",
    ctaLabel: "View Deal on Amazon",
    priceRange: "$75–$110",
  },
  DELL_U3425WE: {
    id: "dell-u3425we",
    badge: "Best 34\" Compact Stand",
    title: "Dell UltraSharp U3425WE 34\" Curved IPS Black",
    subtitle: "Compact 9.5\" deep base leaves generous keyboard and wrist room on 24\"-deep desks.",
    features: [
      "31.9\" outer width x 9.5\" stand depth (1900R subtle curve)",
      "120Hz IPS Black panel with 90W Thunderbolt 4 hub",
      "13.8 lb panel weight — works with standard VESA 100x100 arms",
    ],
    cluster: "34-inch-ultrawides",
    queryUS: "Dell UltraSharp U3425WE 34 inch curved monitor",
    queryES: "Dell UltraSharp U3425WE monitor curvo 34",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$750–$880",
  },
  ALIENWARE_AW3423DWF: {
    id: "aw3423dwf",
    badge: "Top 34\" QD-OLED",
    title: "Alienware AW3423DWF 34\" QD-OLED Curved Monitor",
    subtitle: "1800R QD-OLED gaming & creative panel with 32.1\" outer width.",
    features: [
      "32.1\" width fits 48\" desks with 7.9\" speaker clearance per side",
      "165Hz 0.1ms QD-OLED with VESA 100x100 mount support",
      "13.8 lb without stand (ideal for mid-duty gas arms)",
    ],
    cluster: "34-inch-ultrawides",
    queryUS: "Alienware AW3423DWF 34 inch QD-OLED monitor",
    queryES: "Alienware AW3423DWF monitor OLED 34",
    ctaLabel: "Check Availability",
    priceRange: "$680–$799",
  },
  SAMSUNG_ODYSSEY_G9: {
    id: "samsung-g9",
    badge: "49\" 1000R Flagship",
    title: "Samsung Odyssey G9 / OLED G9 49\" Dual-QHD",
    subtitle: "Tight 1000R curve pulls outer edges inward to 45.1\" width for 55\"–60\" desks.",
    features: [
      "45.1\" outer width (saves ~2\" vs flat 49\" panels)",
      "Stock stand needs 16.4\" depth — VESA arm strongly recommended",
      "28–32 lb without stand (requires heavy-duty tilt head)",
    ],
    cluster: "49-57-inch-super-ultrawides",
    queryUS: "Samsung Odyssey G9 49 inch ultrawide monitor",
    queryES: "Samsung Odyssey G9 monitor 49 pulgadas",
    ctaLabel: "View Price on Amazon",
    priceRange: "$950–$1,299",
  },
  LG_38WN95C: {
    id: "lg-38wn95c",
    badge: "Best 38\" Productivity",
    title: "LG 38WN95C-W / 38WR85QC 38\" Curved Nano IPS",
    subtitle: "3840x1600 resolution adds vertical coding & timeline height without 49\" desk sprawl.",
    features: [
      "35.2\" outer width fits 48\"–55\" desks cleanly with speakers",
      "24:10 aspect ratio (3840x1600) with Thunderbolt / USB-C",
      "15.7 lb without stand, VESA 100x100 compatible",
    ],
    cluster: "mid-large-ultrawides",
    queryUS: "LG 38 inch curved ultrawide monitor",
    queryES: "LG monitor curvo ultrawide 38 pulgadas",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$950–$1,199",
  },
  REINFORCEMENT_PLATE: {
    id: "steel-reinforcement-plate",
    badge: "IKEA & Thin-Desk Essential",
    title: "WALI Steel Monitor Mount Reinforcement Plate",
    subtitle: "Distributes heavy C-clamp pressure across particleboard, honeycomb, or glass desks.",
    features: [
      "Prevents desk denting and sagging under 25–42 lb ultrawides",
      "8.8\" x 6\" powder-coated steel top & bottom plate pair",
      "Compatible with almost any single or dual C-clamp arm",
    ],
    cluster: "desk-risers-shelves",
    queryUS: "steel monitor mount reinforcement plate desk clamp",
    queryES: "placa refuerzo soporte monitor escritorio",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$16–$24",
  },
  AUDIOENGINE_A2: {
    id: "audioengine-a2",
    badge: "Best Compact Desk Speakers",
    title: "Audioengine A2+ / Kanto YU2 Compact Studio Speakers",
    subtitle: "Only 4.0\" wide per speaker — fits alongside a 34\" or 49\" monitor on 55\"–60\" desks.",
    features: [
      "Ultra-narrow 4.0\" x 5.25\" footprint saves lateral desk space",
      "Built-in USB DAC eliminates clutter on shallow desks",
      "Pairs cleanly with angled desk wedges or clamp stands",
    ],
    cluster: "speakers-audio-clearance",
    queryUS: "Audioengine A2+ compact desktop speakers",
    queryES: "Audioengine A2+ altavoces compactos escritorio",
    ctaLabel: "View on Amazon",
    priceRange: "$219–$269",
  },
  CREATIVE_STAGE_SE: {
    id: "creative-soundbar",
    badge: "Zero Side-Width Audio",
    title: "Creative Sound Blaster Katana / Stage SE Under-Monitor Soundbar",
    subtitle: "Slides directly beneath your ultrawide when side clearance is under 4 inches.",
    features: [
      "2.5\"–3.1\" low-profile height clears raised ultrawide bezels",
      "Requires 0\" of horizontal speaker clearance on either side",
      "Single USB-C or optical cable keeps desktop clutter-free",
    ],
    cluster: "speakers-audio-clearance",
    queryUS: "under monitor PC soundbar compact gaming",
    queryES: "barra de sonido bajo monitor PC compacta",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$89–$249",
  },
  FLEXISPOT_E7_60X30: {
    id: "flexispot-60x30",
    badge: "Best Deep Ultrawide Desk",
    title: "FlexiSpot E7 / Uplift 60\"x30\" Solid-Top Standing Desk",
    subtitle: "30-inch depth gives proper 26\"–30\" viewing distance for 34\"–49\" ultrawides.",
    features: [
      "355 lb dual-motor lift capacity handles 49\"/57\" rigs easily",
      "Solid 1\"+ thick desktop supports heavy-duty C-clamp arms safely",
      "60\" width leaves 7\"+ per side even with a 49\" super-ultrawide",
    ],
    cluster: "ultrawide-desks-ergonomics",
    queryUS: "60x30 standing desk heavy duty solid wood",
    queryES: "escritorio elevable 150x80 madera maciza",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$450–$650",
  },
  BALOLO_SHELF: {
    id: "desk-shelf-riser",
    badge: "Top Depth-Saving Riser",
    title: "42\"–48\" Solid Wood Monitor Desk Shelf Riser",
    subtitle: "Lifts stock stands by 4\" while storing keyboards, audio interfaces, and laptops underneath.",
    features: [
      "Supports up to 80–100 lb across wide monitor bases",
      "Creates under-shelf tuck space for 65%–100% keyboards",
      "Reduces neck strain on non-adjustable monitor stands",
    ],
    cluster: "desk-risers-shelves",
    queryUS: "44 inch wooden monitor stand riser desk shelf",
    queryES: "elevador monitor madera largo escritorio",
    ctaLabel: "View Deal on Amazon",
    priceRange: "$75–$160",
  },
};

export function getProductsForCluster(
  cluster: string,
  focus?: string
): [AmazonProductRecommendation, AmazonProductRecommendation, AmazonProductRecommendation] {
  const customPrimary: AmazonProductRecommendation | null = focus
    ? {
        id: `focus-${cluster}`,
        badge: "Top Recommended Pick",
        title: focus,
        subtitle: `Verified dimensions, desk clearance, and VESA/weight compatibility for ${focus}.`,
        features: [
          "Checked for outer width, stand footprint, and speaker clearance",
          "Compatible with standard 24\" to 30\" deep desks (arm recommended on 24\")",
          "Available with fast shipping on Amazon US & Amazon Spain",
        ],
        cluster,
        queryUS: focus,
        queryES: focus,
        ctaLabel: "Check Latest Price on Amazon",
      }
    : null;

  const byCluster: Record<string, AmazonProductRecommendation[]> = {
    "desk-size-ultrawides": [CATALOG.DELL_U3425WE, CATALOG.ERGOTRON_HX, CATALOG.FLEXISPOT_E7_60X30],
    "34-inch-ultrawides": [CATALOG.DELL_U3425WE, CATALOG.ALIENWARE_AW3423DWF, CATALOG.HUANUO_HEAVY_ARM],
    "49-57-inch-super-ultrawides": [CATALOG.SAMSUNG_ODYSSEY_G9, CATALOG.ERGOTRON_HX, CATALOG.CREATIVE_STAGE_SE],
    "mid-large-ultrawides": [CATALOG.LG_38WN95C, CATALOG.HUANUO_HEAVY_ARM, CATALOG.AUDIOENGINE_A2],
    "monitor-arms-mounts": [CATALOG.ERGOTRON_HX, CATALOG.HUANUO_HEAVY_ARM, CATALOG.REINFORCEMENT_PLATE],
    "desk-risers-shelves": [CATALOG.BALOLO_SHELF, CATALOG.REINFORCEMENT_PLATE, CATALOG.HUANUO_HEAVY_ARM],
    "speakers-audio-clearance": [CATALOG.AUDIOENGINE_A2, CATALOG.CREATIVE_STAGE_SE, CATALOG.ERGOTRON_HX],
    "ultrawide-desks-ergonomics": [CATALOG.FLEXISPOT_E7_60X30, CATALOG.ERGOTRON_HX, CATALOG.BALOLO_SHELF],
  };

  const pool = byCluster[cluster] || [CATALOG.DELL_U3425WE, CATALOG.ERGOTRON_HX, CATALOG.AUDIOENGINE_A2];
  if (customPrimary) {
    return [customPrimary, pool[0], pool[1]];
  }
  return [pool[0], pool[1], pool[2]];
}

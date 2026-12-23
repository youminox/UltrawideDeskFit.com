export const SITE_NAME = "UltrawideDeskFit";
export const SITE_DOMAIN = "UltrawideDeskFit.com";
export const SITE_URL = "https://ultrawidedeskfit.com";
export const SITE_TAGLINE = "Ultrawide Monitor Desk Fit Calculator, Clearance Guides & Mount Reviews";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterMeta {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  badge: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    slug: "desk-size-ultrawides",
    name: "Desk-Size Specific Ultrawides",
    shortName: "By Desk Size",
    description:
      "Exact monitor fit guides by desk width (36\" to 72\"+), depth (20\" to 32\"), corner desks, and popular IKEA, Uplift, FlexiSpot, and Secretlab tops.",
    badge: "Fit by Desk",
  },
  {
    slug: "34-inch-ultrawides",
    name: "34-Inch Ultrawide Monitors",
    shortName: "34\" Ultrawides",
    description:
      "21:9 34-inch OLED, IPS, and VA monitor reviews, compact-stand picks, USB-C Mac hubs, and head-to-head comparisons.",
    badge: "21:9 Sweet Spot",
  },
  {
    slug: "49-57-inch-super-ultrawides",
    name: "49-Inch & 57-Inch Super-Ultrawides",
    shortName: "49\" & 57\" Super",
    description:
      "32:9 super-ultrawide clearance analysis, 1000R vs 1800R depth savings, desk load limits, and 34\" vs 49\" comparisons.",
    badge: "32:9 Dual-QHD",
  },
  {
    slug: "mid-large-ultrawides",
    name: "29\", 30\", 35\", 38\", 40\" & 45\" Ultrawides",
    shortName: "29\"–45\" Sizes",
    description:
      "Compact 29\"/30\" ultrawides for narrow desks plus tall 38\" (3840x1600), 40\" 5K2K, and 45\" OLED setups.",
    badge: "Specialty Ratios",
  },
  {
    slug: "monitor-arms-mounts",
    name: "Heavy-Duty Monitor Arms & Mounts",
    shortName: "Arms & Mounts",
    description:
      "Gas-spring and mechanical arms rated for 20 to 44+ lb ultrawides, C-clamp vs grommet mounts, VESA 75/100/200, and dual stacked rigs.",
    badge: "Weight & VESA",
  },
  {
    slug: "desk-risers-shelves",
    name: "Desk Risers, Monitor Shelves & Adapters",
    shortName: "Risers & Shelves",
    description:
      "Wide monitor shelves, steel reinforcement plates for hollow IKEA/glass desks, clamp-on desk extenders, and VESA adapters.",
    badge: "Depth Savers",
  },
  {
    slug: "speakers-audio-clearance",
    name: "Desktop Speakers, Soundbars & Audio Clearance",
    shortName: "Audio Clearance",
    description:
      "Compact studio monitors, under-monitor soundbars, clamp-on speaker stands, and low-profile DACs that fit beside wide screens.",
    badge: "Speaker Fit",
  },
  {
    slug: "ultrawide-desks-ergonomics",
    name: "Ultrawide Desks, Standing Frames & Space-Saving Gear",
    shortName: "Desks & Gear",
    description:
      "Deep 30\"+ desks, heavy-duty standing frames, compact 65%/75% keyboards for shallow desks, and clean cable routing.",
    badge: "Full Setups",
  },
];

export function getClusterMeta(slug: string): ClusterMeta {
  return (
    CLUSTERS.find((c) => c.slug === slug) || {
      slug,
      name: slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
      shortName: slug,
      description: "Ultrawide monitor desk fit guides and hardware comparisons.",
      badge: "Guide",
    }
  );
}

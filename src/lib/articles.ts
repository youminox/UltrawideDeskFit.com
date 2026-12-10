import fs from "node:fs";
import path from "node:path";

export interface PlanItem {
  id: number;
  type: "transactional" | "informational";
  cluster: string;
  slug: string;
  primaryKeyword: string;
  searchIntentSummary: string;
  title: string;
  targetTransactionalSlug: string;
  amazonProductFocus: string;
  targetWords: string;
  minWords: number;
  requiresImage: boolean;
  uniqueVisualBrief: string | null;
  status: "pending" | "completed";
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleProductSpec {
  name: string;
  badge: string;
  outerWidth: string;
  standDepth: string;
  weightVesa: string;
  idealFor: string;
  summary: string;
  pros: string[];
  cons: string[];
  amazonQueryUS: string;
  amazonQueryES: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface ArticleData {
  slug: string;
  type: "transactional" | "informational";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  directAnswer: string;
  updatedAt: string;
  readingMinutes: number;
  wordCount: number;
  image?: string | null;
  imageAlt?: string | null;
  imageWidth?: number;
  imageHeight?: number;
  targetTransactionalSlug: string;
  relatedSlugs: string[];
  amazonProductFocus: string;
  quickTable?: {
    headers: string[];
    rows: string[][];
  };
  products?: ArticleProductSpec[];
  sections: ArticleSection[];
  buyingGuide?: {
    heading: string;
    paragraphs: string[];
  };
  faqs: ArticleFaq[];
}

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

export function getAllPlanItems(): PlanItem[] {
  if (!fs.existsSync(PLAN_PATH)) return [];
  const raw = fs.readFileSync(PLAN_PATH, "utf8");
  return raw
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.startsWith("{"))
    .map((l) => JSON.parse(l) as PlanItem);
}

export function getArticleBySlug(slug: string): ArticleData | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleData;
  } catch {
    return null;
  }
}

export function getCompletedArticles(): ArticleData[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
  const out: ArticleData[] = [];
  for (const f of files) {
    try {
      const parsed = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8")) as ArticleData;
      if (parsed && parsed.slug && parsed.title) {
        out.push(parsed);
      }
    } catch {
      // skip invalid file
    }
  }
  return out;
}

export function getArticlesByCluster(cluster: string): ArticleData[] {
  return getCompletedArticles().filter((a) => a.cluster === cluster);
}

export function getFeaturedTransactionalArticles(limit = 6): ArticleData[] {
  return getCompletedArticles()
    .filter((a) => a.type === "transactional" && Boolean(a.image))
    .slice(0, limit);
}

export function getLatestInformationalArticles(limit = 6): ArticleData[] {
  return getCompletedArticles()
    .filter((a) => a.type === "informational")
    .slice(0, limit);
}

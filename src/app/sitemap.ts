import type { MetadataRoute } from "next";
import { getCompletedArticles } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/privacy-policy/`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    { url: `${SITE_URL}/terms-of-service/`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    { url: `${SITE_URL}/amazon-affiliate-disclosure/`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    { url: `${SITE_URL}/legal-notice/`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    { url: `${SITE_URL}/carlos-eden-lingan-borja/`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  const clusterPages: MetadataRoute.Sitemap = CLUSTERS.map((c) => ({
    url: `${SITE_URL}/cluster/${c.slug}/`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const articlePages: MetadataRoute.Sitemap = getCompletedArticles().map((a) => ({
    url: `${SITE_URL}/${a.slug}/`,
    lastModified: a.updatedAt ? new Date(a.updatedAt) : now,
    changeFrequency: "monthly",
    priority: a.type === "transactional" ? 0.9 : 0.75,
  }));

  return [...staticPages, ...clusterPages, ...articlePages];
}

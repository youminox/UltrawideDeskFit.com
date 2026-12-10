import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import { getArticleBySlug, getCompletedArticles } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export async function generateStaticParams() {
  const articles = getCompletedArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: `Not Found | ${SITE_DOMAIN}` };
  }

  const canonical = `${SITE_URL}/${article.slug}/`;
  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: article.title,
      description: article.metaDescription,
      ...(article.type === "transactional" && article.image
        ? { images: [{ url: `${SITE_URL}${article.image}`, width: 960, height: 640, alt: article.imageAlt || article.title }] }
        : {}),
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const targetTransactional =
    article.targetTransactionalSlug && article.targetTransactionalSlug !== article.slug
      ? getArticleBySlug(article.targetTransactionalSlug)
      : null;

  const relatedArticles = (article.relatedSlugs || [])
    .map((s) => getArticleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))
    .slice(0, 3);

  return (
    <ArticleLayout
      article={article}
      relatedArticles={relatedArticles}
      targetTransactional={targetTransactional}
    />
  );
}

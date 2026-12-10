import Link from "next/link";
import type { ArticleData } from "@/lib/articles";
import { buildAmazonUrl, getProductsForCluster, AMAZON_TAG_US } from "@/lib/amazon";
import { getClusterMeta, SITE_URL } from "@/lib/site";
import AmazonAffiliateBox from "./AmazonAffiliateBox";

interface ArticleLayoutProps {
  article: ArticleData;
  relatedArticles: ArticleData[];
  targetTransactional?: ArticleData | null;
}

export default function ArticleLayout({
  article,
  relatedArticles,
  targetTransactional,
}: ArticleLayoutProps) {
  const clusterMeta = getClusterMeta(article.cluster);
  const products = getProductsForCluster(article.cluster, article.amazonProductFocus);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  const articleLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: clusterMeta.name, item: `${SITE_URL}/cluster/${article.cluster}/` },
          { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
        ],
      },
      {
        "@type": "Article",
        headline: article.title,
        description: article.metaDescription,
        mainEntityOfPage: canonicalUrl,
        datePublished: article.updatedAt,
        dateModified: article.updatedAt,
        inLanguage: "en-US",
        author: { "@type": "Person", name: "Carlos Lingan Borja" },
        publisher: { "@type": "Organization", name: "UltrawideDeskFit.com", url: `${SITE_URL}/` },
        ...(article.type === "transactional" && article.image
          ? { image: `${SITE_URL}${article.image}` }
          : {}),
      },
      ...(article.faqs?.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: article.faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            },
          ]
        : []),
      ...(article.type === "transactional" && article.products?.length
        ? [
            {
              "@type": "ItemList",
              name: article.title,
              itemListElement: article.products.map((p, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: p.name,
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
        <Link href="/" className="hover:text-[#0284c7]">Home</Link>
        <span>/</span>
        <Link href={`/cluster/${article.cluster}/`} className="hover:text-[#0284c7]">
          {clusterMeta.name}
        </Link>
        <span>/</span>
        <span className="text-slate-800 truncate max-w-[260px] sm:max-w-md">{article.title}</span>
      </nav>

      {/* Header — Informational: purely typographic (NO image, NO empty container) */}
      <header className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-sky-50/40 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
          <span className="rounded-full bg-[#0b1622] px-3 py-1 text-white">
            {clusterMeta.badge}
          </span>
          <span className="rounded-full bg-sky-100 px-3 py-1 text-[#0369a1]">
            {article.type === "transactional" ? "Buyer's Comparison & Fit Review" : "Desk Clearance Guide"}
          </span>
          <span className="text-slate-500">
            {article.readingMinutes} min read · {article.wordCount.toLocaleString()} words · Updated {article.updatedAt}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
          {article.title}
        </h1>

        {/* Direct Answer Box (Featured Snippets & AI Overviews) */}
        <div className="mt-5 rounded-2xl border-l-4 border-[#0284c7] bg-white p-4 sm:p-5 shadow-2xs">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#0284c7] mb-1">
            Quick Desk-Fit Answer
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-slate-800 font-medium">
            {article.directAnswer}
          </p>
        </div>
      </header>

      {/* Transactional ONLY: Quick Comparison Table above the fold + Realistic WebP Image (< 100 KB) */}
      {article.type === "transactional" && article.quickTable && (
        <section className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="border-b border-slate-100 bg-slate-50 px-5 py-3">
            <h2 className="font-display text-base font-extrabold text-slate-900">
              Quick Comparison: Dimensions, Stand Depth &amp; Weight
            </h2>
          </div>
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50/60 text-slate-700 border-b border-slate-200">
              <tr>
                {article.quickTable.headers.map((h, i) => (
                  <th key={i} className="px-4 py-3 font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {article.quickTable.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-sky-50/30">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className={`px-4 py-3 ${cIdx === 0 ? "font-bold text-slate-900" : "text-slate-700"}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {article.type === "transactional" && article.image && (
        <figure className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
          <img
            src={article.image}
            alt={article.imageAlt || article.title}
            width={article.imageWidth || 960}
            height={article.imageHeight || 640}
            loading="lazy"
            className="h-auto w-full object-cover"
          />
          <figcaption className="bg-white px-4 py-2.5 text-xs text-slate-500 border-t border-slate-100">
            {article.imageAlt || article.title}
          </figcaption>
        </figure>
      )}

      {/* Transactional Product Cards */}
      {article.type === "transactional" && article.products && article.products.length > 0 && (
        <section className="mt-10 space-y-6">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Detailed Desk-Fit &amp; Hardware Reviews
          </h2>
          {article.products.map((prod, idx) => {
            const amazonUrl = buildAmazonUrl(
              { queryUS: prod.amazonQueryUS, queryES: prod.amazonQueryES },
              "US"
            );
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-extrabold text-[#0369a1]">
                    #{idx + 1} · {prod.badge}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    Ideal for: {prod.idealFor}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-extrabold text-slate-900">
                  {prod.name}
                </h3>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3 rounded-xl bg-slate-50 p-3 text-xs">
                  <div>
                    <span className="block text-slate-500">Outer Width / Footprint</span>
                    <strong className="text-slate-900">{prod.outerWidth}</strong>
                  </div>
                  <div>
                    <span className="block text-slate-500">Stand / Mount Depth</span>
                    <strong className="text-slate-900">{prod.standDepth}</strong>
                  </div>
                  <div>
                    <span className="block text-slate-500">Weight &amp; VESA</span>
                    <strong className="text-slate-900">{prod.weightVesa}</strong>
                  </div>
                </div>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
                  {prod.summary}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs sm:text-sm">
                  <div className="rounded-xl bg-emerald-50/60 p-3.5 border border-emerald-100">
                    <p className="font-bold text-emerald-900 mb-1.5">Pros</p>
                    <ul className="space-y-1 text-emerald-800">
                      {prod.pros.map((pro, i) => (
                        <li key={i}>+ {pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl bg-rose-50/60 p-3.5 border border-rose-100">
                    <p className="font-bold text-rose-900 mb-1.5">Cons</p>
                    <ul className="space-y-1 text-rose-800">
                      {prod.cons.map((con, i) => (
                        <li key={i}>− {con}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={amazonUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#f59e0b] px-5 py-2.5 text-sm font-extrabold text-slate-950 hover:bg-[#d97706] transition"
                  >
                    Check Price on Amazon →
                  </a>
                  <span className="text-[11px] text-slate-400">
                    Affiliate tag: {AMAZON_TAG_US}
                  </span>
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* Main Content Sections */}
      <div className="mt-10 space-y-8">
        {article.sections.map((sec, idx) => (
          <section key={idx} className="space-y-3">
            <h2 className="font-display text-2xl font-extrabold text-slate-900">
              {sec.heading}
            </h2>
            {sec.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="text-base leading-relaxed text-slate-700">
                {p}
              </p>
            ))}
            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="mt-3 space-y-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-sm text-slate-800">
                {sec.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#0284c7]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {sec.table && (
              <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-slate-800 border-b border-slate-200">
                    <tr>
                      {sec.table.headers.map((h, hIdx) => (
                        <th key={hIdx} className="px-4 py-3 font-bold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className={`px-4 py-3 ${cIdx === 0 ? "font-bold text-slate-900" : "text-slate-700"}`}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Mid-article contextual Amazon Affiliate Card on every page */}
            {idx === 1 && (
              <AmazonAffiliateBox
                variant="inline"
                sectionTitle="Recommended Desk-Fit Hardware"
                sectionSubtitle="Verified dimensions and VESA compatibility"
                products={products}
              />
            )}
          </section>
        ))}

        {/* Ensure Amazon Affiliate Box renders even if fewer than 2 sections */}
        {article.sections.length < 2 && (
          <AmazonAffiliateBox
            variant="inline"
            sectionTitle="Recommended Desk-Fit Hardware"
            sectionSubtitle="Verified dimensions and VESA compatibility"
            products={products}
          />
        )}
      </div>

      {/* Buying Guide (Transactional) */}
      {article.buyingGuide && (
        <section className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-3">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            {article.buyingGuide.heading}
          </h2>
          {article.buyingGuide.paragraphs.map((p, idx) => (
            <p key={idx} className="text-base leading-relaxed text-slate-700">
              {p}
            </p>
          ))}
        </section>
      )}

      {/* Internal Linking to Target Transactional Hub & Cluster Siblings */}
      {(targetTransactional || relatedArticles.length > 0) && (
        <section className="mt-10 rounded-3xl border border-sky-200 bg-sky-50/50 p-6">
          <h2 className="font-display text-lg font-extrabold text-slate-900">
            Related Desk Fit Guides &amp; Hardware Comparisons
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {targetTransactional && targetTransactional.slug !== article.slug && (
              <Link
                href={`/${targetTransactional.slug}/`}
                className="rounded-xl border border-[#0284c7]/40 bg-white p-4 hover:border-[#0284c7] transition"
              >
                <span className="text-[11px] font-extrabold uppercase text-[#0284c7]">
                  Top Recommended Comparison
                </span>
                <p className="mt-1 text-sm font-bold text-slate-900">{targetTransactional.title}</p>
              </Link>
            )}
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/${rel.slug}/`}
                className="rounded-xl border border-slate-200 bg-white p-4 hover:border-[#0284c7] transition"
              >
                <span className="text-[11px] font-bold uppercase text-slate-500">
                  {rel.type === "transactional" ? "Buyer's Guide" : "Desk Clearance Guide"}
                </span>
                <p className="mt-1 text-sm font-bold text-slate-900">{rel.title}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* FAQs */}
      {article.faqs && article.faqs.length > 0 && (
        <section className="mt-10 space-y-4">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {article.faqs.map((faq, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="font-display text-base font-extrabold text-slate-900">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bottom 3-Card Amazon Showcase */}
      <AmazonAffiliateBox
        variant="showcase"
        sectionTitle="Compare Compatible Gear on Amazon"
        sectionSubtitle="Automatically routes to Amazon.com (US) or Amazon.es (Spain)"
        products={products}
      />
    </article>
  );
}

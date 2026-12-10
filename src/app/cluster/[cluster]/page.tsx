import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterMeta, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export async function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = CLUSTERS.find((c) => c.slug === cluster);
  if (!meta) return { title: `Cluster | ${SITE_DOMAIN}` };
  const canonical = `${SITE_URL}/cluster/${meta.slug}/`;
  return {
    title: `${meta.name} — Guides & Comparisons`,
    description: meta.description,
    alternates: { canonical },
  };
}

export default async function ClusterPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const exists = CLUSTERS.some((c) => c.slug === cluster);
  if (!exists) notFound();

  const meta = getClusterMeta(cluster);
  const articles = getArticlesByCluster(cluster);
  const transactional = articles.filter((a) => a.type === "transactional");
  const informational = articles.filter((a) => a.type === "informational");

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-500">
        <Link href="/" className="hover:text-[#0284c7]">Home</Link>
        <span>/</span>
        <span className="text-slate-900">{meta.name}</span>
      </nav>

      <header className="rounded-3xl bg-[#0b1622] p-8 text-white">
        <span className="rounded-full bg-sky-500/20 px-3 py-1 text-xs font-bold text-sky-300">
          {meta.badge}
        </span>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold">{meta.name}</h1>
        <p className="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">{meta.description}</p>
        <p className="mt-4 text-xs text-sky-300 font-bold">
          {transactional.length} Buyer&apos;s Comparisons · {informational.length} Technical Desk-Fit Guides
        </p>
      </header>

      {transactional.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Hardware Comparisons &amp; Buyer&apos;s Guides
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {transactional.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition hover:border-[#0284c7]"
              >
                {art.image && (
                  <div className="aspect-[3/2] w-full overflow-hidden bg-slate-100">
                    <img
                      src={art.image}
                      alt={art.imageAlt || art.title}
                      width={art.imageWidth || 960}
                      height={art.imageHeight || 640}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-5">
                  <span className="text-[11px] font-bold text-[#0284c7]">
                    Comparison · {art.wordCount.toLocaleString()} words
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-extrabold text-slate-900 group-hover:text-[#0284c7]">
                    {art.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {informational.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Technical Clearance &amp; Measurement Guides
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {informational.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#0284c7]"
              >
                <span className="text-[11px] font-bold uppercase text-slate-500">
                  Desk-Fit Guide · {art.wordCount.toLocaleString()} words
                </span>
                <h3 className="mt-1.5 font-display text-base font-extrabold text-slate-900">
                  {art.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">{art.directAnswer}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {articles.length === 0 && (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
          Guides for this cluster are being published in batches. Use our{" "}
          <Link href="/#desk-calculator" className="font-bold text-[#0284c7] underline">
            Desk Fit Calculator
          </Link>{" "}
          in the meantime.
        </div>
      )}
    </div>
  );
}

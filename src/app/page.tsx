import Link from "next/link";
import UltrawideDeskCalculator from "@/components/UltrawideDeskCalculator";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import {
  getFeaturedTransactionalArticles,
  getLatestInformationalArticles,
  getCompletedArticles,
} from "@/lib/articles";
import { getProductsForCluster } from "@/lib/amazon";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";

export const dynamic = "force-static";

export default function HomePage() {
  const featuredTransactional = getFeaturedTransactionalArticles(6);
  const latestInformational = getLatestInformationalArticles(6);
  const totalPublished = getCompletedArticles().length;
  const showcaseProducts = getProductsForCluster("desk-size-ultrawides");

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0b1622] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.18),transparent_45%),radial-gradient(circle_at_80%_75%,rgba(16,185,129,0.14),transparent_45%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-bold text-sky-300">
              Precision Desk Fit Engineering · {totalPublished > 0 ? `${totalPublished.toLocaleString()} Published Guides` : "1,600+ Planned Guides"}
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-6xl leading-[1.06]">
              Know Exactly How Much{" "}
              <span className="text-[#38bdf8]">Desk Space</span> Remains Before You Buy.
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300">
              Enter your desk width and depth to compare outer curved monitor widths, stock stand footprints vs. VESA monitor arms, speaker clearance, and heavy-duty weight ratings across 29&quot; to 57&quot; ultrawides.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#desk-calculator"
                data-magnetic
                className="rounded-xl bg-[#38bdf8] px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg hover:bg-sky-300 transition"
              >
                Launch Desk Fit Calculator ↓
              </a>
              <Link
                href="/cluster/desk-size-ultrawides/"
                className="rounded-xl border border-slate-600 bg-slate-800/60 px-6 py-3.5 text-sm font-bold text-white hover:border-sky-400 transition"
              >
                Browse Guides by Desk Size
              </Link>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="font-display text-xl font-extrabold text-[#38bdf8]">31.9&quot;–52.3&quot;</p>
              <p className="mt-1 text-slate-400">Outer curved widths measured across 34&quot;–57&quot; models</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="font-display text-xl font-extrabold text-emerald-400">Up to 12&quot;</p>
              <p className="mt-1 text-slate-400">Front desk depth reclaimed with a VESA monitor arm</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="font-display text-xl font-extrabold text-amber-400">15–44+ lb</p>
              <p className="mt-1 text-slate-400">Arm weight &amp; tilt head ratings verified per panel</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="font-display text-xl font-extrabold text-white">US &amp; ES</p>
              <p className="mt-1 text-slate-400">Live Amazon availability for USA &amp; Spain setups</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Calculator */}
      <div className="mx-auto max-w-7xl px-4 -mt-6 sm:px-6">
        <UltrawideDeskCalculator />
      </div>

      {/* Featured Transactional Guides WITH Photos (Required on Home) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6" data-reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0284c7]">
              Tested Hardware &amp; Buyer&apos;s Comparisons
            </span>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
              Featured Ultrawide &amp; Monitor Arm Buying Guides
            </h2>
          </div>
          <Link
            href="/cluster/34-inch-ultrawides/"
            className="text-sm font-bold text-[#0284c7] hover:underline"
          >
            Explore all comparisons →
          </Link>
        </div>

        {featuredTransactional.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTransactional.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="spot group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-[#0284c7]"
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
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="inline-block rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0369a1]">
                      Buyer&apos;s Guide · {art.wordCount.toLocaleString()} words
                    </span>
                    <h3 className="mt-2.5 font-display text-lg font-extrabold text-slate-900 group-hover:text-[#0284c7]">
                      {art.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {art.directAnswer}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-extrabold text-[#0284c7]">
                    Read Comparison &amp; Specs →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            Featured transactional guides with verified setup photography appear here as batches publish.
          </div>
        )}
      </section>

      {/* Quick 34" vs 49" Desk Fit Comparison */}
      <section className="bg-slate-900 py-14 text-white" data-reveal>
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
            34-Inch vs. 49-Inch Ultrawide: Quick Desk Clearance Reality Check
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">
            Choosing between 21:9 (34&quot;) and 32:9 (49&quot;) comes down to your horizontal speaker room and desk depth.
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-700 bg-slate-800/60">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-700 bg-slate-800 text-sky-300">
                <tr>
                  <th className="px-4 py-3 font-bold">Desk Width × Depth</th>
                  <th className="px-4 py-3 font-bold">34&quot; (32.0&quot; Wide)</th>
                  <th className="px-4 py-3 font-bold">49&quot; 1000R (45.1&quot; Wide)</th>
                  <th className="px-4 py-3 font-bold">Best Mount Strategy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/70">
                <tr>
                  <td className="px-4 py-3 font-bold">48&quot; × 24&quot; Desk</td>
                  <td className="px-4 py-3 text-emerald-300 font-semibold">Fits + 8&quot;/side speakers</td>
                  <td className="px-4 py-3 text-rose-300 font-semibold">Too tight (1.4&quot;/side)</td>
                  <td className="px-4 py-3">Compact 34&quot; + VESA arm</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold">55&quot; × 28&quot; Desk</td>
                  <td className="px-4 py-3 text-emerald-300 font-semibold">Fits + 11.5&quot;/side speakers</td>
                  <td className="px-4 py-3 text-amber-300 font-semibold">Fits (4.9&quot;/side — compact speakers)</td>
                  <td className="px-4 py-3">Heavy-duty arm + 4&quot; speakers</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold">60&quot; × 30&quot; Desk</td>
                  <td className="px-4 py-3 text-emerald-300 font-semibold">Roomy + PC tower on desk</td>
                  <td className="px-4 py-3 text-emerald-300 font-semibold">Fits + 7.4&quot;/side speakers</td>
                  <td className="px-4 py-3">Ergotron HX or 44 lb gas arm</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold">72&quot; × 30&quot; Desk</td>
                  <td className="px-4 py-3 text-emerald-300 font-semibold">Dual-monitor or studio room</td>
                  <td className="px-4 py-3 text-emerald-300 font-semibold">Ideal (13.4&quot;/side clearance)</td>
                  <td className="px-4 py-3">Stock stand or heavy-duty arm</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 8 SEO Cluster Silos */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6" data-reveal>
        <h2 className="font-display text-3xl font-extrabold text-slate-900">
          Browse All 8 Ultrawide Desk-Fit Silos
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Organized by desk dimensions, monitor diagonal, VESA arm load capacity, and audio clearance.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLUSTERS.map((c) => (
            <Link
              key={c.slug}
              href={`/cluster/${c.slug}/`}
              className="spot rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:border-[#0284c7]"
            >
              <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                {c.badge}
              </span>
              <h3 className="mt-3 font-display text-base font-extrabold text-slate-900">{c.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{c.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Informational Guides (Typographic Only — NO images) */}
      {latestInformational.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6" data-reveal>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            Latest Desk Clearance &amp; Sizing Guides
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {latestInformational.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#0284c7]"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0284c7]">
                  Technical Guide · {art.wordCount.toLocaleString()} words
                </span>
                <h3 className="mt-2 font-display text-base font-extrabold text-slate-900">
                  {art.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs text-slate-600">{art.directAnswer}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Amazon Affiliate Showcase */}
      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <AmazonAffiliateBox
          variant="showcase"
          sectionTitle={`Top-Rated Desk Fit Hardware on ${SITE_DOMAIN}`}
          sectionSubtitle="Verified dimensions, VESA ratings, and automatic US / Spain Amazon routing"
          products={showcaseProducts}
        />
      </div>
    </div>
  );
}

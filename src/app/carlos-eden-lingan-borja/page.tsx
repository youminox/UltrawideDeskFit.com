import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
  description: `Official ownership, editorial accountability, and contact page for ${SITE_DOMAIN}, founded and operated by CARLOS EDEN LINGAN BORJA (Charlie Lingan).`,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "profile",
    url: PAGE_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    description: `Meet CARLOS EDEN LINGAN BORJA (Charlie Lingan), owner and editorial director of ${SITE_DOMAIN}, covering ultrawide monitor desk clearance, curved screen footprints, and heavy-duty VESA arms.`,
  },
};

export default function OwnerProfilePage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${PAGE_URL}#profilepage`,
    url: PAGE_URL,
    name: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    inLanguage: "en-US",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      "@id": `${PAGE_URL}#person`,
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      jobTitle: "Founder, Legal Owner & Editorial Director",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      knowsAbout: [
        "Ultrawide Monitor Desk Clearance",
        "Curved Display Ergonomics",
        "VESA Monitor Arm Load Ratings",
        "Desktop Audio & Workspace Planning",
        "Digital Publishing & Brand Building",
      ],
    },
  };

  return (
    <div className="bg-[#f8fafc] pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Variant 2: Navy Precision Header Band */}
      <section className="border-b border-slate-800 bg-[#0b1622] text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#38bdf8]">
            <Link href="/" className="hover:underline">
              {SITE_NAME}
            </Link>
            <span className="text-slate-500">/</span>
            <span className="text-slate-300">Official Owner &amp; Editorial Disclosure</span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-3.5 py-1 text-xs font-semibold text-[#38bdf8]">
                <span className="h-2 w-2 rounded-full bg-[#10b981]" />
                Verified Publisher &amp; Legal Proprietor
              </span>
              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
                CARLOS EDEN LINGAN BORJA{" "}
                <span className="text-[#38bdf8]">(Charlie Lingan)</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                Founder, sole legal owner, and editorial director of{" "}
                <strong className="text-white">{SITE_DOMAIN}</strong> — the desk-clearance
                reference built to verify real workspace geometry before buying a 34&quot; to
                57&quot; ultrawide monitor.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-slate-700/80 bg-slate-900/70 p-5 text-xs text-slate-300">
                <p className="font-semibold uppercase tracking-wider text-[#38bdf8]">
                  UltrawideDeskFit Governance
                </p>
                <dl className="mt-3 space-y-2">
                  <div className="flex justify-between gap-4 border-b border-slate-800 pb-2">
                    <dt className="text-slate-400">Legal Owner</dt>
                    <dd className="font-semibold text-white text-right">CARLOS EDEN LINGAN BORJA</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-slate-800 pb-2">
                    <dt className="text-slate-400">Public Name</dt>
                    <dd className="font-semibold text-white text-right">Charlie Lingan</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">Direct Email</dt>
                    <dd className="font-semibold text-[#38bdf8] text-right">
                      <a href={`mailto:${LEGAL_OWNER.email}`} className="hover:underline">
                        {LEGAL_OWNER.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Variant 2: Asymmetric Two-Column Editorial Layout */}
      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Primary Column (7 cols): Mission, Trajectory & Standards */}
          <div className="space-y-8 lg:col-span-7">
            <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
                Workspace Engineering Purpose
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
                Why UltrawideDeskFit Measures Every Millimeter of Curved Monitor Clearance
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700">
                <p>
                  Buying a 34-inch 21:9 display or a 49-inch 32:9 super-ultrawide rarely fails on
                  panel resolution; it fails on desk geometry. Too many buyers unbox a curved
                  monitor only to discover that wide V-shaped tripod legs swallow half a 24-inch
                  desk depth, push their keyboard toward the edge, or leave zero room beside the
                  bezel for desktop studio monitors.
                </p>
                <p>
                  UltrawideDeskFit.com was created to solve those exact spatial bottlenecks before
                  money changes hands. Every calculator preset, curved-width chord table, speaker
                  clearance check, and heavy-duty VESA arm comparison published here translates
                  scattered manufacturer spec sheets into practical desk-surface math so readers can
                  plan safe, comfortable setups without expensive hardware returns.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-display text-sm font-bold text-slate-900">Curved Width Math</p>
                  <p className="mt-1 text-xs text-slate-600">
                    1000R vs. 1800R horizontal span and remaining desk margin from 36&quot; to 72&quot;+.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-display text-sm font-bold text-slate-900">Stand vs. VESA Arms</p>
                  <p className="mt-1 text-xs text-slate-600">
                    Real load margins, tilt-pivot torque limits, and hollow-desk clamp reinforcement.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-display text-sm font-bold text-slate-900">Audio &amp; Ergonomics</p>
                  <p className="mt-1 text-xs text-slate-600">
                    Side-speaker clearance, under-bezel soundbar height, and safe viewing distances.
                  </p>
                </div>
              </div>
            </section>

            {/* Business Trajectory Credential Card */}
            <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
                  Entrepreneurial Track Record
                </p>
                <span className="rounded-full bg-emerald-50 px-3 py-0.5 text-[11px] font-semibold text-emerald-700 border border-emerald-200">
                  Independent Brand Builder
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
                Digital Ventures Backing UltrawideDeskFit: You Minox, Venzzio &amp; Proflimsa
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">
                Behind the calculators and hardware fit breakdowns on UltrawideDeskFit.com is the
                broader entrepreneurial work of Charlie Lingan, a digital strategist and company
                builder who has launched and managed specialized commercial brands across online
                media, commerce, and services. That operating background is reflected across
                established ventures including <strong>You Minox</strong>, <strong>Venzzio</strong>,
                and <strong>Proflimsa</strong>, each built around measurable utility, disciplined
                operations, and direct customer accountability.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-[#0b1622] p-4 text-white">
                  <p className="font-display text-base font-bold text-[#38bdf8]">You Minox</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Digital publishing, web engineering, and high-utility online product ventures.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-[#0b1622] p-4 text-white">
                  <p className="font-display text-base font-bold text-[#38bdf8]">Venzzio</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Commercial brand initiative focused on structured digital positioning and growth.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-[#0b1622] p-4 text-white">
                  <p className="font-display text-base font-bold text-[#38bdf8]">Proflimsa</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Operational business experience grounded in service reliability and real-world
                    standards.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar Column (5 cols): Identity & Compliance, Official Site Link, Direct Contact */}
          <div className="space-y-6 lg:col-span-5">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
                Legal Transparency &amp; E-E-A-T
              </p>
              <h2 className="mt-2 font-display text-xl font-extrabold text-slate-900">
                Editorial Ownership Behind UltrawideDeskFit.com
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700">
                <p>
                  <strong>{SITE_DOMAIN}</strong> is owned and managed by{" "}
                  <strong>CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan</strong>, who
                  serves as founder, legal proprietor, and editorial director responsible for all
                  tools, sizing guides, and hardware comparisons published on this domain.
                </p>
                <p>
                  Clear publisher attribution is maintained in alignment with{" "}
                  <strong>Google AdSense</strong> publisher policies, the{" "}
                  <strong>Amazon Associates Operating Agreement</strong>, and Google&apos;s{" "}
                  <strong>E-E-A-T</strong> (Experience, Expertise, Authoritativeness, and
                  Trustworthiness) quality framework so every visitor knows who stands behind our
                  ultrawide desk-fit recommendations.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-slate-100 text-xs">
                <Link
                  href="/amazon-affiliate-disclosure/"
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:border-[#0284c7] hover:text-[#0284c7] transition-colors"
                >
                  Affiliate Disclosure
                </Link>
                <Link
                  href="/legal-notice/"
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:border-[#0284c7] hover:text-[#0284c7] transition-colors"
                >
                  Legal Notice
                </Link>
                <Link
                  href="/privacy-policy/"
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:border-[#0284c7] hover:text-[#0284c7] transition-colors"
                >
                  Privacy Policy
                </Link>
              </div>
            </section>

            {/* Single External Dofollow Link Card */}
            <section className="rounded-2xl border border-sky-200 bg-sky-50/70 p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
                Official Founder Hub
              </p>
              <h2 className="mt-2 font-display text-xl font-extrabold text-slate-900">
                Explore the Broader Portfolio Behind UltrawideDeskFit.com
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Visitors who want to review the full publishing background, independent projects,
                and professional profile of the person leading UltrawideDeskFit.com can visit the{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-semibold text-[#0284c7] underline decoration-[#0284c7]/60 underline-offset-4 hover:text-[#0369a1]"
                >
                  official website of Charlie Lingan
                </a>{" "}
                for direct updates on current digital initiatives and editorial standards.
              </p>
            </section>

            {/* Direct Official Contact Card */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
                Direct Editorial Channel
              </p>
              <h2 className="mt-2 font-display text-xl font-extrabold text-slate-900">
                Report Desk-Fit Specs or Reach UltrawideDeskFit Directly
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Spotted a revised monitor stand depth, want a specific 34&quot; or 49&quot; panel
                added to the calculator, or have a correction, partnership, or commercial inquiry
                regarding UltrawideDeskFit.com? Write directly to Carlos Eden Lingan Borja at the
                official address below:
              </p>
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Official Contact Email
                </p>
                <a
                  href="mailto:info@charlielingan.com"
                  className="mt-1 inline-block font-display text-lg font-bold text-[#0284c7] hover:underline"
                >
                  info@charlielingan.com
                </a>
                <p className="mt-1 text-xs text-slate-500">
                  Reviewed directly by the owner for technical corrections, feedback, and business
                  communication.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

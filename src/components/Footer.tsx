import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#0b1622] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="font-display text-xl font-extrabold text-white">
              Ultrawide<span className="text-[#38bdf8]">DeskFit</span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Precision desk clearance calculators, outer curved monitor dimensions, stand vs. VESA arm footprint checks, and speaker spacing guides for ultrawide setups.
            </p>
            <p className="mt-4 text-[11px] text-slate-400">
              As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Monitor &amp; Desk Silos</h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(0, 4).map((c) => (
                <li key={c.slug}>
                  <Link href={`/cluster/${c.slug}/`} className="hover:text-[#38bdf8] transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Mounts, Audio &amp; Desks</h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(4).map((c) => (
                <li key={c.slug}>
                  <Link href={`/cluster/${c.slug}/`} className="hover:text-[#38bdf8] transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Legal &amp; Disclosure</h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/amazon-affiliate-disclosure/" className="hover:text-[#38bdf8] transition-colors">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-[#38bdf8] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="hover:text-[#38bdf8] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal-notice/" className="hover:text-[#38bdf8] transition-colors">
                  Legal Notice &amp; Contact
                </Link>
              </li>
              <li>
                <Link href="/carlos-eden-lingan-borja/" className="hover:text-[#38bdf8] transition-colors">
                  Site Owner &amp; Editorial Profile
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN}. This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-white underline decoration-[#38bdf8]/70 underline-offset-4 hover:text-[#38bdf8] transition-colors"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
          <p>
            Contact:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="hover:text-[#38bdf8] transition-colors">
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

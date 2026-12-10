import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-extrabold text-slate-900">Terms of Service</h1>
      <p className="mt-2 text-xs text-slate-500">Last updated: December 2026</p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
        <p>
          By accessing <strong>{SITE_DOMAIN}</strong>, operated by <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location}), you agree to these Terms of Service.
        </p>
        <h2 className="font-display text-xl font-bold text-slate-900 pt-2">1. Informational &amp; Measurement Estimates</h2>
        <p>
          All monitor dimensions, stand footprints, speaker clearance calculations, and VESA arm weight ratings published on {SITE_DOMAIN} are provided for informational and planning purposes. Always verify final manufacturer specifications and desk structural load limits before drilling or clamping heavy hardware.
        </p>
        <h2 className="font-display text-xl font-bold text-slate-900 pt-2">2. Intellectual Property</h2>
        <p>
          All original articles, calculator logic, and comparative tables on {SITE_DOMAIN} belong to {LEGAL_OWNER.name}. Reproduction or automated scraping without written permission is prohibited.
        </p>
        <h2 className="font-display text-xl font-bold text-slate-900 pt-2">3. Contact</h2>
        <p>
          Questions regarding these terms may be sent to{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0284c7] underline">{LEGAL_OWNER.email}</a>.
        </p>
      </div>
    </div>
  );
}

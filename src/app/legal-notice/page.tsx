import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice & Contact",
  description: `Legal ownership and contact details for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-extrabold text-slate-900">Legal Notice &amp; Contact</h1>
      <div className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700">
        <p>
          <strong>Website:</strong> {SITE_DOMAIN} (<a href={SITE_URL} className="text-[#0284c7] underline">{SITE_URL}</a>)
        </p>
        <p>
          <strong>Owner &amp; Operator:</strong> {LEGAL_OWNER.name}
        </p>
        <p>
          <strong>Domicile:</strong> {LEGAL_OWNER.location}
        </p>
        <p>
          <strong>Contact Email:</strong>{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0284c7] underline">{LEGAL_OWNER.email}</a>
        </p>
        <p className="pt-2 text-xs text-slate-500">
          For editorial corrections, monitor dimension updates, partnership inquiries, or legal notices, please reach out to {LEGAL_OWNER.email}.
        </p>
      </div>
    </div>
  );
}

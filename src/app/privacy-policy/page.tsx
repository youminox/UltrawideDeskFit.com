import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE_DOMAIN}, operated by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
      <p className="mt-2 text-xs text-slate-500">Last updated: December 2026</p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
        <p>
          <strong>{SITE_DOMAIN}</strong> is owned and operated by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
          <strong>{LEGAL_OWNER.location}</strong>, with contact email{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0284c7] underline">{LEGAL_OWNER.email}</a>.
        </p>
        <h2 className="font-display text-xl font-bold text-slate-900 pt-2">1. Information We Collect</h2>
        <p>
          When you use our interactive Desk Fit Calculator, calculations run locally in your browser. If you use our optional AI Chat Advisor, your messages and an anonymous browser session identifier are stored securely to deliver responses and improve desk-fit accuracy.
        </p>
        <h2 className="font-display text-xl font-bold text-slate-900 pt-2">2. Cookies, Analytics &amp; Advertising</h2>
        <p>
          We may use Google AdSense Auto Ads and standard analytics cookies to understand aggregate traffic and serve relevant ads. Third-party vendors, including Google, use cookies to serve ads based on prior visits. You may opt out of personalized advertising via Google Ads Settings.
        </p>
        <h2 className="font-display text-xl font-bold text-slate-900 pt-2">3. Affiliate Links</h2>
        <p>
          Clicking product links to Amazon.com or Amazon.es may set an affiliate referral cookie in accordance with the Amazon Associates Program.
        </p>
        <h2 className="font-display text-xl font-bold text-slate-900 pt-2">4. Contact</h2>
        <p>
          For privacy requests or data deletion inquiries, write to{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0284c7] underline">{LEGAL_OWNER.email}</a>.
        </p>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { AMAZON_TAG_ES, AMAZON_TAG_US } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Official Amazon Associates disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/amazon-affiliate-disclosure/` },
};

export default function AmazonDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-extrabold text-slate-900">Amazon Affiliate Disclosure</h1>
      <p className="mt-2 text-xs text-slate-500">Last updated: December 2026</p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
        <p className="rounded-2xl border border-amber-200 bg-amber-50 p-4 font-semibold text-amber-950">
          As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
        </p>
        <p>
          <strong>{SITE_DOMAIN}</strong>, owned and operated by <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location}), participates in the Amazon Services LLC Associates Program and the Amazon EU Associates Programme, affiliate advertising programs designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com (tracking ID: <code>{AMAZON_TAG_US}</code>) and Amazon.es (tracking ID: <code>{AMAZON_TAG_ES}</code>).
        </p>
        <p>
          When you click an Amazon link on our site and make a purchase, we may receive a small commission at no additional cost to you. Our desk clearance measurements, weight limits, and product recommendations are independent and never influenced by affiliate commissions.
        </p>
      </div>
    </div>
  );
}

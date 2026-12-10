"use client";

import { useEffect, useState } from "react";
import {
  AMAZON_TAG_ES,
  AMAZON_TAG_US,
  AmazonProductRecommendation,
  AmazonStoreRegion,
  buildAmazonUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";

interface AmazonAffiliateBoxProps {
  variant: "inline" | "showcase" | "sidebar";
  sectionTitle: string;
  sectionSubtitle: string;
  products: [
    AmazonProductRecommendation,
    AmazonProductRecommendation,
    AmazonProductRecommendation,
  ];
}

export default function AmazonAffiliateBox({
  variant,
  sectionTitle,
  sectionSubtitle,
  products,
}: AmazonAffiliateBoxProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const primaryProduct = products[0];
  const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";

  const regionToggle = (
    <div className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
      <span>Store:</span>
      <button
        type="button"
        onClick={() => setRegion("US")}
        className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
          region === "US" ? "bg-[#0ea5e9] text-white font-extrabold" : "hover:text-slate-900"
        }`}
        title={`Amazon US (${AMAZON_TAG_US})`}
      >
        US
      </button>
      <button
        type="button"
        onClick={() => setRegion("ES")}
        className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
          region === "ES" ? "bg-[#0ea5e9] text-white font-extrabold" : "hover:text-slate-900"
        }`}
        title={`Amazon Spain (${AMAZON_TAG_ES})`}
      >
        ES
      </button>
    </div>
  );

  if (variant === "inline") {
    const url = buildAmazonUrl(primaryProduct, region);
    return (
      <aside
        aria-label="Recommended hardware on Amazon"
        className="my-8 rounded-2xl border-2 border-[#0ea5e9]/40 bg-gradient-to-br from-slate-50 via-sky-50/40 to-white p-5 sm:p-6 shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0ea5e9]/15 px-3 py-1 text-xs font-extrabold text-[#0369a1]">
            {primaryProduct.badge}
          </span>
          {regionToggle}
        </div>
        <h3 className="font-display text-lg font-extrabold text-slate-900">{primaryProduct.title}</h3>
        <p className="mt-1 text-sm text-slate-600">{primaryProduct.subtitle}</p>
        <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
          {primaryProduct.features.map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-0.5 text-emerald-600 font-bold">✓</span>
              <span>{feat}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <a
            href={url}
            target="_blank"
            rel="nofollow sponsored noopener"
            className="inline-flex items-center gap-2 rounded-xl bg-[#f59e0b] px-5 py-2.5 text-sm font-extrabold text-slate-950 shadow-sm hover:bg-[#d97706] transition"
          >
            {primaryProduct.ctaLabel} ({storeName}) →
          </a>
          <span className="text-[11px] text-slate-500">
            Affiliate link ({region === "ES" ? AMAZON_TAG_ES : AMAZON_TAG_US})
          </span>
        </div>
      </aside>
    );
  }

  return (
    <section className="my-10 rounded-3xl border border-slate-200 bg-slate-50/80 p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">{sectionTitle}</h2>
          <p className="mt-1 text-sm text-slate-600">{sectionSubtitle}</p>
        </div>
        {regionToggle}
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {products.map((p) => {
          const href = buildAmazonUrl(p, region);
          return (
            <div
              key={p.id}
              className="spot flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div>
                <span className="inline-block rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0369a1]">
                  {p.badge}
                </span>
                <h3 className="mt-2.5 font-display text-base font-extrabold text-slate-900">{p.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{p.subtitle}</p>
                <ul className="mt-3 space-y-1 text-xs text-slate-700">
                  {p.features.slice(0, 2).map((f, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-emerald-600 font-bold">•</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={href}
                target="_blank"
                rel="nofollow sponsored noopener"
                className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-[#0b1622] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#0284c7] transition"
              >
                {p.ctaLabel} on {storeName}
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}

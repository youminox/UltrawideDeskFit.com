"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0b1622] text-[#38bdf8] shadow-sm transition-transform group-hover:scale-105">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M2 7c5.5-2 14.5-2 20 0v9c-5.5-2-14.5-2-20 0V7z" />
              <path d="M9 19h6M12 16v3" strokeLinecap="round" />
            </svg>
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-slate-900">
            Ultrawide<span className="text-[#0284c7]">DeskFit</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-700 lg:flex">
          <Link href="/#desk-calculator" className="hover:text-[#0284c7] transition-colors">
            Desk Fit Calculator
          </Link>
          <Link href="/cluster/desk-size-ultrawides/" className="hover:text-[#0284c7] transition-colors">
            By Desk Size
          </Link>
          <Link href="/cluster/34-inch-ultrawides/" className="hover:text-[#0284c7] transition-colors">
            34&quot; Guides
          </Link>
          <Link href="/cluster/49-57-inch-super-ultrawides/" className="hover:text-[#0284c7] transition-colors">
            49&quot;–57&quot; Super
          </Link>
          <Link href="/cluster/monitor-arms-mounts/" className="hover:text-[#0284c7] transition-colors">
            Monitor Arms
          </Link>
          <Link href="/cluster/speakers-audio-clearance/" className="hover:text-[#0284c7] transition-colors">
            Speaker Clearance
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            data-magnetic
            onClick={() => openChat()}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#0b1622] px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#13263a] transition cursor-pointer"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Ask Fit Advisor
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 lg:hidden cursor-pointer"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="grid grid-cols-1 gap-2 text-sm font-semibold text-slate-800">
            <Link href="/#desk-calculator" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 hover:bg-slate-50">
              Desk Fit Calculator
            </Link>
            {CLUSTERS.map((c) => (
              <Link
                key={c.slug}
                href={`/cluster/${c.slug}/`}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                {c.name}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openChat();
              }}
              className="mt-1 rounded-xl bg-[#0b1622] px-4 py-2.5 text-center font-bold text-white"
            >
              Ask {SITE_DOMAIN} AI Advisor
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

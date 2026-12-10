import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="font-display text-4xl font-extrabold text-slate-900">Page Not Found</h1>
      <p className="mt-3 text-base text-slate-600">
        The desk-fit guide you requested could not be found. Try our interactive Ultrawide Desk Fit Calculator or browse our monitor silos.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-[#0b1622] px-5 py-3 text-sm font-bold text-white hover:bg-[#0284c7] transition"
        >
          Back to Home &amp; Calculator
        </Link>
      </div>
    </div>
  );
}

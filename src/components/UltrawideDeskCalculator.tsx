"use client";

import { useMemo, useState } from "react";
import { AMAZON_TAG_ES, AMAZON_TAG_US, detectUserAmazonRegion } from "@/lib/amazon";

interface MonitorModel {
  id: string;
  label: string;
  sizeClass: string;
  curvature: string;
  outerWidthIn: number;
  standDepthIn: number;
  armDepthIn: number;
  weightNoStandLb: number;
  vesa: string;
  recommendedArm: string;
  queryUS: string;
}

const MONITOR_MODELS: MonitorModel[] = [
  {
    id: "lg-29wq600",
    label: "LG 29\" UltraWide (29WQ600)",
    sizeClass: "29\" 21:9",
    curvature: "Flat",
    outerWidthIn: 27.1,
    standDepthIn: 8.8,
    armDepthIn: 4.2,
    weightNoStandLb: 8.8,
    vesa: "100x100",
    recommendedArm: "Standard Gas Arm (15–20 lb)",
    queryUS: "LG 29 inch ultrawide monitor",
  },
  {
    id: "dell-u3425we",
    label: "Dell UltraSharp 34\" (U3425WE)",
    sizeClass: "34\" 21:9",
    curvature: "1900R",
    outerWidthIn: 31.9,
    standDepthIn: 9.5,
    armDepthIn: 4.5,
    weightNoStandLb: 13.8,
    vesa: "100x100",
    recommendedArm: "Mid-Duty Gas Arm (20+ lb)",
    queryUS: "Dell UltraSharp U3425WE 34 inch monitor",
  },
  {
    id: "aw3423dwf",
    label: "Alienware 34\" QD-OLED (AW3423DWF)",
    sizeClass: "34\" 21:9",
    curvature: "1800R",
    outerWidthIn: 32.1,
    standDepthIn: 12.0,
    armDepthIn: 4.6,
    weightNoStandLb: 13.8,
    vesa: "100x100",
    recommendedArm: "Mid-Duty Gas Arm (20+ lb)",
    queryUS: "Alienware AW3423DWF 34 inch QD-OLED",
  },
  {
    id: "lg-38wn95c",
    label: "LG 38\" Nano IPS (38WN95C / 38WR85QC)",
    sizeClass: "38\" 24:10",
    curvature: "2300R",
    outerWidthIn: 35.2,
    standDepthIn: 11.0,
    armDepthIn: 4.8,
    weightNoStandLb: 15.7,
    vesa: "100x100",
    recommendedArm: "Heavy-Duty Arm (25+ lb)",
    queryUS: "LG 38 inch curved ultrawide monitor",
  },
  {
    id: "dell-u4025qw",
    label: "Dell 40\" 5K2K (U4025QW)",
    sizeClass: "40\" 21:9",
    curvature: "2500R",
    outerWidthIn: 37.3,
    standDepthIn: 10.2,
    armDepthIn: 5.0,
    weightNoStandLb: 18.6,
    vesa: "100x100",
    recommendedArm: "Heavy-Duty Arm (25–30 lb)",
    queryUS: "Dell U4025QW 40 inch 5K2K monitor",
  },
  {
    id: "lg-45gr95qe",
    label: "LG 45\" UltraGear OLED (45GS95QE)",
    sizeClass: "45\" 21:9",
    curvature: "800R",
    outerWidthIn: 39.1,
    standDepthIn: 14.3,
    armDepthIn: 5.4,
    weightNoStandLb: 19.0,
    vesa: "100x100",
    recommendedArm: "Heavy-Duty Arm (30+ lb)",
    queryUS: "LG 45 inch OLED curved ultrawide monitor",
  },
  {
    id: "samsung-g9-49",
    label: "Samsung Odyssey G9 49\" (1000R)",
    sizeClass: "49\" 32:9",
    curvature: "1000R",
    outerWidthIn: 45.1,
    standDepthIn: 16.4,
    armDepthIn: 5.5,
    weightNoStandLb: 28.4,
    vesa: "100x100",
    recommendedArm: "Ergotron HX / Heavy-Duty (35–42 lb)",
    queryUS: "Samsung Odyssey G9 49 inch monitor",
  },
  {
    id: "samsung-oled-g9",
    label: "Samsung Odyssey OLED G9 49\" (1800R)",
    sizeClass: "49\" 32:9",
    curvature: "1800R",
    outerWidthIn: 47.0,
    standDepthIn: 9.3,
    armDepthIn: 5.2,
    weightNoStandLb: 20.3,
    vesa: "100x100",
    recommendedArm: "Heavy-Duty Arm (28–42 lb)",
    queryUS: "Samsung Odyssey OLED G9 49 inch",
  },
  {
    id: "samsung-g9-57",
    label: "Samsung Odyssey Neo G9 57\" (1000R)",
    sizeClass: "57\" 32:9",
    curvature: "1000R",
    outerWidthIn: 52.3,
    standDepthIn: 19.7,
    armDepthIn: 6.2,
    weightNoStandLb: 34.0,
    vesa: "100x100",
    recommendedArm: "Ultra-Heavy Arm (40–44+ lb)",
    queryUS: "Samsung Odyssey Neo G9 57 inch monitor",
  },
];

export default function UltrawideDeskCalculator() {
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const [deskWidthIn, setDeskWidthIn] = useState<number>(60);
  const [deskDepthIn, setDeskDepthIn] = useState<number>(30);
  const [speakerWidthIn, setSpeakerWidthIn] = useState<number>(4.5);
  const [mountType, setMountType] = useState<"stand" | "arm">("stand");
  const [primaryId, setPrimaryId] = useState<string>("dell-u3425we");
  const [compareId, setCompareId] = useState<string>("samsung-g9-49");

  const primary = useMemo(
    () => MONITOR_MODELS.find((m) => m.id === primaryId) || MONITOR_MODELS[1],
    [primaryId]
  );
  const compare = useMemo(
    () => MONITOR_MODELS.find((m) => m.id === compareId) || MONITOR_MODELS[6],
    [compareId]
  );

  const fmt = (inches: number) => {
    if (unit === "cm") return `${(inches * 2.54).toFixed(1)} cm`;
    return `${inches.toFixed(1)}"`;
  };

  const calcStats = (m: MonitorModel) => {
    const usedDepth = mountType === "arm" ? m.armDepthIn : m.standDepthIn;
    const remainingDepth = deskDepthIn - usedDepth;
    const totalSideClearance = deskWidthIn - m.outerWidthIn;
    const perSide = totalSideClearance / 2;
    const speakersFit = perSide >= speakerWidthIn;
    const widthFits = m.outerWidthIn <= deskWidthIn;
    const depthComfortable = remainingDepth >= 16; // room for keyboard + wrists
    return { usedDepth, remainingDepth, totalSideClearance, perSide, speakersFit, widthFits, depthComfortable };
  };

  const pStats = calcStats(primary);
  const cStats = calcStats(compare);

  const region = typeof window !== "undefined" ? detectUserAmazonRegion() : "US";
  const tag = region === "ES" ? AMAZON_TAG_ES : AMAZON_TAG_US;
  const domain = region === "ES" ? "amazon.es" : "amazon.com";
  const amazonLink = `https://${domain}/s?k=${encodeURIComponent(primary.queryUS)}&tag=${tag}`;

  // Diagram percentages
  const monitorWidthPct = Math.min(100, Math.max(20, (primary.outerWidthIn / Math.max(deskWidthIn, 24)) * 100));
  const usedDepthPct = Math.min(85, Math.max(12, (pStats.usedDepth / Math.max(deskDepthIn, 16)) * 100));
  const speakerPct = Math.min(20, (speakerWidthIn / Math.max(deskWidthIn, 24)) * 100);

  return (
    <section
      id="desk-calculator"
      className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-xl shadow-slate-900/5"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-extrabold text-[#0284c7]">
            Interactive Desk Fit &amp; Clearance Comparator
          </span>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            Will Your Ultrawide Monitor &amp; Speakers Fit Your Desk?
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Enter your desk width and depth to compare outer monitor width, stand vs. VESA arm footprint, and leftover speaker clearance.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => setUnit("in")}
            className={`rounded-lg px-3 py-1.5 transition cursor-pointer ${
              unit === "in" ? "bg-[#0b1622] text-white" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Inches (in)
          </button>
          <button
            type="button"
            onClick={() => setUnit("cm")}
            className={`rounded-lg px-3 py-1.5 transition cursor-pointer ${
              unit === "cm" ? "bg-[#0b1622] text-white" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Centimeters (cm)
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label className="block text-xs font-bold text-slate-700">
            Desk Width ({unit === "in" ? "inches" : "cm"})
          </label>
          <input
            type="number"
            min={unit === "in" ? 32 : 80}
            max={unit === "in" ? 96 : 250}
            step={unit === "in" ? 1 : 5}
            value={unit === "in" ? deskWidthIn : Math.round(deskWidthIn * 2.54)}
            onChange={(e) => {
              const v = Number(e.target.value) || 48;
              setDeskWidthIn(unit === "in" ? v : v / 2.54);
            }}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold text-slate-900 focus:border-[#0284c7] focus:outline-none"
          />
          <div className="mt-1.5 flex flex-wrap gap-1">
            {[48, 55, 60, 72].map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setDeskWidthIn(w)}
                className={`rounded-md px-2 py-0.5 text-[11px] font-bold cursor-pointer ${
                  Math.round(deskWidthIn) === w
                    ? "bg-sky-100 text-[#0369a1]"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {w}&quot;
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">
            Desk Depth ({unit === "in" ? "inches" : "cm"})
          </label>
          <input
            type="number"
            min={unit === "in" ? 18 : 45}
            max={unit === "in" ? 42 : 110}
            step={unit === "in" ? 1 : 5}
            value={unit === "in" ? deskDepthIn : Math.round(deskDepthIn * 2.54)}
            onChange={(e) => {
              const v = Number(e.target.value) || 24;
              setDeskDepthIn(unit === "in" ? v : v / 2.54);
            }}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold text-slate-900 focus:border-[#0284c7] focus:outline-none"
          />
          <div className="mt-1.5 flex flex-wrap gap-1">
            {[24, 28, 30, 32].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDeskDepthIn(d)}
                className={`rounded-md px-2 py-0.5 text-[11px] font-bold cursor-pointer ${
                  Math.round(deskDepthIn) === d
                    ? "bg-sky-100 text-[#0369a1]"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {d}&quot;
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">Primary Monitor</label>
          <select
            value={primaryId}
            onChange={(e) => setPrimaryId(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#0284c7] focus:outline-none"
          >
            {MONITOR_MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">Compare Against</label>
          <select
            value={compareId}
            onChange={(e) => setCompareId(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#0284c7] focus:outline-none"
          >
            {MONITOR_MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">Mount &amp; Speaker Width</label>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setMountType("stand")}
              className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition cursor-pointer ${
                mountType === "stand"
                  ? "border-[#0284c7] bg-sky-50 text-[#0369a1]"
                  : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              Stock Stand
            </button>
            <button
              type="button"
              onClick={() => setMountType("arm")}
              className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition cursor-pointer ${
                mountType === "arm"
                  ? "border-[#0284c7] bg-sky-50 text-[#0369a1]"
                  : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              VESA Arm
            </button>
          </div>
          <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-600">
            <span>Speaker width:</span>
            <select
              value={speakerWidthIn}
              onChange={(e) => setSpeakerWidthIn(Number(e.target.value))}
              className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-bold text-slate-800"
            >
              <option value={0}>0&quot; (Soundbar)</option>
              <option value={4.0}>4.0&quot; (Compact)</option>
              <option value={4.5}>4.5&quot; (3&quot; Studio)</option>
              <option value={6.5}>6.5&quot; (5&quot; Studio)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Live Top-Down Desk Footprint Visualizer */}
      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-900 p-5 text-white">
          <div className="flex items-center justify-between text-xs text-slate-300 mb-3">
            <span className="font-bold uppercase tracking-wider text-sky-400">Top-Down Desk Preview</span>
            <span>
              {fmt(deskWidthIn)} × {fmt(deskDepthIn)}
            </span>
          </div>

          <div className="relative mx-auto h-52 w-full rounded-xl border-2 border-slate-600 bg-slate-800/80 p-3 flex flex-col justify-between overflow-hidden">
            {/* Back edge: Speakers + Monitor */}
            <div className="relative flex w-full items-start justify-center">
              {speakerWidthIn > 0 && (
                <div
                  style={{ width: `${speakerPct}%` }}
                  className={`mr-1.5 h-10 rounded border text-[9px] font-bold flex items-center justify-center ${
                    pStats.speakersFit
                      ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-200"
                      : "border-rose-400/60 bg-rose-500/25 text-rose-200"
                  }`}
                >
                  L
                </div>
              )}
              <div
                style={{ width: `${monitorWidthPct}%` }}
                className="flex flex-col items-center"
              >
                <div className="h-5 w-full rounded-b-xl border-2 border-sky-400 bg-sky-500/25 flex items-center justify-center text-[10px] font-extrabold text-sky-200">
                  {primary.sizeClass} ({fmt(primary.outerWidthIn)})
                </div>
                <div
                  style={{ height: `${Math.max(14, usedDepthPct * 0.9)}px` }}
                  className="w-16 rounded-b-lg border border-amber-400/70 bg-amber-400/20 flex items-center justify-center text-[9px] font-bold text-amber-200"
                >
                  {mountType === "arm" ? "Arm" : "Stand"}
                </div>
              </div>
              {speakerWidthIn > 0 && (
                <div
                  style={{ width: `${speakerPct}%` }}
                  className={`ml-1.5 h-10 rounded border text-[9px] font-bold flex items-center justify-center ${
                    pStats.speakersFit
                      ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-200"
                      : "border-rose-400/60 bg-rose-500/25 text-rose-200"
                  }`}
                >
                  R
                </div>
              )}
            </div>

            {/* Front keyboard / mouse zone */}
            <div className="mx-auto w-2/3 rounded-lg border border-dashed border-slate-500 bg-slate-900/50 py-2 text-center text-[11px] font-semibold text-slate-300">
              Free Keyboard &amp; Wrist Depth:{" "}
              <span className={pStats.depthComfortable ? "text-emerald-400 font-extrabold" : "text-amber-300 font-extrabold"}>
                {fmt(pStats.remainingDepth)}
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-300">
              VESA: <strong className="text-white">{primary.vesa}</strong> · Panel Weight:{" "}
              <strong className="text-white">{primary.weightNoStandLb} lb</strong>
            </span>
            <a
              href={amazonLink}
              target="_blank"
              rel="nofollow sponsored noopener"
              className="rounded-lg bg-[#f59e0b] px-3 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-[#d97706] transition"
            >
              Check on {domain} →
            </a>
          </div>
        </div>

        {/* Side-by-Side Comparison Table */}
        <div className="lg:col-span-7 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-bold">Desk Clearance Metric</th>
                <th className="px-4 py-3 font-extrabold text-[#0369a1]">{primary.sizeClass} (Primary)</th>
                <th className="px-4 py-3 font-extrabold text-slate-800">{compare.sizeClass} (Compare)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-700">Outer Curved Width</td>
                <td className="px-4 py-3 font-bold text-slate-900">
                  {fmt(primary.outerWidthIn)} ({primary.curvature})
                </td>
                <td className="px-4 py-3 font-bold text-slate-900">
                  {fmt(compare.outerWidthIn)} ({compare.curvature})
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-700">
                  {mountType === "arm" ? "VESA Arm Footprint Depth" : "Stock Stand Depth"}
                </td>
                <td className="px-4 py-3 font-bold text-slate-900">{fmt(pStats.usedDepth)}</td>
                <td className="px-4 py-3 font-bold text-slate-900">{fmt(cStats.usedDepth)}</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-700">Remaining Keyboard Depth</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                      pStats.depthComfortable ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"
                    }`}
                  >
                    {fmt(pStats.remainingDepth)} {pStats.depthComfortable ? "Comfortable" : "Tight — Use Arm"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                      cStats.depthComfortable ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"
                    }`}
                  >
                    {fmt(cStats.remainingDepth)} {cStats.depthComfortable ? "Comfortable" : "Tight — Use Arm"}
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-700">Left / Right Speaker Space</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                      pStats.speakersFit ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {pStats.perSide >= 0 ? `${fmt(pStats.perSide)} / side` : "Overhangs desk"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                      cStats.speakersFit ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {cStats.perSide >= 0 ? `${fmt(cStats.perSide)} / side` : "Overhangs desk"}
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-700">Required Monitor Arm Rating</td>
                <td className="px-4 py-3 text-xs font-semibold text-slate-800">{primary.recommendedArm}</td>
                <td className="px-4 py-3 text-xs font-semibold text-slate-800">{compare.recommendedArm}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

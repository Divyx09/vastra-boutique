"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  ETHNIC_SIZE_CHARTS,
  recommendEthnicSize,
  toCmLabel,
  type EthnicChartTab,
} from "@/lib/format";

const TABS: EthnicChartTab[] = ["Blouses", "Sarees", "Kurtas", "Lehengas"];

export function SizeGuideModal() {
  const { sizeGuideTab, closeSizeGuide } = useStore();
  const [tab, setTab] = useState<EthnicChartTab>("Blouses");
  const [unit, setUnit] = useState<"IN" | "CM">("IN");
  const [bustIn, setBustIn] = useState(36);
  const [waistIn, setWaistIn] = useState(30);
  const [fit, setFit] = useState<"tailored" | "classic" | "relaxed">("classic");

  useEffect(() => {
    if (sizeGuideTab) setTab(sizeGuideTab);
  }, [sizeGuideTab]);

  useEffect(() => {
    if (!sizeGuideTab) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSizeGuide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sizeGuideTab, closeSizeGuide]);

  if (!sizeGuideTab) return null;

  const rows = ETHNIC_SIZE_CHARTS[tab];
  const recommended = recommendEthnicSize(bustIn, waistIn, fit);
  const fmt = (val: string) => (unit === "IN" || tab === "Sarees" ? (val === "—" || tab === "Sarees" ? val : `${val}"`) : toCmLabel(val));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="animate-fade-in absolute inset-0 bg-black/50 backdrop-blur-[2px]" onClick={closeSizeGuide} />

      <div className="animate-modal-rise relative z-10 w-full max-w-2xl border border-[var(--border)] bg-[var(--bg)] p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--zari)]">
              Atelier Measurements
            </p>
            <h3 className="mt-1 font-display text-3xl font-medium text-[var(--ink)]">
              Indian Ethnic Size Chart
            </h3>
          </div>
          <button type="button" onClick={closeSizeGuide} className="cursor-pointer p-1 hover:opacity-60" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`cursor-pointer border px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase ${
                  tab === t ? "border-[var(--accent)] bg-[var(--accent)] text-white" : "border-[var(--border)] bg-white text-[var(--ink-muted)]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex border border-[var(--border)] bg-white font-mono text-[10px]">
            {(["IN", "CM"] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                className={`cursor-pointer px-3 py-1.5 ${
                  unit === u ? "bg-[var(--ink)] text-white" : "text-[var(--ink-muted)]"
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 overflow-x-auto border border-[var(--border)] bg-white">
          <table className="w-full text-left font-mono text-xs">
            <thead className="border-b border-[var(--border)] bg-[var(--surface)] text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
              <tr>
                <th className="px-4 py-3">{tab === "Sarees" ? "Component" : "Size"}</th>
                <th className="px-4 py-3">{tab === "Sarees" ? "Spec" : "Bust"}</th>
                <th className="px-4 py-3">{tab === "Sarees" ? "Finish" : "Waist"}</th>
                <th className="px-4 py-3">{tab === "Sarees" ? "Option" : "Hip"}</th>
                <th className="px-4 py-3">Length</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const isRec = tab !== "Sarees" && r.size.startsWith(recommended);
                return (
                  <tr key={r.size} className={`border-b border-[var(--border)] last:border-b-0 ${isRec ? "bg-[var(--surface)]/80 font-semibold" : ""}`}>
                    <td className="px-4 py-2.5">
                      {r.size}
                      {isRec && <span className="ml-2 text-[9px] uppercase text-[var(--accent)]">FIT</span>}
                    </td>
                    <td className="px-4 py-2.5 tabular-nums">{fmt(r.bustIn)}</td>
                    <td className="px-4 py-2.5 tabular-nums">{fmt(r.waistIn)}</td>
                    <td className="px-4 py-2.5 tabular-nums">{fmt(r.hipIn)}</td>
                    <td className="px-4 py-2.5 tabular-nums">{fmt(r.lengthIn)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Fit recommender */}
        <div className="mt-6 border border-[var(--border)] bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink)]">
              Blouse &amp; Silhouette Recommender
            </p>
            <p className="font-mono text-xs">
              Suggested:{" "}
              <span className="bg-[var(--accent)] px-2.5 py-0.5 text-white">{recommended}</span>
            </p>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <label>
              <span className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                Bust: {bustIn}&quot;
              </span>
              <input type="range" min={30} max={44} step={0.5} value={bustIn} onChange={(e) => setBustIn(Number(e.target.value))} className="mt-1.5 w-full accent-[#7a1f2b]" />
            </label>
            <label>
              <span className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                Waist: {waistIn}&quot;
              </span>
              <input type="range" min={24} max={40} step={0.5} value={waistIn} onChange={(e) => setWaistIn(Number(e.target.value))} className="mt-1.5 w-full accent-[#7a1f2b]" />
            </label>
            <div>
              <span className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">Ease</span>
              <div className="mt-1.5 grid grid-cols-3 border border-[var(--border)] font-mono text-[9px] uppercase">
                {(["tailored", "classic", "relaxed"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFit(f)}
                    className={`cursor-pointer py-1.5 ${
                      fit === f ? "bg-[var(--ink)] text-white" : "text-[var(--ink-muted)]"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-3 text-[11px] text-[var(--ink-muted)]">
            Every custom blouse includes a generous <strong>2-inch inner margin</strong> on both sides for effortless future alterations.
          </p>
        </div>
      </div>
    </div>
  );
}

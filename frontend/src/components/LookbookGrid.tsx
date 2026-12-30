"use client";

import { Plus } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import type { LookbookPlate } from "@/lib/types";

export function LookbookGrid({ code, plates }: { code: string; plates: LookbookPlate[] }) {
  const { openQuickView } = useStore();
  if (!plates.length) return null;

  return (
    <section id="lookbook" className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:py-28">
      <div className="flex flex-col gap-4 border-b border-[var(--border)] pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--zari)]">
            Editorial Campaign · {code}
          </p>
          <h2 className="mt-2 font-display text-4xl font-medium tracking-[-0.01em] text-[var(--ink)] sm:text-5xl">
            The Trousseau Lookbook
          </h2>
        </div>
        <p className="max-w-sm text-sm text-[var(--ink-muted)]">
          Select any pinned motif to preview fabric provenance, open the size matrix, or attach custom blouse tailoring notes.
        </p>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {plates.map((plate) => (
          <article key={plate.plateNumber} className="group flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
              <img
                src={plate.imageUrl}
                alt={plate.title}
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
              <span className="absolute left-3 top-3 bg-[var(--bg)]/94 px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] uppercase text-[var(--ink)]">
                PLATE {plate.plateNumber}
              </span>

              {plate.hotspots.map((spot) => (
                <button
                  key={`${plate.plateNumber}-${spot.productSlug}`}
                  type="button"
                  onClick={() => void openQuickView(spot.productSlug)}
                  style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                  className="group/pin absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                  aria-label={`Inspect ${spot.label}`}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#fcf9f4] bg-[var(--accent)]/95 text-white shadow-lg transition-transform hover:scale-110">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                  <span className="pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap bg-[var(--ink)] px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] uppercase text-[#fcf9f4] opacity-0 transition-opacity group-hover/pin:opacity-100">
                    {spot.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[var(--border)] pb-4">
              <div>
                <h3 className="font-display text-2xl font-medium text-[var(--ink)]">{plate.title}</h3>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">{plate.caption}</p>
              </div>
              {plate.hotspots[0] && (
                <button
                  type="button"
                  onClick={() => void openQuickView(plate.hotspots[0].productSlug)}
                  className="shrink-0 cursor-pointer font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--accent)] underline underline-offset-4"
                >
                  Shop
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

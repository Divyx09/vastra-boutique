"use client";

import { Ruler, Scissors } from "lucide-react";
import {
  BACK_NECKLINES,
  CUSTOM_BLOUSE_SURCHARGE_INR,
  FALL_PICO_SURCHARGE_INR,
  formatPrice,
  FRONT_NECKLINES,
  SLEEVE_STYLES,
} from "@/lib/format";
import type { CurrencyCode, CustomTailoringSpec } from "@/lib/types";

interface CustomBlouseBuilderProps {
  value: CustomTailoringSpec;
  onChange: (next: CustomTailoringSpec) => void;
  supportsCustomBlouse: boolean;
  supportsFallPico: boolean;
  currency: CurrencyCode;
  onOpenSizeGuide: () => void;
}

export function CustomBlouseBuilder({
  value,
  onChange,
  supportsCustomBlouse,
  supportsFallPico,
  currency,
  onOpenSizeGuide,
}: CustomBlouseBuilderProps) {
  const mode = value.tailoringMode;

  function patch(partial: Partial<CustomTailoringSpec>) {
    onChange({ ...value, ...partial });
  }

  return (
    <div className="border border-[var(--border)] bg-[var(--surface)]/75 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.16em] uppercase text-[var(--ink)]">
          <Scissors className="h-3.5 w-3.5 text-[var(--accent)]" />
          Blouse &amp; Fit Tailoring Notes
        </span>
        <button
          type="button"
          onClick={onOpenSizeGuide}
          className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent)] underline underline-offset-4 hover:opacity-75"
        >
          <Ruler className="h-3 w-3" />
          Size Chart
        </button>
      </div>

      {/* Mode toggle */}
      {supportsCustomBlouse && (
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {(
            [
              { id: "unstitched_blouse", label: "Unstitched Piece", sub: "Included" },
              { id: "standard", label: "Standard Finish", sub: "Ready Size" },
              {
                id: "custom_blouse",
                label: "Custom Blouse",
                sub: `+${formatPrice(CUSTOM_BLOUSE_SURCHARGE_INR, currency)}`,
              },
            ] as const
          ).map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => patch({ tailoringMode: option.id })}
              className={`cursor-pointer border px-2.5 py-2 text-left transition-colors ${
                mode === option.id
                  ? "border-[var(--accent)] bg-white text-[var(--ink)]"
                  : "border-[var(--border)] bg-transparent text-[var(--ink-muted)] hover:border-[var(--zari)]"
              }`}
            >
              <p className="font-mono text-[10px] font-medium uppercase">{option.label}</p>
              <p className="mt-0.5 font-mono text-[9px] text-[var(--zari)]">{option.sub}</p>
            </button>
          ))}
        </div>
      )}

      {/* Custom blouse measurements & styling options */}
      {supportsCustomBlouse && mode === "custom_blouse" && (
        <div className="mt-4 space-y-3 border-t border-[var(--border)] pt-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Front Neckline
              </span>
              <select
                value={value.frontNeckline || "Sweetheart"}
                onChange={(e) => patch({ frontNeckline: e.target.value })}
                className="mt-1 h-9 w-full border border-[var(--border)] bg-white px-2.5 text-xs focus:border-[var(--accent)] focus:outline-none"
              >
                {FRONT_NECKLINES.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Back Neckline
              </span>
              <select
                value={value.backNeckline || "Potli Tie-Back"}
                onChange={(e) => patch({ backNeckline: e.target.value })}
                className="mt-1 h-9 w-full border border-[var(--border)] bg-white px-2.5 text-xs focus:border-[var(--accent)] focus:outline-none"
              >
                {BACK_NECKLINES.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Sleeve Style
              </span>
              <select
                value={value.sleeveStyle || "Elbow Sleeve"}
                onChange={(e) => patch({ sleeveStyle: e.target.value })}
                className="mt-1 h-9 w-full border border-[var(--border)] bg-white px-2.5 text-xs focus:border-[var(--accent)] focus:outline-none"
              >
                {SLEEVE_STYLES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Padding &amp; Lining
              </span>
              <select
                value={value.padding || "Lightly Padded"}
                onChange={(e) => patch({ padding: e.target.value })}
                className="mt-1 h-9 w-full border border-[var(--border)] bg-white px-2.5 text-xs focus:border-[var(--accent)] focus:outline-none"
              >
                <option value="Unpadded">Unpadded (Cotton Lining)</option>
                <option value="Lightly Padded">Lightly Padded (Cupped)</option>
              </select>
            </label>
          </div>

          {/* Exact body measurements in inches */}
          <div>
            <p className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Measurements (Inches · Saved to Order for Masterji)
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { key: "bustInches", label: "Bust", placeholder: "36" },
                  { key: "waistInches", label: "Waist", placeholder: "30" },
                  { key: "blouseLengthInches", label: "Length", placeholder: "14.5" },
                  { key: "shoulderInches", label: "Shoulder", placeholder: "14.5" },
                  { key: "armholeInches", label: "Armhole", placeholder: "16" },
                  { key: "sleeveLengthInches", label: "Sleeve", placeholder: "10" },
                ] as const
              ).map((field) => (
                <label key={field.key} className="block">
                  <span className="font-mono text-[9px] text-[var(--ink-muted)]">{field.label}</span>
                  <input
                    type="number"
                    step="0.5"
                    placeholder={field.placeholder}
                    value={value[field.key] ?? ""}
                    onChange={(e) =>
                      patch({
                        [field.key]: e.target.value === "" ? undefined : Number(e.target.value),
                      })
                    }
                    className="mt-0.5 h-8 w-full border border-[var(--border)] bg-white px-2 font-mono text-xs tabular-nums focus:border-[var(--accent)] focus:outline-none"
                  />
                </label>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Fall & Pico add-on for sarees */}
      {supportsFallPico && (
        <label className="mt-3 flex cursor-pointer items-center justify-between border border-[var(--border)] bg-white px-3 py-2.5 text-xs">
          <span className="flex items-center gap-2.5">
            <input
              type="checkbox"
              checked={Boolean(value.addFallPico)}
              onChange={(e) => patch({ addFallPico: e.target.checked })}
              className="h-3.5 w-3.5 accent-[#7a1f2b]"
            />
            <span>Add Hand-Stitched Cotton Fall &amp; Pico Finishing</span>
          </span>
          <span className="font-mono text-[10px] text-[var(--zari)]">
            +{formatPrice(FALL_PICO_SURCHARGE_INR, currency)}
          </span>
        </label>
      )}

      {/* Freeform custom fit notes */}
      <label className="mt-3 block">
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Custom Fit / Tailor Notes (Optional)
        </span>
        <textarea
          rows={2}
          maxLength={400}
          placeholder="e.g., Keep 2-inch inner margin, matching red silk dori tassels, softer neckline curve..."
          value={value.fitNotes ?? ""}
          onChange={(e) => patch({ fitNotes: e.target.value })}
          className="mt-1 w-full border border-[var(--border)] bg-white p-2.5 text-xs placeholder:text-neutral-400 focus:border-[var(--accent)] focus:outline-none"
        />
      </label>
    </div>
  );
}

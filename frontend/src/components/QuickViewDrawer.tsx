"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { CustomBlouseBuilder } from "@/components/CustomBlouseBuilder";
import { useStore } from "@/context/StoreContext";
import {
  CUSTOM_BLOUSE_SURCHARGE_INR,
  FALL_PICO_SURCHARGE_INR,
  formatPrice,
} from "@/lib/format";
import type { CustomTailoringSpec } from "@/lib/types";

export function QuickViewDrawer() {
  const { quickViewProduct, closeQuickView, currency, addToCart, openSizeGuide } = useStore();
  const [variantIdx, setVariantIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [tailoring, setTailoring] = useState<CustomTailoringSpec>({
    tailoringMode: "unstitched_blouse",
    frontNeckline: "Sweetheart",
    backNeckline: "Potli Tie-Back",
    sleeveStyle: "Elbow Sleeve",
    padding: "Lightly Padded",
    addFallPico: false,
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!quickViewProduct) return;
    setVariantIdx(0);
    const first = quickViewProduct.variants[0]?.sizes.find((s) => s.stock > 0);
    setSelectedSize(first?.size ?? quickViewProduct.variants[0]?.sizes[0]?.size ?? "");
    setTailoring({
      tailoringMode: quickViewProduct.supportsCustomBlouse ? "unstitched_blouse" : "standard",
      frontNeckline: "Sweetheart",
      backNeckline: "Potli Tie-Back",
      sleeveStyle: "Elbow Sleeve",
      padding: "Lightly Padded",
      addFallPico: false,
      fitNotes: "",
    });
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuickView();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [quickViewProduct, closeQuickView]);

  if (!quickViewProduct) return null;

  const variant = quickViewProduct.variants[variantIdx] ?? quickViewProduct.variants[0];
  const sizeObj = variant?.sizes.find((s) => s.size === selectedSize);
  const outOfStock = (sizeObj?.stock ?? 0) === 0;
  const tailoringAddOn =
    (quickViewProduct.supportsCustomBlouse && tailoring.tailoringMode === "custom_blouse"
      ? CUSTOM_BLOUSE_SURCHARGE_INR
      : 0) +
    (quickViewProduct.supportsFallPico && tailoring.addFallPico ? FALL_PICO_SURCHARGE_INR : 0);

  const chartTab =
    quickViewProduct.category === "Lehengas"
      ? "Lehengas"
      : quickViewProduct.category === "Kurta Sets" || quickViewProduct.category === "Anarkalis"
      ? "Kurtas"
      : "Blouses";

  async function handleAdd() {
    if (!quickViewProduct || !variant || !selectedSize) return;
    setSubmitting(true);
    await addToCart({
      productSlug: quickViewProduct.slug,
      color: variant.color,
      size: selectedSize,
      quantity: 1,
      tailoring,
      openDrawer: true,
    });
    setSubmitting(false);
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
      <div className="animate-fade-in absolute inset-0 bg-black/45 backdrop-blur-[2px]" onClick={closeQuickView} />

      <aside className="animate-drawer-right relative flex h-full w-full max-w-xl flex-col bg-[var(--bg)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-white px-6 py-4">
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--zari)]">
            {quickViewProduct.sku} · {quickViewProduct.weaveOrigin}
          </span>
          <button type="button" onClick={closeQuickView} className="cursor-pointer p-1 hover:opacity-60">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="drawer-scroll flex-1 space-y-5 overflow-y-auto px-6 py-6">
          <div className="grid gap-4 sm:grid-cols-12">
            <div className="aspect-[3/4] overflow-hidden border border-[var(--border)] sm:col-span-5">
              {variant && <img src={variant.imageUrl} alt={quickViewProduct.name} className="h-full w-full object-cover object-top" />}
            </div>
            <div className="sm:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                {quickViewProduct.occasion} · {quickViewProduct.category}
              </p>
              <h3 className="mt-1 font-display text-2xl font-medium text-[var(--ink)]">{quickViewProduct.name}</h3>
              <p className="mt-2 font-mono text-lg font-semibold tabular-nums text-[var(--ink)]">
                {formatPrice(quickViewProduct.priceInr, currency)}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[var(--ink-muted)]">{quickViewProduct.description}</p>
              <p className="mt-3 font-mono text-[10px] text-[var(--ink-muted)]">{quickViewProduct.dispatchTime}</p>
            </div>
          </div>

          {/* Colorways */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              Weave Shade: <span className="text-[var(--ink)]">{variant?.color}</span>
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {quickViewProduct.variants.map((v, idx) => (
                <button
                  key={v.color}
                  type="button"
                  onClick={() => {
                    setVariantIdx(idx);
                    const avail = v.sizes.find((s) => s.stock > 0);
                    setSelectedSize(avail?.size ?? v.sizes[0]?.size ?? "");
                  }}
                  className={`flex cursor-pointer items-center gap-2 border px-3 py-1.5 font-mono text-[10px] uppercase ${
                    idx === variantIdx ? "border-[var(--ink)] bg-white" : "border-[var(--border)] text-[var(--ink-muted)]"
                  }`}
                >
                  <span className="h-3 w-3 border border-black/15" style={{ backgroundColor: v.hex }} />
                  {v.color}
                </button>
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              Size {sizeObj && <span className="text-[var(--accent)]">· {sizeObj.stock === 0 ? "Sold Out" : `${sizeObj.stock} available`}</span>}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {variant?.sizes.map((s) => (
                <button
                  key={s.size}
                  type="button"
                  onClick={() => setSelectedSize(s.size)}
                  className={`cursor-pointer border px-4 py-2 font-mono text-xs ${
                    selectedSize === s.size
                      ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                      : s.stock === 0
                      ? "border-[var(--border)] text-neutral-300 line-through"
                      : "border-[var(--border)] bg-white text-[var(--ink)]"
                  }`}
                >
                  {s.size}
                </button>
              ))}
            </div>
          </div>

          {/* Signature Feature: Custom Blouse & Fit Notes */}
          <CustomBlouseBuilder
            value={tailoring}
            onChange={setTailoring}
            supportsCustomBlouse={quickViewProduct.supportsCustomBlouse}
            supportsFallPico={quickViewProduct.supportsFallPico}
            currency={currency}
            onOpenSizeGuide={() => openSizeGuide(chartTab)}
          />
        </div>

        <div className="border-t border-[var(--border)] bg-white p-6">
          <button
            type="button"
            disabled={outOfStock || submitting}
            onClick={() => void handleAdd()}
            className="w-full cursor-pointer bg-[var(--accent)] py-4 font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-[#611722] disabled:bg-neutral-300"
          >
            {submitting
              ? "Saving Tailoring Notes..."
              : outOfStock
              ? "Sold Out"
              : `Add to Trousseau — ${formatPrice(quickViewProduct.priceInr + tailoringAddOn, currency)}`}
          </button>
          <Link
            href={`/products/${quickViewProduct.slug}`}
            onClick={closeQuickView}
            className="mt-3 block text-center font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)] underline underline-offset-4"
          >
            Open Full Garment Sheet
          </Link>
        </div>
      </aside>
    </div>
  );
}

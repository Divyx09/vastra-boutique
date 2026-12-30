"use client";

import Link from "next/link";
import { useState } from "react";
import { Scissors } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/format";
import type { ProductRecord } from "@/lib/types";

export function ProductCard({ product }: { product: ProductRecord }) {
  const { currency, openQuickView } = useStore();
  const [variantIdx, setVariantIdx] = useState(0);
  const [hovered, setHovered] = useState(false);

  const variant = product.variants[variantIdx] ?? product.variants[0];
  const img = hovered && variant?.hoverImageUrl ? variant.hoverImageUrl : variant?.imageUrl;

  return (
    <article
      className="group flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          {img && (
            <img
              src={img}
              alt={`${product.name} in ${variant?.color ?? ""}`}
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              loading="lazy"
            />
          )}
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          <span className="bg-[var(--bg)]/92 px-2 py-1 font-mono text-[9px] tracking-[0.14em] uppercase text-[var(--ink)]">
            {product.occasion}
          </span>
          {product.supportsCustomBlouse && (
            <span className="inline-flex items-center gap-1 bg-[var(--accent)] px-2 py-1 font-mono text-[8px] tracking-[0.14em] uppercase text-white">
              <Scissors className="h-2.5 w-2.5" />
              Custom Fit
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => void openQuickView(product)}
          className="absolute inset-x-3 bottom-3 cursor-pointer border border-[var(--border)] bg-[var(--bg)]/95 py-2.5 font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink)] opacity-95 transition-colors hover:bg-[var(--ink)] hover:text-[#fcf9f4] md:opacity-0 md:group-hover:opacity-100"
        >
          Quick View &amp; Fit Notes
        </button>
      </div>

      <div className="mt-3.5 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/products/${product.slug}`} className="font-display text-xl font-medium leading-snug text-[var(--ink)] hover:text-[var(--accent)]">
            {product.name}
          </Link>
          <div className="shrink-0 text-right font-mono text-xs tabular-nums">
            <span className="font-medium text-[var(--ink)]">{formatPrice(product.priceInr, currency)}</span>
            {product.compareAtPriceInr && product.compareAtPriceInr > product.priceInr && (
              <span className="block text-[10px] text-neutral-400 line-through">
                {formatPrice(product.compareAtPriceInr, currency)}
              </span>
            )}
          </div>
        </div>

        <p className="mt-1 text-xs text-[var(--ink-muted)]">{product.fabric}</p>

        <div className="mt-auto flex items-center justify-between pt-2.5">
          <div className="flex items-center gap-1.5">
            {product.variants.map((v, idx) => (
              <button
                key={v.color}
                type="button"
                onClick={() => setVariantIdx(idx)}
                title={v.color}
                className={`h-4 w-4 cursor-pointer border p-[2px] ${
                  idx === variantIdx ? "border-[var(--ink)]" : "border-transparent"
                }`}
              >
                <span className="block h-full w-full border border-black/15" style={{ backgroundColor: v.hex }} />
              </button>
            ))}
            <span className="ml-1 font-mono text-[9px] text-[var(--ink-muted)]">{variant?.color}</span>
          </div>
          <span className="font-mono text-[9px] uppercase text-[var(--zari)]">{product.weaveOrigin.split(",")[0]}</span>
        </div>
      </div>
    </article>
  );
}

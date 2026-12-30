"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { CustomBlouseBuilder } from "@/components/CustomBlouseBuilder";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";
import { apiRequest } from "@/lib/api";
import {
  CUSTOM_BLOUSE_SURCHARGE_INR,
  FALL_PICO_SURCHARGE_INR,
  formatPrice,
} from "@/lib/format";
import type { CustomTailoringSpec, ProductRecord } from "@/lib/types";

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const { currency, addToCart, openSizeGuide } = useStore();

  const [product, setProduct] = useState<ProductRecord | null>(null);
  const [related, setRelated] = useState<ProductRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [variantIdx, setVariantIdx] = useState(0);
  const [activeImg, setActiveImg] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [tailoring, setTailoring] = useState<CustomTailoringSpec>({
    tailoringMode: "unstitched_blouse",
    frontNeckline: "Sweetheart",
    backNeckline: "Potli Tie-Back",
    sleeveStyle: "Elbow Sleeve",
    padding: "Lightly Padded",
    addFallPico: false,
  });

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    void apiRequest<{ product: ProductRecord; related: ProductRecord[] }>(`/api/products/${slug}`)
      .then((res) => {
        setProduct(res.product);
        setRelated(res.related);
        const v0 = res.product.variants[0];
        setVariantIdx(0);
        setActiveImg(v0?.imageUrl ?? "");
        setSelectedSize(v0?.sizes.find((s) => s.stock > 0)?.size ?? v0?.sizes[0]?.size ?? "");
        setTailoring((prev) => ({
          ...prev,
          tailoringMode: res.product.supportsCustomBlouse ? "unstitched_blouse" : "standard",
        }));
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Garment not found."))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="mx-auto max-w-[1440px] px-4 py-16 font-mono text-xs uppercase">Loading weave...</div>;
  if (error || !product) {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <p className="font-mono text-xs uppercase text-[var(--accent)]">{error || "Not found"}</p>
        <Link href="/#catalog" className="mt-6 inline-block border border-[var(--ink)] px-5 py-2.5 font-mono text-[10px] uppercase">
          Back to Collections
        </Link>
      </div>
    );
  }

  const variant = product.variants[variantIdx] ?? product.variants[0];
  const sizeObj = variant?.sizes.find((s) => s.size === selectedSize);
  const outOfStock = (sizeObj?.stock ?? 0) === 0;
  const tailoringAddOn =
    (product.supportsCustomBlouse && tailoring.tailoringMode === "custom_blouse"
      ? CUSTOM_BLOUSE_SURCHARGE_INR
      : 0) +
    (product.supportsFallPico && tailoring.addFallPico ? FALL_PICO_SURCHARGE_INR : 0);

  const chartTab =
    product.category === "Lehengas"
      ? "Lehengas"
      : product.category === "Kurta Sets" || product.category === "Anarkalis"
      ? "Kurtas"
      : "Blouses";

  const gallery = Array.from(
    new Set([variant?.imageUrl, variant?.hoverImageUrl, ...product.variants.map((v) => v.imageUrl)].filter(Boolean))
  ) as string[];

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-12 pt-24 sm:px-8 lg:pb-16 lg:pt-28">
      <Link href="/#catalog" className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink-muted)] hover:text-[var(--ink)]">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Collections
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="aspect-[3/4] overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
            <img src={activeImg || variant?.imageUrl} alt={product.name} className="h-full w-full object-cover object-top" />
          </div>
          {gallery.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {gallery.map((u) => (
                <button key={u} type="button" onClick={() => setActiveImg(u)} className={`aspect-square cursor-pointer overflow-hidden border ${activeImg === u ? "border-[var(--accent)]" : "border-[var(--border)] opacity-75"}`}>
                  <img src={u} alt="" className="h-full w-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6 lg:col-span-6">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--zari)]">
              {product.sku} · {product.weaveOrigin}
            </p>
            <h1 className="mt-2 font-display text-4xl font-medium text-[var(--ink)] sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-1.5 text-sm text-[var(--ink-muted)]">{product.subtitle}</p>
            <p className="mt-4 font-mono text-2xl font-semibold tabular-nums">
              {formatPrice(product.priceInr, currency)}
              <span className="ml-2 text-[10px] font-normal uppercase text-[var(--ink-muted)]">incl. GST</span>
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{product.description}</p>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              Weave Shade: <span className="text-[var(--ink)]">{variant?.color}</span>
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.variants.map((v, idx) => (
                <button
                  key={v.color}
                  type="button"
                  onClick={() => {
                    setVariantIdx(idx);
                    setActiveImg(v.imageUrl);
                    setSelectedSize(v.sizes.find((s) => s.stock > 0)?.size ?? v.sizes[0]?.size ?? "");
                  }}
                  className={`flex cursor-pointer items-center gap-2 border px-3.5 py-2 font-mono text-[10px] uppercase ${
                    idx === variantIdx ? "border-[var(--ink)] bg-white" : "border-[var(--border)] text-[var(--ink-muted)]"
                  }`}
                >
                  <span className="h-3.5 w-3.5 border border-black/15" style={{ backgroundColor: v.hex }} />
                  {v.color}
                </button>
              ))}
            </div>
          </div>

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
                  className={`cursor-pointer border px-4 py-2.5 font-mono text-xs ${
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

          <CustomBlouseBuilder
            value={tailoring}
            onChange={setTailoring}
            supportsCustomBlouse={product.supportsCustomBlouse}
            supportsFallPico={product.supportsFallPico}
            currency={currency}
            onOpenSizeGuide={() => openSizeGuide(chartTab)}
          />

          <button
            type="button"
            disabled={outOfStock || submitting}
            onClick={async () => {
              if (!variant || !selectedSize) return;
              setSubmitting(true);
              await addToCart({ productSlug: product.slug, color: variant.color, size: selectedSize, quantity: 1, tailoring, openDrawer: true });
              setSubmitting(false);
            }}
            className="w-full cursor-pointer bg-[var(--accent)] py-4 font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-white hover:bg-[#611722] disabled:bg-neutral-300"
          >
            {submitting
              ? "Adding to Trousseau..."
              : outOfStock
              ? "Sold Out"
              : `Add to Trousseau — ${formatPrice(product.priceInr + tailoringAddOn, currency)}`}
          </button>

          <div className="border-t border-[var(--border)] pt-5 text-xs text-[var(--ink-muted)]">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink)]">Craft Provenance</p>
            <ul className="mt-2 space-y-1.5">
              {product.craftDetails.map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--zari)]" /> {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24 border-t border-[var(--border)] pt-14">
          <h2 className="mb-8 font-display text-3xl font-medium">You May Also Love</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => <ProductCard key={r.id} product={r} />)}
          </div>
        </section>
      )}
    </div>
  );
}

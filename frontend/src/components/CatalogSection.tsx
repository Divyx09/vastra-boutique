"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw, Search, X } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";
import { apiRequest } from "@/lib/api";
import type { ProductRecord } from "@/lib/types";

const CATEGORIES = ["All", "Sarees", "Lehengas", "Kurta Sets", "Anarkalis", "Dupattas"] as const;
const OCCASIONS = ["All", "Bridal", "Festive", "Handloom", "Daywear"] as const;

export function CatalogSection({ initialProducts }: { initialProducts: ProductRecord[] }) {
  const { catalogRefreshTick } = useStore();
  const [products, setProducts] = useState(initialProducts);
  const [category, setCategory] = useState<string>("All");
  const [occasion, setOccasion] = useState<string>("All");
  const [sort, setSort] = useState<"featured" | "price_asc" | "price_desc" | "newest">("featured");
  const [q, setQ] = useState("");
  const [debouncedQ, setDebouncedQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const t = window.setTimeout(() => setDebouncedQ(q.trim()), 260);
    return () => window.clearTimeout(t);
  }, [q]);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (category !== "All") params.set("category", category);
      if (occasion !== "All") params.set("occasion", occasion);
      if (sort !== "featured") params.set("sort", sort);
      if (debouncedQ) params.set("q", debouncedQ);
      const data = await apiRequest<{ products: ProductRecord[] }>(
        `/api/products${params.toString() ? `?${params.toString()}` : ""}`
      );
      setProducts(data.products);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load weaves.");
    } finally {
      setLoading(false);
    }
  }, [category, occasion, sort, debouncedQ]);

  useEffect(() => {
    if (
      category === "All" &&
      occasion === "All" &&
      sort === "featured" &&
      !debouncedQ &&
      catalogRefreshTick === 0 &&
      initialProducts.length > 0
    ) {
      return;
    }
    void fetchProducts();
  }, [category, occasion, sort, debouncedQ, catalogRefreshTick, fetchProducts, initialProducts.length]);

  return (
    <section id="catalog" className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:py-24">
      <div className="flex flex-col gap-4 border-b border-[var(--border)] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--zari)]">
            Curated Looms · MongoDB Live Stock
          </p>
          <h2 className="mt-2 font-display text-4xl font-medium text-[var(--ink)] sm:text-5xl">
            Heritage Collections
          </h2>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search Banarasi, Kanjeevaram, SKU..."
              className="h-10 w-full border border-[var(--border)] bg-white pl-9 pr-8 text-xs focus:border-[var(--accent)] focus:outline-none sm:w-64"
            />
            {q && (
              <button
                type="button"
                onClick={() => setQ("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
                aria-label="Clear"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="h-10 cursor-pointer border border-[var(--border)] bg-white px-3 font-mono text-[10px] uppercase focus:border-[var(--accent)] focus:outline-none"
          >
            <option value="featured">Sort: Curated</option>
            <option value="price_asc">Price: Low → High</option>
            <option value="price_desc">Price: High → Low</option>
            <option value="newest">Newest Looms</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`cursor-pointer border px-3.5 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors ${
                category === c
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                  : "border-[var(--border)] bg-white text-[var(--ink-muted)] hover:border-[var(--ink)]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] tracking-[0.14em] uppercase">
          {OCCASIONS.map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => setOccasion(o)}
              className={`cursor-pointer pb-1 ${
                occasion === o ? "border-b border-[var(--accent)] text-[var(--accent)]" : "text-[var(--ink-muted)]"
              }`}
            >
              {o}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="my-8 flex items-center justify-between border border-[var(--accent)]/40 bg-white p-5">
          <p className="text-xs text-[var(--accent)]">{error}</p>
          <button
            type="button"
            onClick={() => void fetchProducts()}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--ink)] px-3 py-1.5 font-mono text-[10px] uppercase"
          >
            <RefreshCw className="h-3 w-3" /> Retry
          </button>
        </div>
      )}

      <div className={`grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${loading ? "opacity-55" : ""}`}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Award, RefreshCw, Ruler, Scissors } from "lucide-react";
import { AppointmentSection } from "@/components/AppointmentSection";
import { CatalogSection } from "@/components/CatalogSection";
import { LookbookGrid } from "@/components/LookbookGrid";
import { useStore } from "@/context/StoreContext";
import { apiRequest } from "@/lib/api";
import type { CollectionRecord, ProductRecord } from "@/lib/types";

export default function HomePage() {
  const { openSizeGuide, catalogRefreshTick } = useStore();
  const [collection, setCollection] = useState<CollectionRecord | null>(null);
  const [products, setProducts] = useState<ProductRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const [colRes, prodRes] = await Promise.all([
        apiRequest<{ featured: CollectionRecord }>("/api/collections"),
        apiRequest<{ products: ProductRecord[] }>("/api/products"),
      ]);
      setCollection(colRes.featured);
      setProducts(prodRes.products);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the Spring Boot API at http://localhost:8080."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load, catalogRefreshTick]);

  if (loading) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8">
        <div className="h-[70vh] min-h-[460px] animate-pulse border border-[var(--border)] bg-[var(--surface)]" />
      </div>
    );
  }

  if (error || !collection) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 text-center">
        <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--accent)]">
          Spring Boot Backend Offline
        </p>
        <h1 className="mt-3 font-display text-4xl font-medium text-[var(--ink)]">
          Waiting for live MongoDB catalog
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
          {error || "Start the Java Spring Boot backend (`mvn spring-boot:run` or Docker) on port 8080 to serve live Vastra Boutique weaves."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              void load();
            }}
            className="inline-flex cursor-pointer items-center gap-2 bg-[var(--accent)] px-6 py-3 font-mono text-[11px] uppercase text-white"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry Connection
          </button>
          <button
            type="button"
            onClick={() => openSizeGuide("Blouses")}
            className="inline-flex cursor-pointer items-center gap-2 border border-[var(--ink)] px-6 py-3 font-mono text-[11px] uppercase"
          >
            <Ruler className="h-3.5 w-3.5" />
            Preview Size Chart
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero Editorial Campaign */}
      <section className="border-b border-[var(--border)] bg-[#f4efe6]">
        <div className="mx-auto grid max-w-[1440px] lg:min-h-[82vh] lg:grid-cols-12">
          <div className="flex flex-col justify-between px-4 py-12 sm:px-8 lg:col-span-6 lg:py-16">
            <div>
              <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[var(--zari)]">
                {collection.code} · Autumn / Festive &apos;26
              </p>

              <h1 className="mt-6 font-display text-5xl font-medium leading-[0.98] tracking-[-0.02em] text-[var(--ink)] sm:text-7xl">
                {collection.name}
              </h1>

              <p className="mt-6 max-w-md text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                {collection.tagline}
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="#catalog"
                  className="inline-flex items-center gap-2 bg-[var(--accent)] px-7 py-3.5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#611722]"
                >
                  <span>Explore Weaves</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => openSizeGuide("Blouses")}
                  className="inline-flex cursor-pointer items-center gap-2 border border-[var(--ink)] bg-transparent px-6 py-3.5 font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--ink)] transition-colors hover:bg-white"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  <span>Size Chart</span>
                </button>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--ink)]/12 pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              <span>Varanasi · Kanchipuram · Chanderi · Jaipur</span>
              <Link href="#lookbook" className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline">
                View Lookbook <ArrowDownRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="relative min-h-[440px] border-t border-[var(--border)] bg-[#2b1012] lg:col-span-6 lg:min-h-full lg:border-l lg:border-t-0">
            <img
              src={collection.heroImage}
              alt={collection.name}
              className="h-full w-full object-cover object-top"
            />
            <div className="pointer-events-none absolute bottom-5 left-5 bg-[var(--bg)]/92 px-3.5 py-2 font-mono text-[9px] tracking-[0.18em] uppercase text-[var(--ink)] backdrop-blur-sm">
              Silk Mark Certified · Bespoke Blouse Tailoring
            </div>
          </div>
        </div>
      </section>

      {/* Craft & Tailoring Pillar Strip */}
      <section className="border-b border-[var(--border)] bg-white">
        <div className="mx-auto grid max-w-[1440px] divide-y divide-[var(--border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex items-start gap-4 px-4 py-8 sm:px-8">
            <Scissors className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" strokeWidth={1.5} />
            <div>
              <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--ink)]">
                Custom Blouse Tailoring
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                Attach exact neckline, sleeve, padding, and inch measurements straight to your order.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 px-4 py-8 sm:px-8">
            <Ruler className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" strokeWidth={1.5} />
            <div>
              <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--ink)]">
                2-Inch Alteration Margins
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                Every stitched choli and kurta leaves generous side-seam allowance for heirloom wear.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 px-4 py-8 sm:px-8">
            <Award className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" strokeWidth={1.5} />
            <div>
              <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--ink)]">
                Direct-From-Loom Purity
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                Authentic mulberry silk and handloom zari sourced from master weaver families.
              </p>
            </div>
          </div>
        </div>
      </section>

      <LookbookGrid code={collection.code} plates={collection.lookbook} />

      <CatalogSection initialProducts={products} />

      <AppointmentSection />
    </>
  );
}

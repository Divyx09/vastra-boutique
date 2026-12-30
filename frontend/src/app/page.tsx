"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw, Server } from "lucide-react";
import { AppointmentSection } from "@/components/AppointmentSection";
import { CatalogSection } from "@/components/CatalogSection";
import { HeritageMarquee } from "@/components/HeritageMarquee";
import { HeroParallax } from "@/components/HeroParallax";
import { InteractiveBlouseStudio } from "@/components/InteractiveBlouseStudio";
import { JharokhaLookbook } from "@/components/JharokhaLookbook";
import { StickyCraftStory } from "@/components/StickyCraftStory";
import { useStore } from "@/context/StoreContext";
import { apiRequest } from "@/lib/api";
import type { ProductRecord } from "@/lib/types";

export default function HomePage() {
  const { catalogRefreshTick } = useStore();
  const [products, setProducts] = useState<ProductRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadCatalog = useCallback(async () => {
    setError(null);
    setLoading(true);
    try {
      const prodRes = await apiRequest<{ products: ProductRecord[] }>("/api/products");
      setProducts(prodRes.products);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Spring Boot API is offline at http://localhost:8080."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCatalog();
  }, [loadCatalog, catalogRefreshTick]);

  return (
    <>
      {/* 1. Full-Bleed Nocturnal Royal Mughal Arch Parallax Hero */}
      <HeroParallax />

      {/* 2. Kinetic Weaver Heritage Ribbon */}
      <HeritageMarquee />

      {/* 3. Sticky-Image Scroll Narrative: From Pit Loom to Trousseau */}
      <StickyCraftStory />

      {/* 4. Signature Interactive GUI: Live SVG Custom Blouse Silhouette Configurator */}
      <InteractiveBlouseStudio />

      {/* 5. Staggered Differential-Parallax Jharokha Lookbook + 2.4x Weave Magnifier Loupe */}
      <JharokhaLookbook />

      {/* 6. Live MongoDB Catalog (strictly live data from Java Spring Boot API) */}
      {loading ? (
        <section id="catalog" className="mx-auto max-w-[1360px] px-4 py-20 sm:px-8">
          <div className="h-48 animate-pulse border border-[var(--border)] bg-[var(--surface)]" />
        </section>
      ) : error ? (
        <section id="catalog" className="mx-auto max-w-[1360px] px-4 py-20 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 border border-[#c69f59]/45 bg-white p-8 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <Server className="mt-1 h-5 w-5 shrink-0 text-[#7a1f2b]" />
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#7a1f2b]">
                  Live Catalog Waiting for Spring Boot
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium text-[#1f1411]">
                  Start the Java Spring Boot API on port 8080 to load live MongoDB weaves
                </h3>
                <p className="mt-1.5 text-xs text-[#69594d]">
                  No fake product arrays are substituted here. Run <code className="bg-[#f2eadc] px-1.5 py-0.5 font-mono">mvn spring-boot:run</code> (or <code className="bg-[#f2eadc] px-1.5 py-0.5 font-mono">docker build</code>) inside <code className="bg-[#f2eadc] px-1.5 py-0.5 font-mono">backend/</code>, then click retry.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => void loadCatalog()}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#7a1f2b] px-5 py-2.5 font-mono text-[10px] tracking-[0.14em] uppercase text-white hover:bg-[#5e151f]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Retry Live API
            </button>
          </div>
        </section>
      ) : (
        <CatalogSection initialProducts={products} />
      )}

      {/* 7. Private Bridal Styling Consultation */}
      <AppointmentSection />
    </>
  );
}

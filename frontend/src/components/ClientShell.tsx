"use client";

import { MotionConfig } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuickViewDrawer } from "@/components/QuickViewDrawer";
import { CartDrawer } from "@/components/CartDrawer";
import { SizeGuideModal } from "@/components/SizeGuideModal";
import { ZariScrollThread } from "@/components/ZariScrollThread";
import { StoreProvider, useStore } from "@/context/StoreContext";

function Toasts() {
  const { toasts } = useStore();
  if (!toasts.length) return null;
  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[60] flex -translate-x-1/2 flex-col items-center gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`animate-modal-rise rounded-full border px-5 py-2.5 font-mono text-[10px] tracking-[0.12em] uppercase shadow-lg ${
            t.tone === "error"
              ? "border-[var(--accent)] bg-[var(--accent)] text-white"
              : "border-[#c69f59]/60 bg-[#1b0d10] text-[#faf5ec]"
          }`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}

export function ClientShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <ZariScrollThread />
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <QuickViewDrawer />
        <CartDrawer />
        <SizeGuideModal />
        <Toasts />
      </StoreProvider>
    </MotionConfig>
  );
}

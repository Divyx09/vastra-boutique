"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/context/StoreContext";

export function Header() {
  const pathname = usePathname();
  const { cart, openCart, currency, setCurrency, openSizeGuide } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";
  const overDark = isHome && !scrolled;
  const count = cart?.itemCount ?? 0;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-3 sm:px-6">
      <div className="pointer-events-auto relative w-full max-w-[1160px]">
        <motion.div
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`flex h-14 items-center justify-between rounded-full border px-4 backdrop-blur-xl transition-all duration-300 sm:px-6 ${
            overDark
              ? "border-[#c69f59]/30 bg-[#1b0d10]/70 text-[#faf5ec] shadow-[0_12px_40px_rgba(0,0,0,0.3)]"
              : "border-[#dfd2be] bg-[#faf5ec]/90 text-[#1f1411] shadow-[0_10px_32px_rgba(31,20,17,0.08)]"
          }`}
        >
          {/* Brand monogram */}
          <Link href="/" className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-semibold tracking-[0.14em] uppercase">
              VASTRA
            </span>
            <span className="hidden font-mono text-[8px] tracking-[0.28em] uppercase text-[#c69f59] sm:inline">
              Atelier
            </span>
          </Link>

          {/* Center nav links */}
          <nav className="hidden items-center gap-6 md:flex">
            {[
              { href: "/#atelier-studio", label: "Blouse Studio" },
              { href: "/#craft-story", label: "Looms" },
              { href: "/#lookbook", label: "Lookbook" },
              { href: "/#catalog", label: "Shop" },
              { href: "/orders", label: "Track" },
              { href: "/admin", label: "Ops" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[10px] font-medium tracking-[0.16em] uppercase transition-opacity hover:opacity-100 ${
                  overDark ? "text-[#faf5ec]/80" : "text-[#1f1411]/75"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => openSizeGuide("Blouses")}
              className={`cursor-pointer text-[10px] font-medium tracking-[0.16em] uppercase transition-opacity hover:opacity-100 ${
                overDark ? "text-[#e5c989]" : "text-[#7a1f2b]"
              }`}
            >
              Size Chart
            </button>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setCurrency(currency === "INR" ? "USD" : "INR")}
              className={`cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[9px] tracking-[0.1em] uppercase transition-colors ${
                overDark
                  ? "border-[#c69f59]/35 text-[#faf5ec] hover:bg-[#c69f59]/20"
                  : "border-[#dfd2be] text-[#1f1411] hover:bg-[#f2eadc]"
              }`}
              title="Toggle INR / USD"
            >
              {currency === "INR" ? "₹ INR" : "$ USD"}
            </button>

            <button
              type="button"
              onClick={openCart}
              className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.12em] uppercase transition-all ${
                overDark
                  ? "bg-[#c69f59] text-[#1b0d10] hover:bg-[#dcba7a]"
                  : "bg-[#7a1f2b] text-[#faf5ec] hover:bg-[#5e151f]"
              }`}
            >
              <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span className="hidden sm:inline">Bag</span>
              <span className="tabular-nums">({count})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              className="cursor-pointer p-1 md:hidden"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </motion.div>

        {/* Mobile menu dropdown pill */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              className="mt-2 rounded-3xl border border-[#dfd2be] bg-[#faf5ec]/96 p-5 text-[#1f1411] shadow-xl backdrop-blur-xl md:hidden"
            >
              <nav className="flex flex-col gap-3 text-xs font-medium tracking-[0.14em] uppercase">
                <Link href="/#atelier-studio" onClick={() => setMobileOpen(false)}>Custom Blouse Studio</Link>
                <Link href="/#craft-story" onClick={() => setMobileOpen(false)}>Heritage Looms</Link>
                <Link href="/#lookbook" onClick={() => setMobileOpen(false)}>Jharokha Lookbook</Link>
                <Link href="/#catalog" onClick={() => setMobileOpen(false)}>Shop Collections</Link>
                <button
                  type="button"
                  onClick={() => { setMobileOpen(false); openSizeGuide("Blouses"); }}
                  className="text-left text-[#7a1f2b] uppercase"
                >
                  Ethnic Size Chart
                </button>
                <Link href="/orders" onClick={() => setMobileOpen(false)}>Track Order</Link>
                <Link href="/admin" onClick={() => setMobileOpen(false)}>Atelier Ops</Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

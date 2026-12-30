"use client";

import Link from "next/link";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/context/StoreContext";

export function Header() {
  const { cart, openCart, currency, setCurrency, openSizeGuide } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const count = cart?.itemCount ?? 0;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border)] bg-[var(--bg)]/94 backdrop-blur-md">
      {/* Slim announcement strip */}
      <div className="bg-[var(--accent)] text-[#fcf9f4]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase sm:px-8">
          <span>COMPLIMENTARY INSURED SHIPPING ABOVE {currency === "INR" ? "₹9,999" : "$119"}</span>
          <span className="hidden sm:inline">CUSTOM BLOUSE &amp; FIT TAILORING · CODE: FESTIVE10</span>
        </div>
      </div>

      {/* Main header */}
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="group flex flex-col">
            <span className="font-display text-2xl font-semibold tracking-[0.16em] uppercase text-[var(--ink)] transition-opacity group-hover:opacity-75">
              VASTRA
            </span>
            <span className="-mt-1 font-mono text-[8px] tracking-[0.28em] uppercase text-[var(--zari)]">
              Atelier · Boutique
            </span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link
              href="/#lookbook"
              className="text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              Lookbook
            </Link>
            <Link
              href="/#catalog"
              className="text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              Collections
            </Link>
            <button
              type="button"
              onClick={() => openSizeGuide("Blouses")}
              className="cursor-pointer text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              Size Chart
            </button>
            <Link
              href="/#appointment"
              className="text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              Styling
            </Link>
            <Link
              href="/orders"
              className="text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              Track Order
            </Link>
            <Link
              href="/admin"
              className="text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              Atelier Ops
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex items-center border border-[var(--border)] bg-white p-0.5 font-mono text-[10px]">
            <button
              type="button"
              onClick={() => setCurrency("INR")}
              className={`cursor-pointer px-2 py-1 ${
                currency === "INR" ? "bg-[var(--ink)] text-[#fcf9f4]" : "text-[var(--ink-muted)]"
              }`}
            >
              INR ₹
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              className={`cursor-pointer px-2 py-1 ${
                currency === "USD" ? "bg-[var(--ink)] text-[#fcf9f4]" : "text-[var(--ink-muted)]"
              }`}
            >
              USD $
            </button>
          </div>

          <button
            type="button"
            onClick={openCart}
            className="flex cursor-pointer items-center gap-2 border border-[var(--ink)] bg-[var(--ink)] px-3.5 py-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#fcf9f4] transition-colors hover:bg-[var(--accent)] hover:border-[var(--accent)]"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span className="hidden sm:inline">Trousseau</span>
            <span className="tabular-nums">({count})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="cursor-pointer p-1 text-[var(--ink)] md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--border)] bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-xs tracking-[0.14em] uppercase">
            <Link href="/#lookbook" onClick={() => setMobileOpen(false)} className="py-1.5">
              Lookbook
            </Link>
            <Link href="/#catalog" onClick={() => setMobileOpen(false)} className="py-1.5">
              Collections
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openSizeGuide("Blouses");
              }}
              className="py-1.5 text-left uppercase"
            >
              Size Chart &amp; Fit Guide
            </button>
            <Link href="/#appointment" onClick={() => setMobileOpen(false)} className="py-1.5">
              Book Styling
            </Link>
            <Link href="/orders" onClick={() => setMobileOpen(false)} className="py-1.5">
              Track Order
            </Link>
            <Link href="/admin" onClick={() => setMobileOpen(false)} className="py-1.5">
              Atelier Ops
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[#1c1411] text-[#dfd5c6]">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-semibold tracking-[0.16em] uppercase text-[#fcf9f4]">
              VASTRA
            </p>
            <p className="mt-1 font-mono text-[9px] tracking-[0.28em] uppercase text-[var(--zari)]">
              Heirloom Indian Couture &amp; Custom Tailoring
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#b7aa99]">
              Direct-from-loom Kanjeevaram, Banarasi, and Chanderi weaves tailored by in-house Masterji artisans with generous alteration margins.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--zari)]">
              House
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#cec2b2]">
              <li><Link href="/#lookbook" className="hover:text-white">Edit Lookbook</Link></li>
              <li><Link href="/#catalog" className="hover:text-white">All Weaves</Link></li>
              <li><Link href="/#appointment" className="hover:text-white">Bridal Consult</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--zari)]">
              Patron Care
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#cec2b2]">
              <li><Link href="/orders" className="hover:text-white">Track Order</Link></li>
              <li><Link href="/admin" className="hover:text-white">Atelier Ops</Link></li>
              <li className="text-[#8e8173]">Silk Mark Certified</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--zari)]">
              Architecture
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#b7aa99]">
              Built on <span className="text-white">Engine A (Minimalist Editorial)</span> with Next.js 15 App Router, Java 21 / Spring Boot 3.4, and MongoDB.
            </p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8e8173]">
              vastra.attsoftech.in · EC-02
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 font-mono text-[10px] tracking-[0.14em] uppercase text-[#8e8173] sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 VASTRA BOUTIQUE ATELIER.</span>
          <span>A PORTFOLIO STOREFRONT BY ATTSOFTECH</span>
        </div>
      </div>
    </footer>
  );
}

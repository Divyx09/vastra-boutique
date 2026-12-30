"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Ruler, Scissors } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function HeroParallax() {
  const { openSizeGuide } = useStore();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Multi-plane parallax depth
  const centerImgY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const centerScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const archY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const leftCardY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [0, -155]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#1b0d10] px-4 pb-16 pt-28 text-[#faf5ec] silk-grain"
    >
      {/* Warm royal radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(122,31,43,0.48)_0%,rgba(27,13,16,0.92)_58%,#14090b_100%)]"
      />

      {/* Subtle orbiting zari ring */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 85, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute top-1/2 h-[640px] w-[640px] -translate-y-1/2 rounded-full border border-dashed border-[#c69f59]/18 sm:h-[780px] sm:w-[780px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] items-center gap-8 lg:grid-cols-12">
        {/* Left floating silk vignette — counter parallax */}
        <motion.div
          style={{ y: leftCardY }}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="hidden flex-col items-end lg:col-span-3 lg:flex"
        >
          <div className="w-48 overflow-hidden rounded-t-full border border-[#c69f59]/40 bg-[#2a1216] p-2 shadow-2xl">
            <img
              src="/images/saree_red_hero.jpg"
              alt="Sindoor Banarasi silk drape"
              className="aspect-[3/4] w-full rounded-t-full object-cover object-top"
            />
          </div>
          <p className="mt-3 font-mono text-[9px] tracking-[0.22em] uppercase text-[#c69f59]">
            01 · Varanasi Katan
          </p>
        </motion.div>

        {/* Center Mughal Jharokha arch hero */}
        <div className="relative flex flex-col items-center lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 font-mono text-[10px] tracking-[0.3em] uppercase text-[#c69f59]"
          >
            Edit // 026 · Royal Indian Couture House
          </motion.p>

          <motion.div
            style={{ y: archY }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[390px] rounded-t-full border border-[#c69f59]/55 p-3 shadow-[0_30px_90px_rgba(0,0,0,0.55)]"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-full border border-[#c69f59]/30 bg-[#2b0f13]">
              <motion.img
                style={{ y: centerImgY, scale: centerScale }}
                src="/images/saree_gold_silk.jpg"
                alt="Kanjeevaram Gold Bridal Saree"
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1b0d10]/85 to-transparent" />
            </div>

            {/* Overlapping gilded caption badge */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#c69f59]/50 bg-[#1b0d10]/95 px-5 py-2 font-mono text-[9px] tracking-[0.22em] uppercase text-[#ebd29d] backdrop-blur-md"
            >
              Silk Mark · Bespoke Choli Atelier
            </motion.div>
          </motion.div>

          {/* Editorial overlapping headline */}
          <motion.div style={{ y: titleY, opacity: fadeOut }} className="mt-12 text-center">
            <h1 className="font-display text-5xl font-medium leading-[0.94] tracking-[-0.02em] text-[#faf5ec] sm:text-7xl">
              Heirloom Looms,
              <span className="block italic text-[#e5c989]">Tailored to You</span>
            </h1>

            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#d9cbbe]">
              Handwoven Kanjeevaram silks and Banarasi brocades paired with our live custom blouse silhouette studio and exact inch tailoring notes.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="#atelier-studio"
                className="inline-flex items-center gap-2 rounded-full bg-[#c69f59] px-7 py-3.5 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#1b0d10] transition-transform hover:scale-[1.03] hover:bg-[#dcba7a]"
              >
                <Scissors className="h-3.5 w-3.5" />
                Launch Blouse Studio
              </Link>
              <button
                type="button"
                onClick={() => openSizeGuide("Blouses")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#c69f59]/50 bg-transparent px-6 py-3.5 font-mono text-[10px] tracking-[0.16em] uppercase text-[#faf5ec] transition-colors hover:bg-[#c69f59]/15"
              >
                <Ruler className="h-3.5 w-3.5" />
                Size Chart
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right floating silk vignette — faster counter parallax */}
        <motion.div
          style={{ y: rightCardY }}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="hidden flex-col items-start lg:col-span-3 lg:flex"
        >
          <p className="mb-3 font-mono text-[9px] tracking-[0.22em] uppercase text-[#c69f59]">
            02 · Dori Tie-Back Craft
          </p>
          <div className="w-52 overflow-hidden rounded-t-full border border-[#c69f59]/40 bg-[#2a1216] p-2 shadow-2xl">
            <img
              src="/images/saree_emerald.jpg"
              alt="Custom tie-back dori blouse on emerald saree"
              className="aspect-[3/4] w-full rounded-t-full object-cover object-top"
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 mt-12 flex flex-col items-center gap-2 font-mono text-[9px] tracking-[0.26em] uppercase text-[#c69f59]/80"
      >
        <span>Scroll to Unfold</span>
        <ArrowDown className="h-3.5 w-3.5" />
      </motion.div>
    </section>
  );
}


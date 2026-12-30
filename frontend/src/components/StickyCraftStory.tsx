"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin } from "lucide-react";

const CHAPTERS = [
  {
    id: "01",
    cluster: "Kanchipuram, Tamil Nadu",
    title: "Interlocking Korvai Zari",
    metric: "18 Days · Pit Loom",
    copy: "Three weavers synchronize shuttles across heavy pure mulberry warps so the crimson temple border merges seamlessly with antique gold tissue.",
    image: "/images/saree_gold_silk.jpg",
    note: "Pure Mulberry Silk · 1m Contrast Blouse Piece",
  },
  {
    id: "02",
    cluster: "Varanasi, Uttar Pradesh",
    title: "Handloom Kadwa Brocade",
    metric: "240+ Artisan Hours",
    copy: "Each floral motif is interlocked individually by hand without loose floats on the reverse — resulting in heirloom sarees that glide effortlessly over dori blouses.",
    image: "/images/saree_red_hero.jpg",
    note: "Sindoor & Antique Gold · Heirloom Edition",
  },
  {
    id: "03",
    cluster: "Chanderi, Madhya Pradesh",
    title: "Luminous Tissue Organza",
    metric: "Ultra-Sheer · 62 GSM",
    copy: "Hand-spun kora cotton meets metallic zari weft to create airy, sculptural drapes designed for sunlit daytime ceremonies and modern cocktail silhouettes.",
    image: "/images/saree_green_bgred.jpg",
    note: "Breathable Handloom · Antique Zari Butis",
  },
  {
    id: "04",
    cluster: "Jaipur, Rajasthan",
    title: "Pichwai & Gota Trousseau",
    metric: "16-Kali Full Flare",
    copy: "Inspired by temple courtyard murals, every rani silk lehenga panel is hand-illustrated, framed in marodi gota, and paired with bespoke choli tailoring.",
    image: "/images/lehenga_pink_2.jpg",
    note: "Raw Silk & Organza · 2-Inch Alteration Margin",
  },
];

export function StickyCraftStory() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CHAPTERS[activeIdx];

  return (
    <section id="craft-story" className="relative bg-[#faf5ec] py-20 sm:py-28">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="mb-14 max-w-2xl">
          <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#7a1f2b]">
            Provenance &amp; Craft Journey
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-[1.05] text-[#1f1411] sm:text-6xl">
            From Pit Loom <span className="italic text-[#7a1f2b]">to Trousseau</span>
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Sticky left arched showcase crossfading smoothly per chapter */}
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <div className="relative mx-auto max-w-md rounded-t-full border border-[#c69f59]/50 bg-[#f2eadc] p-3 shadow-[0_24px_60px_rgba(31,20,17,0.08)]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-[#241315]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={current.title}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover object-top"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1b0d10]/85 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-2 text-[#faf5ec]">
                  <div>
                    <p className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#e5c989]">
                      <MapPin className="h-3 w-3" /> {current.cluster}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-[#faf5ec]/85">{current.note}</p>
                  </div>
                  <span className="font-display text-3xl italic text-[#e5c989]">{current.id}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right scrollable chapters */}
          <div className="space-y-6 lg:col-span-7">
            {CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIdx;
              return (
                <motion.button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onViewportEnter={() => setActiveIdx(idx)}
                  viewport={{ amount: 0.65 }}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55 }}
                  className={`block w-full cursor-pointer border p-7 text-left transition-all duration-300 sm:p-10 ${
                    isActive
                      ? "border-[#7a1f2b] bg-white shadow-[0_20px_50px_rgba(122,31,43,0.08)]"
                      : "border-[#dfd2be] bg-[#f2eadc]/50 opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.2em] uppercase">
                    <span className={isActive ? "text-[#7a1f2b]" : "text-[#69594d]"}>
                      Chapter {chapter.id} · {chapter.cluster}
                    </span>
                    <span className="rounded-full border border-[#c69f59]/45 px-3 py-1 text-[9px] text-[#8a6a31]">
                      {chapter.metric}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-3xl font-medium text-[#1f1411] sm:text-4xl">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#69594d]">
                    {chapter.copy}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}


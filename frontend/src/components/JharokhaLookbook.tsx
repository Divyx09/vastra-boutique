"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ZoomIn } from "lucide-react";

const PLATES = [
  {
    number: "01",
    title: "Korvai Gold Study",
    sub: "Kanchipuram · Pure Mulberry Tissue",
    image: "/images/saree_gold_jewel.jpg",
  },
  {
    number: "02",
    title: "Velvet Crimson Zardozi",
    sub: "Lucknow · Bridal Dabka Embroidery",
    image: "/images/lehenga_red_2.jpg",
  },
  {
    number: "03",
    title: "Kesari Mirror Flare",
    sub: "Jaipur · Chanderi Festive Anarkali",
    image: "/images/kurta_yellow_1.jpg",
  },
];

function WeaveLoupeFrame({ plate }: { plate: (typeof PLATES)[number] }) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  return (
    <div
      className="group relative aspect-[3/4] overflow-hidden rounded-t-full border border-[#c69f59]/45 bg-[#e5d9c3] p-2.5 shadow-[0_20px_50px_rgba(31,20,17,0.08)]"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setPos({ x, y });
      }}
      onMouseLeave={() => setPos(null)}
    >
      <div className="relative h-full w-full overflow-hidden rounded-t-full">
        <img
          src={plate.image}
          alt={plate.title}
          className="h-full w-full object-cover object-top transition-transform duration-700"
        />

        {/* Circular cursor-tracked textile magnifier loupe */}
        {pos && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#e5c989] shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              backgroundImage: `url(${plate.image})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "240%",
              backgroundPosition: `${pos.x}% ${pos.y}%`,
            }}
          />
        )}

        <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#1b0d10]/85 px-3 py-1 font-mono text-[8px] tracking-[0.18em] uppercase text-[#e5c989] opacity-85 transition-opacity group-hover:opacity-0">
          <ZoomIn className="h-3 w-3" /> Hover to Inspect Weave
        </div>
      </div>
    </div>
  );
}

export function JharokhaLookbook() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Differential vertical scroll drift across the 3 arched columns
  const col1Y = useTransform(scrollYProgress, [0, 1], [35, -35]);
  const col2Y = useTransform(scrollYProgress, [0, 1], [-18, 22]);
  const col3Y = useTransform(scrollYProgress, [0, 1], [55, -50]);
  const offsets = [col1Y, col2Y, col3Y];

  return (
    <section
      id="lookbook"
      ref={ref}
      className="relative overflow-hidden border-y border-[#dfd2be] bg-[#f2eadc] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#7a1f2b]">
              Textile Magnifier Gallery
            </p>
            <h2 className="mt-2 font-display text-4xl font-medium text-[#1f1411] sm:text-6xl">
              Jharokha <span className="italic text-[#7a1f2b]">Plates</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#69594d]">
            Glide your cursor across any arched frame to magnify zari threadwork, mirror-work, and hand-embroidered borders at 2.4× detail.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-3 md:items-start">
          {PLATES.map((plate, idx) => (
            <motion.article
              key={plate.number}
              style={{ y: offsets[idx] }}
              className={idx === 1 ? "md:mt-16" : idx === 2 ? "md:mt-6" : ""}
            >
              <WeaveLoupeFrame plate={plate} />
              <div className="mt-5 text-center">
                <p className="font-mono text-[9px] tracking-[0.24em] uppercase text-[#7a1f2b]">
                  Plate {plate.number}
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium text-[#1f1411]">
                  {plate.title}
                </h3>
                <p className="mt-1 text-xs text-[#69594d]">{plate.sub}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}


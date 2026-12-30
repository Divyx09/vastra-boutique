"use client";

export function HeritageMarquee() {
  const clusters = [
    "KANCHIPURAM MULBERRY SILK",
    "VARANASI KADWA ZARI",
    "CHANDERI TISSUE ORGANZA",
    "JAIPUR PICHWAI HANDPAINT",
    "BALARAMAPURAM KASAVU",
    "LUCKNOW ZARDOZI ATELIER",
    "MADE-TO-MEASURE CHOLI FIT",
  ];
  const repeated = [...clusters, ...clusters];

  return (
    <div className="overflow-hidden border-y border-[#c69f59]/30 bg-[#13231d] py-3.5 text-[#ebd8af]">
      <div className="animate-zari-marquee">
        {repeated.map((label, idx) => (
          <span
            key={idx}
            className="mx-7 flex items-center gap-7 font-mono text-[10px] tracking-[0.26em] uppercase"
          >
            <span>{label}</span>
            <span className="h-1.5 w-1.5 rotate-45 bg-[#c69f59]" />
          </span>
        ))}
      </div>
    </div>
  );
}


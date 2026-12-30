"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, RotateCw, Ruler, Scissors } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { BACK_NECKLINES, FRONT_NECKLINES, SLEEVE_STYLES } from "@/lib/format";

const SILK_SHADES = [
  { name: "Sindoor Crimson", hex: "#7A1F2B", light: "#A83344", dark: "#4F111A" },
  { name: "Kanjeevaram Gold", hex: "#B98B38", light: "#E1BE70", dark: "#7D591D" },
  { name: "Emerald Moss", hex: "#1F5541", light: "#357D62", dark: "#113327" },
  { name: "Marigold Saffron", hex: "#C87924", light: "#EAA24E", dark: "#864D11" },
  { name: "Rani Pink", hex: "#B83063", light: "#DF5D8E", dark: "#7A1C3F" },
  { name: "Kora Ivory", hex: "#E6DAC2", light: "#F8F2E4", dark: "#B9A98D" },
] as const;

function getFrontNeckPath(style: string): string {
  switch (style) {
    case "V-Neck":
      return "M138 68 L200 156 L262 68 Z";
    case "Boat Neck":
      return "M124 68 Q200 100 276 68 Z";
    case "Square":
      return "M140 68 L140 132 L260 132 L260 68 Z";
    case "High Collar":
      return "M162 66 Q200 84 238 66 Z";
    case "Round":
      return "M142 68 Q200 148 258 68 Z";
    case "Sweetheart":
    default:
      return "M140 68 Q144 128 200 150 Q256 128 260 68 Q228 118 200 100 Q172 118 140 68 Z";
  }
}

function getBackNeckPath(style: string): string {
  switch (style) {
    case "Closed Back":
      return "M160 68 Q200 94 240 68 Z";
    case "Keyhole":
      return "M154 68 Q200 104 246 68 Z";
    case "Potli Tie-Back":
      return "M136 68 Q146 196 200 202 Q254 196 264 68 Z";
    case "Dori Tassel":
      return "M138 68 Q154 186 200 192 Q246 186 262 68 Z";
    case "Deep U":
    default:
      return "M138 68 Q140 194 200 196 Q260 194 262 68 Z";
  }
}

function getSleevePaths(style: string): { left: string; right: string; borderLeft: string; borderRight: string } {
  switch (style) {
    case "Sleeveless":
      return { left: "", right: "", borderLeft: "", borderRight: "" };
    case "Cap Sleeve":
      return {
        left: "M110 78 L80 112 L98 134 L122 108 Z",
        right: "M290 78 L320 112 L302 134 L278 108 Z",
        borderLeft: "M80 112 L98 134",
        borderRight: "M320 112 L302 134",
      };
    case "3/4 Sleeve":
      return {
        left: "M110 78 L42 204 L74 218 L124 114 Z",
        right: "M290 78 L358 204 L326 218 L276 114 Z",
        borderLeft: "M42 204 L74 218",
        borderRight: "M358 204 L326 218",
      };
    case "Full Sleeve":
      return {
        left: "M110 78 L28 242 L58 254 L124 114 Z",
        right: "M290 78 L372 242 L342 254 L276 114 Z",
        borderLeft: "M28 242 L58 254",
        borderRight: "M372 242 L342 254",
      };
    case "Elbow Sleeve":
    default:
      return {
        left: "M110 78 L58 172 L90 186 L124 114 Z",
        right: "M290 78 L342 172 L310 186 L276 114 Z",
        borderLeft: "M58 172 L90 186",
        borderRight: "M342 172 L310 186",
      };
  }
}

export function InteractiveBlouseStudio() {
  const { openSizeGuide, toast } = useStore();
  const [view, setView] = useState<"front" | "back">("front");
  const [shadeIdx, setShadeIdx] = useState(0);
  const [frontNeck, setFrontNeck] = useState<string>("Sweetheart");
  const [backNeck, setBackNeck] = useState<string>("Dori Tassel");
  const [sleeve, setSleeve] = useState<string>("Elbow Sleeve");
  const [zariBorder, setZariBorder] = useState(true);
  const [showMargins, setShowMargins] = useState(true);
  const [bust, setBust] = useState(36);
  const [waist, setWaist] = useState(30);
  const [length, setLength] = useState(14.5);
  const [copied, setCopied] = useState(false);

  const shade = SILK_SHADES[shadeIdx];
  const sleeves = getSleevePaths(sleeve);
  const cutoutPath = view === "front" ? getFrontNeckPath(frontNeck) : getBackNeckPath(backNeck);

  function copySpecCard() {
    const spec = [
      `VASTRA ATELIER — CUSTOM BLOUSE SPEC CARD`,
      `Silk Shade: ${shade.name}`,
      `Front Neckline: ${frontNeck}`,
      `Back Neckline: ${backNeck}`,
      `Sleeves: ${sleeve}`,
      `Zari Trim: ${zariBorder ? "Yes (Antique Gold)" : "Minimal Self-Pipe"}`,
      `Measurements: Bust ${bust}" | Waist ${waist}" | Length ${length}"`,
      `Alteration Margin: 2" inside each side seam`,
    ].join("\n");
    void navigator.clipboard?.writeText(spec);
    setCopied(true);
    toast("Masterji spec card copied", "success");
    window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <section
      id="atelier-studio"
      className="relative overflow-hidden bg-[#13231d] py-20 text-[#faf5ec] silk-grain sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="flex flex-col gap-5 border-b border-[#c69f59]/25 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.26em] uppercase text-[#c69f59]">
              <Scissors className="h-3.5 w-3.5" />
              Interactive Couture Studio
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium leading-[1.04] sm:text-6xl">
              Custom Blouse <span className="italic text-[#e5c989]">Silhouette Lab</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#c9d6cf]">
            Experiment live with necklines, sleeve lengths, silk dye hues, antique zari trims, and alteration margins before sending your blueprint to our Masterji.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Live SVG Fashion Illustration Canvas */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden border border-[#c69f59]/35 bg-[#0e1a15] p-6 sm:p-10">
              {/* Top canvas controls */}
              <div className="mb-4 flex items-center justify-between">
                <div className="inline-flex rounded-full border border-[#c69f59]/35 bg-[#13231d] p-1 font-mono text-[10px] uppercase">
                  {(["front", "back"] as const).map((side) => (
                    <button
                      key={side}
                      type="button"
                      onClick={() => setView(side)}
                      className={`relative cursor-pointer rounded-full px-4 py-1.5 transition-colors ${
                        view === side ? "text-[#13231d]" : "text-[#e5c989]"
                      }`}
                    >
                      {view === side && (
                        <motion.span
                          layoutId="blouseViewPill"
                          transition={{ type: "spring", stiffness: 320, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#c69f59]"
                        />
                      )}
                      <span className="relative z-10">{side} view</span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setView((v) => (v === "front" ? "back" : "front"))}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] uppercase text-[#c69f59] hover:text-[#f0d89e]"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  Flip
                </button>
              </div>

              {/* Flip-animated bespoke blouse SVG */}
              <div className="relative flex min-h-[340px] items-center justify-center sm:min-h-[380px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${view}-${shade.name}-${frontNeck}-${backNeck}-${sleeve}-${zariBorder}-${showMargins}`}
                    initial={{ opacity: 0, rotateY: view === "back" ? -28 : 28, scale: 0.96 }}
                    animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                    exit={{ opacity: 0, rotateY: view === "back" ? 28 : -28, scale: 0.96 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-[400px]"
                  >
                    <svg viewBox="0 0 400 320" className="h-auto w-full drop-shadow-[0_24px_45px_rgba(0,0,0,0.5)]">
                      <defs>
                        <linearGradient id="silkBody" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={shade.light} />
                          <stop offset="48%" stopColor={shade.hex} />
                          <stop offset="100%" stopColor={shade.dark} />
                        </linearGradient>
                        <linearGradient id="zariGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#9c7530" />
                          <stop offset="50%" stopColor="#f0d998" />
                          <stop offset="100%" stopColor="#9c7530" />
                        </linearGradient>
                      </defs>

                      {/* Blueprint grid lines */}
                      <line x1="200" y1="20" x2="200" y2="300" stroke="#c69f59" strokeOpacity="0.14" strokeDasharray="4 5" />

                      {/* Sleeves */}
                      {sleeves.left && (
                        <>
                          <path d={sleeves.left} fill="url(#silkBody)" stroke={zariBorder ? "url(#zariGrad)" : shade.dark} strokeWidth={zariBorder ? "2.5" : "1"} />
                          <path d={sleeves.right} fill="url(#silkBody)" stroke={zariBorder ? "url(#zariGrad)" : shade.dark} strokeWidth={zariBorder ? "2.5" : "1"} />
                          {zariBorder && (
                            <>
                              <path d={sleeves.borderLeft} stroke="url(#zariGrad)" strokeWidth="7" strokeLinecap="butt" />
                              <path d={sleeves.borderRight} stroke="url(#zariGrad)" strokeWidth="7" strokeLinecap="butt" />
                            </>
                          )}
                        </>
                      )}

                      {/* Main choli bodice */}
                      <path
                        d="M110 78 Q128 66 154 66 L246 66 Q272 66 290 78 L276 114 L264 252 Q200 264 136 252 L124 114 Z"
                        fill="url(#silkBody)"
                        stroke={zariBorder ? "url(#zariGrad)" : shade.dark}
                        strokeWidth={zariBorder ? "2.5" : "1.2"}
                      />

                      {/* Subtle princess seams on front */}
                      {view === "front" && (
                        <>
                          <path d="M158 118 Q166 178 162 252" fill="none" stroke={shade.dark} strokeOpacity="0.4" strokeWidth="1.2" />
                          <path d="M242 118 Q234 178 238 252" fill="none" stroke={shade.dark} strokeOpacity="0.4" strokeWidth="1.2" />
                        </>
                      )}

                      {/* Bottom zari waist band */}
                      {zariBorder && (
                        <path
                          d="M137 240 Q200 251 263 240 L264 252 Q200 264 136 252 Z"
                          fill="url(#zariGrad)"
                        />
                      )}

                      {/* Neckline cutout */}
                      <path
                        d={cutoutPath}
                        fill="#0e1a15"
                        stroke={zariBorder ? "url(#zariGrad)" : shade.light}
                        strokeWidth={zariBorder ? "3.2" : "1.4"}
                      />

                      {/* Special keyhole drop below back collar */}
                      {view === "back" && backNeck === "Keyhole" && (
                        <ellipse cx="200" cy="148" rx="22" ry="34" fill="#0e1a15" stroke={zariBorder ? "url(#zariGrad)" : shade.light} strokeWidth="2.8" />
                      )}

                      {/* Dori Tie-Back cords & tassels */}
                      {view === "back" && (backNeck === "Dori Tassel" || backNeck === "Potli Tie-Back") && (
                        <g>
                          <line x1="146" y1="92" x2="254" y2="92" stroke="url(#zariGrad)" strokeWidth="2.2" />
                          <path d="M200 92 Q188 122 184 148" fill="none" stroke="url(#zariGrad)" strokeWidth="1.8" />
                          <path d="M200 92 Q212 122 216 148" fill="none" stroke="url(#zariGrad)" strokeWidth="1.8" />
                          <circle cx="184" cy="150" r="4.5" fill="#e5c989" />
                          <circle cx="216" cy="150" r="4.5" fill="#e5c989" />
                        </g>
                      )}

                      {/* Potli button row on back */}
                      {view === "back" && backNeck === "Potli Tie-Back" && (
                        <g>
                          {[212, 222, 232].map((cy) => (
                            <circle key={cy} cx="200" cy={cy} r="3.4" fill="#f0d998" stroke="#7d591d" strokeWidth="0.8" />
                          ))}
                        </g>
                      )}

                      {/* 2-inch alteration margin callouts */}
                      {showMargins && (
                        <g>
                          <line x1="146" y1="126" x2="146" y2="246" stroke="#e5c989" strokeOpacity="0.65" strokeDasharray="3 3" strokeWidth="1" />
                          <line x1="254" y1="126" x2="254" y2="246" stroke="#e5c989" strokeOpacity="0.65" strokeDasharray="3 3" strokeWidth="1" />
                          {/* Bust width callout */}
                          <line x1="118" y1="168" x2="282" y2="168" stroke="#e5c989" strokeOpacity="0.7" strokeWidth="0.9" />
                          <rect x="172" y="159" width="56" height="16" rx="8" fill="#13231d" stroke="#c69f59" strokeWidth="0.7" />
                          <text x="200" y="170" textAnchor="middle" fill="#f0d998" fontSize="8.5" fontFamily="monospace">
                            {bust}&quot; BUST
                          </text>
                          {/* Waist callout */}
                          <rect x="172" y="268" width="56" height="16" rx="8" fill="#13231d" stroke="#c69f59" strokeWidth="0.7" />
                          <text x="200" y="279" textAnchor="middle" fill="#f0d998" fontSize="8.5" fontFamily="monospace">
                            {waist}&quot; WAIST
                          </text>
                          {/* Vertical length callout */}
                          <line x1="306" y1="70" x2="306" y2="252" stroke="#e5c989" strokeOpacity="0.55" strokeWidth="0.9" />
                          <text x="314" y="164" fill="#e5c989" fontSize="8.5" fontFamily="monospace">
                            {length}&quot;
                          </text>
                        </g>
                      )}
                    </svg>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#c69f59]/20 pt-4 font-mono text-[10px] text-[#c9d6cf]">
                <span>{shade.name} · {view === "front" ? frontNeck : backNeck} · {sleeve}</span>
                <span className="text-[#e5c989]">+2&quot; seam allowance</span>
              </div>
            </div>
          </div>

          {/* Right: Tactile Controls */}
          <div className="space-y-6 lg:col-span-6">
            {/* Silk Shades */}
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#c69f59]">
                01 · Silk Shade — <span className="text-[#faf5ec]">{shade.name}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {SILK_SHADES.map((s, idx) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => setShadeIdx(idx)}
                    title={s.name}
                    className={`h-9 w-9 cursor-pointer rounded-full border-2 p-0.5 transition-transform hover:scale-110 ${
                      idx === shadeIdx ? "border-[#e5c989] scale-110" : "border-white/20"
                    }`}
                  >
                    <span className="block h-full w-full rounded-full" style={{ backgroundColor: s.hex }} />
                  </button>
                ))}
              </div>
            </div>

            {/* Necklines */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#c69f59]">
                  02 · Front Neckline
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {FRONT_NECKLINES.map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => { setFrontNeck(n); setView("front"); }}
                      className={`cursor-pointer border px-3 py-1.5 font-mono text-[10px] uppercase transition-colors ${
                        frontNeck === n
                          ? "border-[#c69f59] bg-[#c69f59] text-[#13231d] font-medium"
                          : "border-white/15 text-[#dbe6df] hover:border-[#c69f59]/60"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#c69f59]">
                  03 · Back Neckline
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {BACK_NECKLINES.map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => { setBackNeck(n); setView("back"); }}
                      className={`cursor-pointer border px-3 py-1.5 font-mono text-[10px] uppercase transition-colors ${
                        backNeck === n
                          ? "border-[#c69f59] bg-[#c69f59] text-[#13231d] font-medium"
                          : "border-white/15 text-[#dbe6df] hover:border-[#c69f59]/60"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sleeves */}
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#c69f59]">
                04 · Sleeve Architecture
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SLEEVE_STYLES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSleeve(s)}
                    className={`cursor-pointer border px-3.5 py-2 font-mono text-[10px] uppercase ${
                      sleeve === s
                        ? "border-[#c69f59] bg-[#c69f59] text-[#13231d] font-medium"
                        : "border-white/15 text-[#dbe6df] hover:border-[#c69f59]/60"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/12 pt-5">
              <label>
                <span className="font-mono text-[10px] text-[#e5c989]">Bust: {bust}&quot;</span>
                <input type="range" min={30} max={44} step={0.5} value={bust} onChange={(e) => setBust(Number(e.target.value))} className="mt-2 w-full accent-[#c69f59]" />
              </label>
              <label>
                <span className="font-mono text-[10px] text-[#e5c989]">Waist: {waist}&quot;</span>
                <input type="range" min={24} max={40} step={0.5} value={waist} onChange={(e) => setWaist(Number(e.target.value))} className="mt-2 w-full accent-[#c69f59]" />
              </label>
              <label>
                <span className="font-mono text-[10px] text-[#e5c989]">Length: {length}&quot;</span>
                <input type="range" min={12.5} max={17.5} step={0.5} value={length} onChange={(e) => setLength(Number(e.target.value))} className="mt-2 w-full accent-[#c69f59]" />
              </label>
            </div>

            {/* Toggles */}
            <div className="flex flex-wrap gap-5 font-mono text-[10px] uppercase text-[#dbe6df]">
              <label className="flex cursor-pointer items-center gap-2">
                <input type="checkbox" checked={zariBorder} onChange={(e) => setZariBorder(e.target.checked)} className="accent-[#c69f59]" />
                Antique Zari Trim
              </label>
              <label className="flex cursor-pointer items-center gap-2">
                <input type="checkbox" checked={showMargins} onChange={(e) => setShowMargins(e.target.checked)} className="accent-[#c69f59]" />
                Blueprint Margins
              </label>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={copySpecCard}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#c69f59] px-6 py-3 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#13231d] transition-transform hover:scale-[1.02]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied Spec Card" : "Copy Masterji Spec"}
              </button>
              <button
                type="button"
                onClick={() => openSizeGuide("Blouses")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#c69f59]/50 px-6 py-3 font-mono text-[10px] tracking-[0.16em] uppercase text-[#faf5ec] hover:bg-white/10"
              >
                <Ruler className="h-3.5 w-3.5" />
                Open Size Chart
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


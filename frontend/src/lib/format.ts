import type { CurrencyCode } from "./types";

export const CUSTOM_BLOUSE_SURCHARGE_INR = 1499;
export const FALL_PICO_SURCHARGE_INR = 699;

export function formatPrice(amountInr: number, currency: CurrencyCode, usdRate = 1 / 84): string {
  if (currency === "USD") {
    return `$${Math.max(1, Math.round(amountInr * usdRate)).toLocaleString("en-US")}`;
  }
  return `₹${Math.round(amountInr).toLocaleString("en-IN")}`;
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export type EthnicChartTab = "Blouses" | "Sarees" | "Kurtas" | "Lehengas";

export const ETHNIC_SIZE_CHARTS: Record<
  EthnicChartTab,
  Array<{ size: string; bustIn: string; waistIn: string; hipIn: string; lengthIn: string }>
> = {
  Blouses: [
    { size: "XS (32)", bustIn: "32", waistIn: "26", hipIn: "—", lengthIn: "13.5" },
    { size: "S (34)", bustIn: "34", waistIn: "28", hipIn: "—", lengthIn: "14" },
    { size: "M (36)", bustIn: "36", waistIn: "30", hipIn: "—", lengthIn: "14.5" },
    { size: "L (38)", bustIn: "38", waistIn: "32", hipIn: "—", lengthIn: "15" },
    { size: "XL (40)", bustIn: "40", waistIn: "34", hipIn: "—", lengthIn: "15.5" },
    { size: "XXL (42)", bustIn: "42", waistIn: "36", hipIn: "—", lengthIn: "16" },
  ],
  Sarees: [
    { size: "Drape Length", bustIn: "5.5 m", waistIn: "—", hipIn: "—", lengthIn: "44\"–46\" height" },
    { size: "Blouse Fabric", bustIn: "0.9–1.0 m", waistIn: "Unstitched", hipIn: "—", lengthIn: "Custom up to 46\"" },
    { size: "Fall & Pico", bustIn: "Hand-hemmed", waistIn: "Cotton fall", hipIn: "—", lengthIn: "Optional +₹699" },
  ],
  Kurtas: [
    { size: "XS", bustIn: "33", waistIn: "28", hipIn: "36", lengthIn: "45" },
    { size: "S", bustIn: "35", waistIn: "30", hipIn: "38", lengthIn: "46" },
    { size: "M", bustIn: "37", waistIn: "32", hipIn: "40", lengthIn: "46" },
    { size: "L", bustIn: "39.5", waistIn: "34.5", hipIn: "42.5", lengthIn: "47" },
    { size: "XL", bustIn: "42", waistIn: "37", hipIn: "45", lengthIn: "47" },
  ],
  Lehengas: [
    { size: "XS", bustIn: "32", waistIn: "26", hipIn: "36", lengthIn: "41" },
    { size: "S", bustIn: "34", waistIn: "28", hipIn: "38", lengthIn: "42" },
    { size: "M", bustIn: "36", waistIn: "30", hipIn: "40", lengthIn: "42" },
    { size: "L", bustIn: "38", waistIn: "32", hipIn: "42", lengthIn: "43" },
    { size: "XL", bustIn: "40", waistIn: "34", hipIn: "44", lengthIn: "43" },
  ],
};

export function toCmLabel(value: string): string {
  const num = Number(value);
  if (Number.isNaN(num)) return value;
  return `${(num * 2.54).toFixed(1)} cm`;
}

export function recommendEthnicSize(bustIn: number, waistIn: number, fit: "tailored" | "classic" | "relaxed"): string {
  const effectiveBust = bustIn + (fit === "relaxed" ? 2 : fit === "classic" ? 1 : 0);
  const effectiveWaist = waistIn + (fit === "relaxed" ? 2 : fit === "classic" ? 1 : 0);
  const metric = Math.max(effectiveBust, effectiveWaist + 6);
  if (metric <= 33) return "XS";
  if (metric <= 35) return "S";
  if (metric <= 37.5) return "M";
  if (metric <= 40) return "L";
  return "XL";
}

export const FRONT_NECKLINES = [
  "Sweetheart",
  "V-Neck",
  "Boat Neck",
  "Round",
  "Square",
  "High Collar",
] as const;

export const BACK_NECKLINES = [
  "Deep U",
  "Potli Tie-Back",
  "Dori Tassel",
  "Keyhole",
  "Closed Back",
] as const;

export const SLEEVE_STYLES = [
  "Sleeveless",
  "Cap Sleeve",
  "Elbow Sleeve",
  "3/4 Sleeve",
  "Full Sleeve",
] as const;

"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Scissors, Search } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { apiRequest } from "@/lib/api";
import { formatDateTime, formatPrice } from "@/lib/format";
import type { OrderRecord } from "@/lib/types";

const STAGES = ["confirmed", "cutting_tailoring", "quality_check", "dispatched", "delivered"] as const;

function OrdersInner() {
  const params = useSearchParams();
  const { currency } = useStore();
  const [orderNumber, setOrderNumber] = useState(params.get("orderNumber") ?? "");
  const [email, setEmail] = useState(params.get("email") ?? "");
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const lookup = useCallback(async (num: string, mail: string) => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams({ orderNumber: num.trim(), email: mail.trim() });
      const res = await apiRequest<{ order: OrderRecord }>(`/api/orders/track?${qs.toString()}`);
      setOrder(res.order);
    } catch (err) {
      setOrder(null);
      setError(err instanceof Error ? err.message : "Order not found.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const n = params.get("orderNumber");
    const e = params.get("email");
    if (n && e) void lookup(n, e);
  }, [params, lookup]);

  const idx = order ? STAGES.indexOf(order.status as (typeof STAGES)[number]) : -1;

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-28 sm:px-8">
      <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--zari)]">Atelier Progress</p>
      <h1 className="mt-2 font-display text-4xl font-medium">Track Order &amp; Tailoring</h1>

      <form onSubmit={(e) => { e.preventDefault(); void lookup(orderNumber, email); }} className="mt-8 grid gap-3 border border-[var(--border)] bg-white p-6 sm:grid-cols-12">
        <input required placeholder="Order # (e.g. VB-2026-A1B2C3)" value={orderNumber} onChange={(e) => setOrderNumber(e.target.value)} className="h-11 border border-[var(--border)] px-3 font-mono text-xs uppercase placeholder:normal-case sm:col-span-5" />
        <input required type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 border border-[var(--border)] px-3 text-sm sm:col-span-5" />
        <button type="submit" disabled={loading} className="flex h-11 cursor-pointer items-center justify-center gap-1.5 bg-[var(--accent)] font-mono text-[11px] uppercase text-white sm:col-span-2">
          <Search className="h-3.5 w-3.5" /> {loading ? "..." : "Find"}
        </button>
      </form>

      {error && <p className="mt-5 border border-[var(--accent)]/40 bg-white p-4 font-mono text-xs text-[var(--accent)]">{error}</p>}

      {order && (
        <div className="mt-8 border border-[var(--border)] bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
            <div>
              <h2 className="font-mono text-2xl font-semibold">{order.orderNumber}</h2>
              <p className="font-mono text-[11px] text-[var(--ink-muted)]">{formatDateTime(order.createdAt)}</p>
            </div>
            <span className="bg-[var(--accent)] px-3 py-1.5 font-mono text-[10px] uppercase text-white">
              {order.status.replace("_", " ")}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-5 gap-2">
            {STAGES.map((s, i) => (
              <div key={s} className="space-y-1.5">
                <div className={`h-1.5 ${i <= idx ? "bg-[var(--accent)]" : "bg-[var(--border)]"}`} />
                <p className="font-mono text-[8px] uppercase text-[var(--ink-muted)]">{s.replace("_", " ")}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 space-y-4">
            {order.items.map((item, i) => (
              <div key={i} className="border-b border-[var(--border)] pb-4 last:border-b-0">
                <div className="flex items-center gap-4">
                  <img src={item.imageUrl} alt={item.name} className="h-16 w-14 border border-[var(--border)] object-cover object-top" />
                  <div className="flex-1">
                    <p className="font-display text-lg">{item.name}</p>
                    <p className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">{item.color} · {item.size} · Qty {item.quantity}</p>
                  </div>
                  <p className="font-mono text-xs">{formatPrice(item.lineTotalInr, currency)}</p>
                </div>
                {item.tailoring && (item.tailoring.tailoringMode === "custom_blouse" || item.tailoring.addFallPico || item.tailoring.fitNotes) && (
                  <div className="mt-2 bg-[var(--surface)] p-3 font-mono text-[10px] text-[var(--ink-muted)]">
                    <p className="flex items-center gap-1 uppercase text-[var(--accent)]"><Scissors className="h-3 w-3" /> Tailoring Notes Saved</p>
                    {item.tailoring.tailoringMode === "custom_blouse" && (
                      <p className="mt-1">{item.tailoring.frontNeckline} / {item.tailoring.backNeckline} · {item.tailoring.sleeveStyle} · {item.tailoring.padding}</p>
                    )}
                    {item.tailoring.bustInches && <p>Bust {item.tailoring.bustInches}&quot; · Waist {item.tailoring.waistInches}&quot; · Length {item.tailoring.blouseLengthInches}&quot;</p>}
                    {item.tailoring.fitNotes && <p className="italic">&ldquo;{item.tailoring.fitNotes}&rdquo;</p>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<div className="p-12 font-mono text-xs uppercase">Loading...</div>}>
      <OrdersInner />
    </Suspense>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import { LogOut, RefreshCw, Scissors, Shield } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { apiRequest, getAdminToken, setAdminToken } from "@/lib/api";
import { formatDateTime, formatPrice } from "@/lib/format";
import type { AppointmentRecord, OrderRecord, OrderStatus, ProductRecord } from "@/lib/types";

interface AdminOverview {
  metrics: {
    orderCount: number;
    grossRevenueInr: number;
    customTailoredOrders: number;
    totalStock: number;
    appointmentCount: number;
  };
  products: ProductRecord[];
  orders: OrderRecord[];
  appointments: AppointmentRecord[];
}

export default function AdminPage() {
  const { currency, toast, triggerCatalogRefresh } = useStore();
  const [token, setToken] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [tab, setTab] = useState<"orders" | "inventory" | "appointments">("orders");
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const data = await apiRequest<AdminOverview>("/api/admin/overview", { useAdminAuth: true });
      setOverview(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load console.");
    }
  }, []);

  useEffect(() => {
    const t = getAdminToken();
    if (t) {
      setToken(t);
      void load();
    }
  }, [load]);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const res = await apiRequest<{ token: string }>("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({ password }),
      });
      setAdminToken(res.token);
      setToken(res.token);
      setPassword("");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed.");
    }
  }

  async function setOrderStatus(id: string, status: OrderStatus) {
    try {
      await apiRequest(`/api/admin/orders/${id}/status`, {
        method: "PATCH",
        useAdminAuth: true,
        body: JSON.stringify({ status }),
      });
      toast(`Order marked ${status}`, "success");
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Update failed.", "error");
    }
  }

  async function setStock(productId: string, color: string, size: string, stock: number) {
    if (stock < 0) return;
    try {
      await apiRequest(`/api/admin/products/${productId}/stock`, {
        method: "PATCH",
        useAdminAuth: true,
        body: JSON.stringify({ color, size, stock }),
      });
      await load();
      triggerCatalogRefresh();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Stock update failed.", "error");
    }
  }

  if (!token) {
    return (
      <div className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-4 pb-16 pt-28">
        <div className="border border-[var(--border)] bg-white p-8">
          <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--zari)]">
            <Shield className="h-3.5 w-3.5" /> Protected Atelier
          </p>
          <h1 className="mt-2 font-display text-3xl font-medium">Vastra Ops Console</h1>
          <p className="mt-2 text-xs text-[var(--ink-muted)]">
            Review Masterji custom blouse measurement cards, advance tailoring status, manage stock, and confirm styling appointments.
          </p>
          <form onSubmit={login} className="mt-6 space-y-3">
            <input required type="password" placeholder="Admin Password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-11 w-full border border-[var(--border)] px-3 text-sm" />
            <button type="submit" className="w-full cursor-pointer bg-[var(--accent)] py-3.5 font-mono text-[11px] uppercase text-white">
              Sign In
            </button>
          </form>
          {error && <p className="mt-3 font-mono text-[11px] text-[var(--accent)]">{error}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-28 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--zari)]">Masterji &amp; Boutique Ops</p>
          <h1 className="mt-1 font-display text-4xl font-medium">Vastra Atelier Console</h1>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => void load()} className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--border)] bg-white px-3.5 py-2 font-mono text-[10px] uppercase">
            <RefreshCw className="h-3.5 w-3.5" /> Refresh
          </button>
          <button type="button" onClick={() => { setAdminToken(null); setToken(null); setOverview(null); }} className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--ink)] px-3.5 py-2 font-mono text-[10px] uppercase">
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </div>

      {overview && (
        <>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { l: "Revenue", v: formatPrice(overview.metrics.grossRevenueInr, currency) },
              { l: "Orders", v: String(overview.metrics.orderCount) },
              { l: "Custom Blouse Orders", v: String(overview.metrics.customTailoredOrders) },
              { l: "Appointments", v: String(overview.metrics.appointmentCount) },
            ].map((m) => (
              <div key={m.l} className="border border-[var(--border)] bg-white p-5">
                <p className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">{m.l}</p>
                <p className="mt-2 font-mono text-2xl font-semibold">{m.v}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex gap-2">
            {(["orders", "inventory", "appointments"] as const).map((t) => (
              <button key={t} type="button" onClick={() => setTab(t)} className={`cursor-pointer border px-4 py-2 font-mono text-[10px] uppercase ${tab === t ? "border-[var(--accent)] bg-[var(--accent)] text-white" : "border-[var(--border)] bg-white"}`}>
                {t}
              </button>
            ))}
          </div>

          {tab === "orders" && (
            <div className="mt-6 space-y-4">
              {overview.orders.map((order) => (
                <div key={order.id} className="border border-[var(--border)] bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-3">
                    <div>
                      <span className="font-mono text-sm font-semibold">{order.orderNumber}</span>
                      <span className="ml-3 text-xs text-[var(--ink-muted)]">{order.customer.fullName} · {formatDateTime(order.createdAt)}</span>
                    </div>
                    <select value={order.status} onChange={(e) => void setOrderStatus(order.id, e.target.value as OrderStatus)} className="border border-[var(--border)] px-2.5 py-1 font-mono text-[10px] uppercase">
                      {(["confirmed", "cutting_tailoring", "quality_check", "dispatched", "delivered", "cancelled"] as const).map((s) => (
                        <option key={s} value={s}>{s.replace("_", " ")}</option>
                      ))}
                    </select>
                  </div>
                  <div className="mt-3 space-y-2 text-xs">
                    {order.items.map((item, i) => (
                      <div key={i} className="bg-[var(--surface)]/70 p-3">
                        <p className="font-medium">{item.name} — {item.color} ({item.size}) × {item.quantity}</p>
                        {item.tailoring && (item.tailoring.tailoringMode === "custom_blouse" || item.tailoring.fitNotes) && (
                          <p className="mt-1 flex items-center gap-1 font-mono text-[10px] text-[var(--accent)]">
                            <Scissors className="h-3 w-3" />
                            {item.tailoring.frontNeckline} / {item.tailoring.backNeckline} · {item.tailoring.sleeveStyle} · Bust {item.tailoring.bustInches ?? "—"}" · Waist {item.tailoring.waistInches ?? "—"}" · {item.tailoring.fitNotes || ""}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "inventory" && (
            <div className="mt-6 overflow-x-auto border border-[var(--border)] bg-white">
              <table className="w-full text-left font-mono text-xs">
                <thead className="border-b border-[var(--border)] bg-[var(--surface)] text-[10px] uppercase">
                  <tr><th className="px-4 py-3">SKU</th><th className="px-4 py-3">Garment</th><th className="px-4 py-3">Weave</th><th className="px-4 py-3">Stock</th></tr>
                </thead>
                <tbody>
                  {overview.products.flatMap((p) => p.variants.map((v) => (
                    <tr key={`${p.id}-${v.color}`} className="border-b border-[var(--border)]">
                      <td className="px-4 py-3">{p.sku}</td>
                      <td className="px-4 py-3 font-sans">{p.name}</td>
                      <td className="px-4 py-3">{v.color}</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-2">
                          {v.sizes.map((s) => (
                            <div key={s.size} className="flex items-center gap-1 border border-[var(--border)] px-2 py-1">
                              <span>{s.size}:</span>
                              <button type="button" onClick={() => void setStock(p.id, v.color, s.size, s.stock - 1)} className="cursor-pointer px-1">-</button>
                              <span>{s.stock}</span>
                              <button type="button" onClick={() => void setStock(p.id, v.color, s.size, s.stock + 1)} className="cursor-pointer px-1">+</button>
                            </div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  )))}
                </tbody>
              </table>
            </div>
          )}

          {tab === "appointments" && (
            <div className="mt-6 overflow-x-auto border border-[var(--border)] bg-white">
              <table className="w-full text-left font-mono text-xs">
                <thead className="border-b border-[var(--border)] bg-[var(--surface)] text-[10px] uppercase">
                  <tr><th className="px-4 py-3">Patron</th><th className="px-4 py-3">Occasion</th><th className="px-4 py-3">Mode</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Status</th></tr>
                </thead>
                <tbody>
                  {overview.appointments.map((a) => (
                    <tr key={a.id} className="border-b border-[var(--border)]">
                      <td className="px-4 py-3 font-sans">{a.fullName}<div className="font-mono text-[10px] text-[var(--ink-muted)]">{a.email}</div></td>
                      <td className="px-4 py-3">{a.occasionType}</td>
                      <td className="px-4 py-3">{a.preferredMode}</td>
                      <td className="px-4 py-3">{a.preferredDate}</td>
                      <td className="px-4 py-3 uppercase">{a.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, Minus, Plus, Scissors, ShoppingBag, Tag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { apiRequest } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { OrderRecord } from "@/lib/types";

export function CartDrawer() {
  const {
    isCartOpen,
    closeCart,
    cart,
    cartLoading,
    currency,
    updateCartItem,
    removeCartItem,
    applyCoupon,
    removeCoupon,
    refreshCart,
    triggerCatalogRefresh,
    toast,
  } = useStore();

  const [step, setStep] = useState<"bag" | "checkout" | "confirmed">("bag");
  const [couponInput, setCouponInput] = useState("");
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
    paymentMethod: "COD" as "COD" | "SANDBOX_DEMO",
    notes: "",
  });

  useEffect(() => {
    if (!isCartOpen) {
      if (step === "confirmed") setStep("bag");
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isCartOpen, closeCart, step]);

  if (!isCartOpen) return null;

  const items = cart?.items ?? [];

  async function submitOrder(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await apiRequest<{ order: OrderRecord }>("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          paymentMethod: form.paymentMethod,
          customer: {
            fullName: form.fullName,
            email: form.email,
            phone: form.phone,
            addressLine1: form.addressLine1,
            addressLine2: form.addressLine2 || undefined,
            city: form.city,
            state: form.state,
            postalCode: form.postalCode,
            country: form.country,
          },
          notes: form.notes || undefined,
        }),
      });
      setOrder(res.order);
      setStep("confirmed");
      await refreshCart();
      triggerCatalogRefresh();
      toast(`Order ${res.order.orderNumber} placed`, "success");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Unable to place order.", "error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
      <div className="animate-fade-in absolute inset-0 bg-black/45 backdrop-blur-[2px]" onClick={closeCart} />

      <aside className="animate-drawer-right relative flex h-full w-full max-w-md flex-col bg-[var(--bg)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-white px-6 py-4">
          <div className="flex items-center gap-2">
            {step === "checkout" && (
              <button type="button" onClick={() => setStep("bag")} className="cursor-pointer p-0.5">
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <span className="font-mono text-[11px] tracking-[0.16em] uppercase">
              {step === "bag" && `Trousseau Bag (${cart?.itemCount ?? 0})`}
              {step === "checkout" && "Complete Order"}
              {step === "confirmed" && "Confirmed"}
            </span>
          </div>
          <button type="button" onClick={closeCart} className="cursor-pointer p-1">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="drawer-scroll flex-1 overflow-y-auto px-6 py-5">
          {step === "confirmed" && order ? (
            <div className="space-y-5 py-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-7 w-7 text-emerald-700" />
                <div>
                  <p className="font-mono text-[10px] uppercase text-[var(--zari)]">Atelier Order Reference</p>
                  <h3 className="font-mono text-xl font-semibold">{order.orderNumber}</h3>
                </div>
              </div>
              <p className="text-sm text-[var(--ink-muted)]">
                Your order and custom blouse tailoring notes have been saved to MongoDB.
              </p>
              <Link
                href={`/orders?orderNumber=${encodeURIComponent(order.orderNumber)}&email=${encodeURIComponent(order.customer.email)}`}
                onClick={closeCart}
                className="flex w-full items-center justify-center bg-[var(--accent)] py-3.5 font-mono text-[11px] tracking-[0.14em] uppercase text-white"
              >
                Track Order &amp; Tailoring Stage
              </Link>
            </div>
          ) : step === "checkout" ? (
            <form id="vastra-checkout-form" onSubmit={submitOrder} className="space-y-3">
              <input required placeholder="Full Name *" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="h-10 w-full border border-[var(--border)] bg-white px-3 text-sm" />
              <div className="grid grid-cols-2 gap-2.5">
                <input required type="email" placeholder="Email *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="h-10 border border-[var(--border)] bg-white px-3 text-sm" />
                <input required placeholder="Phone *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="h-10 border border-[var(--border)] bg-white px-3 text-sm" />
              </div>
              <input required placeholder="Address Line 1 *" value={form.addressLine1} onChange={(e) => setForm({ ...form, addressLine1: e.target.value })} className="h-10 w-full border border-[var(--border)] bg-white px-3 text-sm" />
              <div className="grid grid-cols-2 gap-2.5">
                <input required placeholder="City *" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="h-10 border border-[var(--border)] bg-white px-3 text-sm" />
                <input required placeholder="State *" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="h-10 border border-[var(--border)] bg-white px-3 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <input required placeholder="PIN Code *" value={form.postalCode} onChange={(e) => setForm({ ...form, postalCode: e.target.value })} className="h-10 border border-[var(--border)] bg-white px-3 text-sm" />
                <select value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value as "COD" | "SANDBOX_DEMO" })} className="h-10 border border-[var(--border)] bg-white px-2.5 text-xs">
                  <option value="COD">Cash on Delivery</option>
                  <option value="SANDBOX_DEMO">Demo Confirm</option>
                </select>
              </div>
              <textarea rows={2} placeholder="Delivery / gift wrapping note" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full border border-[var(--border)] bg-white p-3 text-xs" />
            </form>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-20 text-center">
              <ShoppingBag className="h-10 w-10 text-[#c9bca9]" strokeWidth={1.2} />
              <p className="mt-4 font-display text-2xl">Your trousseau bag is empty</p>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">Explore heirloom weaves &amp; bespoke tailoring.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.itemId} className="border-b border-[var(--border)] pb-4">
                  <div className="flex gap-3.5">
                    <img src={item.imageUrl} alt={item.name} className="h-24 w-20 shrink-0 border border-[var(--border)] object-cover object-top" />
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-display text-lg font-medium leading-tight">{item.name}</p>
                          <p className="mt-0.5 font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                            {item.color} · {item.size}
                          </p>
                        </div>
                        <p className="font-mono text-xs tabular-nums">{formatPrice(item.lineTotalInr, currency)}</p>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center border border-[var(--border)] bg-white">
                          <button type="button" onClick={() => void updateCartItem(item.itemId, item.quantity - 1)} className="flex h-7 w-7 cursor-pointer items-center justify-center">
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center font-mono text-[11px]">{item.quantity}</span>
                          <button type="button" onClick={() => void updateCartItem(item.itemId, item.quantity + 1)} className="flex h-7 w-7 cursor-pointer items-center justify-center">
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button type="button" onClick={() => void removeCartItem(item.itemId)} className="cursor-pointer p-1 text-neutral-400 hover:text-[var(--accent)]">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Show attached custom tailoring card */}
                  {item.tailoring &&
                    (item.tailoring.tailoringMode === "custom_blouse" || item.tailoring.addFallPico || item.tailoring.fitNotes) && (
                      <div className="mt-3 border border-[var(--border)] bg-white p-2.5 font-mono text-[10px] text-[var(--ink-muted)]">
                        <p className="flex items-center gap-1 font-medium uppercase text-[var(--accent)]">
                          <Scissors className="h-3 w-3" />
                          {item.tailoring.tailoringMode === "custom_blouse" ? "Custom Blouse Specs" : "Tailoring Notes"}
                          {item.tailoringFeeInr > 0 && ` (+${formatPrice(item.tailoringFeeInr, currency)})`}
                        </p>
                        {item.tailoring.tailoringMode === "custom_blouse" && (
                          <p className="mt-1">
                            {item.tailoring.frontNeckline} / {item.tailoring.backNeckline} · {item.tailoring.sleeveStyle}
                            {item.tailoring.bustInches ? ` · Bust ${item.tailoring.bustInches}"` : ""}
                            {item.tailoring.waistInches ? ` / Waist ${item.tailoring.waistInches}"` : ""}
                          </p>
                        )}
                        {item.tailoring.addFallPico && <p className="mt-0.5">+ Hand-stitched Fall &amp; Pico</p>}
                        {item.tailoring.fitNotes && <p className="mt-0.5 italic">&ldquo;{item.tailoring.fitNotes}&rdquo;</p>}
                      </div>
                    )}
                </div>
              ))}

              {/* Coupon */}
              {cart?.coupon ? (
                <div className="flex items-center justify-between border border-emerald-200 bg-emerald-50 px-3 py-2 font-mono text-[10px] text-emerald-800">
                  <span className="flex items-center gap-1.5">
                    <Tag className="h-3 w-3" /> {cart.coupon.code} (-{formatPrice(cart.discountInr, currency)})
                  </span>
                  <button type="button" onClick={() => void removeCoupon()} className="cursor-pointer underline">Remove</button>
                </div>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!couponInput.trim()) return;
                    const r = await applyCoupon(couponInput.trim());
                    if (r.ok) setCouponInput("");
                  }}
                  className="flex gap-2"
                >
                  <input
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Promo code (FESTIVE10)"
                    className="h-9 flex-1 border border-[var(--border)] bg-white px-3 font-mono text-[11px] uppercase placeholder:normal-case"
                  />
                  <button type="submit" disabled={cartLoading} className="cursor-pointer border border-[var(--ink)] px-3 font-mono text-[10px] uppercase">
                    Apply
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        {items.length > 0 && step !== "confirmed" && cart && (
          <div className="border-t border-[var(--border)] bg-white px-6 py-5">
            <div className="space-y-1 font-mono text-[11px]">
              <div className="flex justify-between text-[var(--ink-muted)]">
                <span>Garments</span>
                <span>{formatPrice(cart.subtotalInr, currency)}</span>
              </div>
              {cart.tailoringTotalInr > 0 && (
                <div className="flex justify-between text-[var(--accent)]">
                  <span>Custom Tailoring</span>
                  <span>{formatPrice(cart.tailoringTotalInr, currency)}</span>
                </div>
              )}
              {cart.discountInr > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount</span>
                  <span>-{formatPrice(cart.discountInr, currency)}</span>
                </div>
              )}
              <div className="flex justify-between text-[var(--ink-muted)]">
                <span>Shipping</span>
                <span>{cart.shippingInr === 0 ? "FREE" : formatPrice(cart.shippingInr, currency)}</span>
              </div>
              <div className="flex justify-between border-t border-[var(--border)] pt-2 text-sm font-semibold">
                <span>Total</span>
                <span>{formatPrice(cart.totalInr, currency)}</span>
              </div>
            </div>

            {step === "bag" ? (
              <button type="button" onClick={() => setStep("checkout")} className="mt-4 w-full cursor-pointer bg-[var(--accent)] py-4 font-mono text-[11px] tracking-[0.16em] uppercase text-white">
                Proceed to Checkout
              </button>
            ) : (
              <button type="submit" form="vastra-checkout-form" disabled={submitting} className="mt-4 w-full cursor-pointer bg-[var(--accent)] py-4 font-mono text-[11px] tracking-[0.16em] uppercase text-white">
                {submitting ? "Placing Order..." : `Confirm Order — ${formatPrice(cart.totalInr, currency)}`}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}

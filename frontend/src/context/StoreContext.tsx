"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { apiRequest, ApiError, setStoredSessionId } from "@/lib/api";
import type { CartSummary, CurrencyCode, CustomTailoringSpec, ProductRecord } from "@/lib/types";
import type { EthnicChartTab } from "@/lib/format";

export interface ToastMessage {
  id: number;
  message: string;
  tone: "default" | "error" | "success";
}

interface StoreContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  cart: CartSummary | null;
  cartLoading: boolean;
  refreshCart: () => Promise<void>;
  addToCart: (input: {
    productSlug: string;
    color: string;
    size: string;
    quantity?: number;
    tailoring?: CustomTailoringSpec;
    openDrawer?: boolean;
  }) => Promise<boolean>;
  updateCartItem: (itemId: string, quantity: number) => Promise<void>;
  removeCartItem: (itemId: string) => Promise<void>;
  applyCoupon: (code: string) => Promise<{ ok: boolean }>;
  removeCoupon: () => Promise<void>;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  quickViewProduct: ProductRecord | null;
  openQuickView: (productOrSlug: ProductRecord | string) => Promise<void>;
  closeQuickView: () => void;
  sizeGuideTab: EthnicChartTab | null;
  openSizeGuide: (tab?: EthnicChartTab) => void;
  closeSizeGuide: () => void;
  catalogRefreshTick: number;
  triggerCatalogRefresh: () => void;
  toast: (message: string, tone?: ToastMessage["tone"]) => void;
  toasts: ToastMessage[];
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("INR");
  const [cart, setCart] = useState<CartSummary | null>(null);
  const [cartLoading, setCartLoading] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductRecord | null>(null);
  const [sizeGuideTab, setSizeGuideTab] = useState<EthnicChartTab | null>(null);
  const [catalogRefreshTick, setCatalogRefreshTick] = useState(0);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const counter = useRef(0);

  const toast = useCallback((message: string, tone: ToastMessage["tone"] = "default") => {
    const id = ++counter.current;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3400);
  }, []);

  const setCurrency = useCallback((code: CurrencyCode) => {
    setCurrencyState(code);
    if (typeof window !== "undefined") window.localStorage.setItem("vastra_currency", code);
  }, []);

  const refreshCart = useCallback(async () => {
    setCartLoading(true);
    try {
      const data = await apiRequest<CartSummary>("/api/cart");
      if (data.sessionId) setStoredSessionId(data.sessionId);
      setCart(data);
    } catch {
      // Handled gracefully when Spring Boot backend is not started yet
    } finally {
      setCartLoading(false);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem("vastra_currency");
      if (saved === "INR" || saved === "USD") setCurrencyState(saved);
    }
    void refreshCart();
  }, [refreshCart]);

  const addToCart = useCallback(
    async ({
      productSlug,
      color,
      size,
      quantity = 1,
      tailoring,
      openDrawer = true,
    }: {
      productSlug: string;
      color: string;
      size: string;
      quantity?: number;
      tailoring?: CustomTailoringSpec;
      openDrawer?: boolean;
    }) => {
      try {
        setCartLoading(true);
        const data = await apiRequest<CartSummary>("/api/cart/items", {
          method: "POST",
          body: JSON.stringify({ productSlug, color, size, quantity, tailoring }),
        });
        if (data.sessionId) setStoredSessionId(data.sessionId);
        setCart(data);
        if (openDrawer) {
          setQuickViewProduct(null);
          setIsCartOpen(true);
        } else {
          toast("Added to trousseau bag", "success");
        }
        return true;
      } catch (err) {
        toast(err instanceof ApiError ? err.message : "Could not add garment to bag.", "error");
        return false;
      } finally {
        setCartLoading(false);
      }
    },
    [toast]
  );

  const updateCartItem = useCallback(
    async (itemId: string, quantity: number) => {
      try {
        setCartLoading(true);
        const data = await apiRequest<CartSummary>(`/api/cart/items/${itemId}`, {
          method: "PATCH",
          body: JSON.stringify({ quantity }),
        });
        setCart(data);
      } catch (err) {
        toast(err instanceof Error ? err.message : "Could not update quantity.", "error");
      } finally {
        setCartLoading(false);
      }
    },
    [toast]
  );

  const removeCartItem = useCallback(
    async (itemId: string) => {
      try {
        setCartLoading(true);
        const data = await apiRequest<CartSummary>(`/api/cart/items/${itemId}`, {
          method: "DELETE",
        });
        setCart(data);
      } catch (err) {
        toast(err instanceof Error ? err.message : "Could not remove garment.", "error");
      } finally {
        setCartLoading(false);
      }
    },
    [toast]
  );

  const applyCoupon = useCallback(
    async (code: string) => {
      try {
        setCartLoading(true);
        const data = await apiRequest<CartSummary>("/api/cart/coupon", {
          method: "POST",
          body: JSON.stringify({ code }),
        });
        setCart(data);
        toast(`Applied ${code.toUpperCase()}`, "success");
        return { ok: true };
      } catch (err) {
        toast(err instanceof Error ? err.message : "Invalid code.", "error");
        return { ok: false };
      } finally {
        setCartLoading(false);
      }
    },
    [toast]
  );

  const removeCoupon = useCallback(async () => {
    try {
      setCartLoading(true);
      const data = await apiRequest<CartSummary>("/api/cart/coupon", { method: "DELETE" });
      setCart(data);
    } catch (err) {
      toast(err instanceof Error ? err.message : "Could not remove code.", "error");
    } finally {
      setCartLoading(false);
    }
  }, [toast]);

  const openQuickView = useCallback(
    async (productOrSlug: ProductRecord | string) => {
      if (typeof productOrSlug !== "string") {
        setQuickViewProduct(productOrSlug);
        return;
      }
      try {
        const res = await apiRequest<{ product: ProductRecord }>(`/api/products/${productOrSlug}`);
        setQuickViewProduct(res.product);
      } catch (err) {
        toast(err instanceof Error ? err.message : "Could not load garment details.", "error");
      }
    },
    [toast]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      currency,
      setCurrency,
      cart,
      cartLoading,
      refreshCart,
      addToCart,
      updateCartItem,
      removeCartItem,
      applyCoupon,
      removeCoupon,
      isCartOpen,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      quickViewProduct,
      openQuickView,
      closeQuickView: () => setQuickViewProduct(null),
      sizeGuideTab,
      openSizeGuide: (tab = "Blouses") => setSizeGuideTab(tab),
      closeSizeGuide: () => setSizeGuideTab(null),
      catalogRefreshTick,
      triggerCatalogRefresh: () => setCatalogRefreshTick((v) => v + 1),
      toast,
      toasts,
    }),
    [
      currency,
      setCurrency,
      cart,
      cartLoading,
      refreshCart,
      addToCart,
      updateCartItem,
      removeCartItem,
      applyCoupon,
      removeCoupon,
      isCartOpen,
      quickViewProduct,
      openQuickView,
      sizeGuideTab,
      catalogRefreshTick,
      toast,
      toasts,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider.");
  return ctx;
}

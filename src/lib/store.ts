"use client";

import { useSyncExternalStore } from "react";
import { INITIAL_ORDERS, INITIAL_PRODUCTS } from "./catalog";
import { FLAT_SHIPPING_COST, FREE_SHIPPING_THRESHOLD, PROMO_CODE, PROMO_RATE } from "./i18n";
import type { DemoOrder, Locale, PaymentMethodId, Product, StoreState } from "./types";

const STORAGE_KEY = "nocturne_atelier_state_v1";
const SCHEMA_VERSION = 1;

function cloneInitialState(locale: Locale = "en"): StoreState {
  return {
    version: SCHEMA_VERSION,
    locale,
    products: INITIAL_PRODUCTS.map((p) => ({
      ...p,
      name: { ...p.name },
      subtitle: { ...p.subtitle },
      description: { ...p.description },
      edition: { ...p.edition },
      materialLabel: { ...p.materialLabel },
      craftNotes: { ...p.craftNotes },
      ritualNotes: { ...p.ritualNotes },
      shippingNotes: { ...p.shippingNotes },
      variants: { ...p.variants },
      lookIndexPin: p.lookIndexPin
        ? { ...p.lookIndexPin, label: { ...p.lookIndexPin.label } }
        : undefined,
    })),
    cart: [],
    wishlist: ["noc-obsidian-lantern"],
    orders: INITIAL_ORDERS.map((o) => ({
      ...o,
      items: o.items.map((item) => ({ ...item, name: { ...item.name } })),
    })),
  };
}

const SERVER_SNAPSHOT: StoreState = cloneInitialState("en");

let cachedSnapshot: StoreState = SERVER_SNAPSHOT;
let hydratedFromStorage = false;
const listeners = new Set<() => void>();

function isValidStoreState(raw: unknown): raw is StoreState {
  if (!raw || typeof raw !== "object") return false;
  const candidate = raw as Partial<StoreState>;
  return (
    candidate.version === SCHEMA_VERSION &&
    (candidate.locale === "en" || candidate.locale === "de") &&
    Array.isArray(candidate.products) &&
    Array.isArray(candidate.cart) &&
    Array.isArray(candidate.wishlist) &&
    Array.isArray(candidate.orders)
  );
}

function readFromStorage(): StoreState {
  if (typeof window === "undefined") {
    return SERVER_SNAPSHOT;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = cloneInitialState("en");
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    const parsed: unknown = JSON.parse(raw);
    if (isValidStoreState(parsed)) {
      return parsed;
    }
  } catch {
    // Fallback to initial state if storage is blocked or corrupted
  }
  return cloneInitialState("en");
}

function ensureHydrated(): StoreState {
  if (typeof window === "undefined") {
    return SERVER_SNAPSHOT;
  }
  if (!hydratedFromStorage) {
    cachedSnapshot = readFromStorage();
    hydratedFromStorage = true;
  }
  return cachedSnapshot;
}

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function commitState(next: StoreState) {
  cachedSnapshot = next;
  hydratedFromStorage = true;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors gracefully
    }
  }
  emitChange();
}

function subscribe(callback: () => void): () => void {
  listeners.add(callback);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cachedSnapshot = readFromStorage();
      hydratedFromStorage = true;
      emitChange();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function getSnapshot(): StoreState {
  return ensureHydrated();
}

function getServerSnapshot(): StoreState {
  return SERVER_SNAPSHOT;
}

export function useNocturneStore(): StoreState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function getProductTotalStock(product: Product): number {
  return Object.values(product.variants).reduce((sum, qty) => sum + Math.max(0, qty), 0);
}

export const nocturneActions = {
  setLocale(locale: Locale) {
    const prev = ensureHydrated();
    if (prev.locale === locale) return;
    commitState({ ...prev, locale });
  },

  toggleLocale() {
    const prev = ensureHydrated();
    commitState({ ...prev, locale: prev.locale === "en" ? "de" : "en" });
  },

  addToCart(productId: string, variant: string, quantity = 1): boolean {
    const prev = ensureHydrated();
    const product = prev.products.find((p) => p.id === productId);
    if (!product) return false;
    const available = product.variants[variant] ?? 0;
    if (available <= 0) return false;

    const existing = prev.cart.find(
      (item) => item.productId === productId && item.variant === variant
    );
    const nextQty = Math.min(available, (existing?.quantity ?? 0) + quantity);

    const nextCart = existing
      ? prev.cart.map((item) =>
          item.productId === productId && item.variant === variant
            ? { ...item, quantity: nextQty }
            : item
        )
      : [...prev.cart, { productId, variant, quantity: nextQty }];

    commitState({ ...prev, cart: nextCart });
    return true;
  },

  updateCartQuantity(productId: string, variant: string, quantity: number) {
    const prev = ensureHydrated();
    const product = prev.products.find((p) => p.id === productId);
    const maxStock = product ? (product.variants[variant] ?? 0) : 0;

    if (quantity <= 0 || maxStock <= 0) {
      commitState({
        ...prev,
        cart: prev.cart.filter(
          (item) => !(item.productId === productId && item.variant === variant)
        ),
      });
      return;
    }

    const clamped = Math.min(maxStock, quantity);
    commitState({
      ...prev,
      cart: prev.cart.map((item) =>
        item.productId === productId && item.variant === variant
          ? { ...item, quantity: clamped }
          : item
      ),
    });
  },

  removeFromCart(productId: string, variant: string) {
    const prev = ensureHydrated();
    commitState({
      ...prev,
      cart: prev.cart.filter(
        (item) => !(item.productId === productId && item.variant === variant)
      ),
    });
  },

  toggleWishlist(productId: string) {
    const prev = ensureHydrated();
    const exists = prev.wishlist.includes(productId);
    commitState({
      ...prev,
      wishlist: exists
        ? prev.wishlist.filter((id) => id !== productId)
        : [...prev.wishlist, productId],
    });
  },

  placeDemoOrder(params: {
    customerName: string;
    customerEmail: string;
    city: string;
    postalCode: string;
    paymentMethod: PaymentMethodId;
    promoCode: string | null;
    giftWrap: boolean;
  }): DemoOrder | null {
    const prev = ensureHydrated();
    if (prev.cart.length === 0) return null;

    const orderItems: DemoOrder["items"] = [];
    const nextProducts = prev.products.map((product) => {
      const matchingLines = prev.cart.filter((c) => c.productId === product.id);
      if (matchingLines.length === 0) return product;
      const nextVariants = { ...product.variants };
      for (const line of matchingLines) {
        const available = nextVariants[line.variant] ?? 0;
        const billedQty = Math.min(available, line.quantity);
        if (billedQty > 0) {
          nextVariants[line.variant] = Math.max(0, available - billedQty);
          orderItems.push({
            productId: product.id,
            sku: product.sku,
            name: { ...product.name },
            variant: line.variant,
            quantity: billedQty,
            unitPrice: product.price,
            image: product.image,
          });
        }
      }
      return { ...product, variants: nextVariants };
    });

    if (orderItems.length === 0) return null;

    const subtotal = orderItems.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );
    const normalizedCode = params.promoCode?.trim().toUpperCase() || null;
    const isPromoValid = normalizedCode === PROMO_CODE;
    const discountAmount = isPromoValid
      ? Math.round(subtotal * PROMO_RATE * 100) / 100
      : 0;
    const discountedSubtotal = Math.max(0, subtotal - discountAmount);
    const shippingCost =
      params.paymentMethod === "click-collect" ||
      discountedSubtotal >= FREE_SHIPPING_THRESHOLD
        ? 0
        : FLAT_SHIPPING_COST;
    const total = Math.round((discountedSubtotal + shippingCost) * 100) / 100;

    const randomNum = Math.floor(1000 + Math.random() * 8999);
    const order: DemoOrder = {
      id: `NOC-DEMO-${randomNum}`,
      createdAt: new Date().toISOString(),
      locale: prev.locale,
      customerName: params.customerName.trim(),
      customerEmail: params.customerEmail.trim(),
      city: params.city.trim(),
      postalCode: params.postalCode.trim(),
      paymentMethod: params.paymentMethod,
      items: orderItems,
      subtotal,
      discountCode: isPromoValid ? PROMO_CODE : null,
      discountAmount,
      giftWrap: params.giftWrap,
      shippingCost,
      total,
      status: "confirmed-demo",
    };

    commitState({
      ...prev,
      products: nextProducts,
      cart: [],
      orders: [order, ...prev.orders],
    });

    return order;
  },

  updateProductPrice(productId: string, price: number) {
    const prev = ensureHydrated();
    const clean = Number.isFinite(price) && price >= 0 ? Math.round(price * 100) / 100 : 0;
    commitState({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId ? { ...p, price: clean } : p
      ),
    });
  },

  updateVariantStock(productId: string, variant: string, stock: number) {
    const prev = ensureHydrated();
    const cleanStock = Math.max(0, Math.min(999, Math.floor(stock)));
    const nextProducts = prev.products.map((p) =>
      p.id === productId
        ? { ...p, variants: { ...p.variants, [variant]: cleanStock } }
        : p
    );
    const nextCart = prev.cart
      .map((line) => {
        if (line.productId === productId && line.variant === variant) {
          return { ...line, quantity: Math.min(line.quantity, cleanStock) };
        }
        return line;
      })
      .filter((line) => line.quantity > 0);

    commitState({ ...prev, products: nextProducts, cart: nextCart });
  },

  upsertProduct(product: Product) {
    const prev = ensureHydrated();
    const exists = prev.products.some((p) => p.id === product.id);
    const nextProducts = exists
      ? prev.products.map((p) => (p.id === product.id ? product : p))
      : [product, ...prev.products];
    commitState({ ...prev, products: nextProducts });
  },

  deleteProduct(productId: string) {
    const prev = ensureHydrated();
    commitState({
      ...prev,
      products: prev.products.filter((p) => p.id !== productId),
      cart: prev.cart.filter((item) => item.productId !== productId),
      wishlist: prev.wishlist.filter((id) => id !== productId),
    });
  },

  resetDemoData() {
    const prev = ensureHydrated();
    commitState(cloneInitialState(prev.locale));
  },
};

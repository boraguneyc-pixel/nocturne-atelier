"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

interface UIContextValue {
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  editionGuideOpen: boolean;
  openEditionGuide: () => void;
  closeEditionGuide: () => void;
  quickViewProductId: string | null;
  openQuickView: (productId: string) => void;
  closeQuickView: () => void;
  savedOnly: boolean;
  setSavedOnly: (value: boolean) => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [editionGuideOpen, setEditionGuideOpen] = useState(false);
  const [quickViewProductId, setQuickViewProductId] = useState<string | null>(null);
  const [savedOnly, setSavedOnly] = useState(false);

  const openCart = useCallback(() => {
    setQuickViewProductId(null);
    setEditionGuideOpen(false);
    setCartOpen(true);
  }, []);

  const closeCart = useCallback(() => setCartOpen(false), []);

  const openEditionGuide = useCallback(() => {
    setCartOpen(false);
    setEditionGuideOpen(true);
  }, []);

  const closeEditionGuide = useCallback(() => setEditionGuideOpen(false), []);

  const openQuickView = useCallback((productId: string) => {
    setCartOpen(false);
    setEditionGuideOpen(false);
    setQuickViewProductId(productId);
  }, []);

  const closeQuickView = useCallback(() => setQuickViewProductId(null), []);

  return (
    <UIContext.Provider
      value={{
        cartOpen,
        openCart,
        closeCart,
        editionGuideOpen,
        openEditionGuide,
        closeEditionGuide,
        quickViewProductId,
        openQuickView,
        closeQuickView,
        savedOnly,
        setSavedOnly,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useAtelierUI(): UIContextValue {
  const ctx = useContext(UIContext);
  if (!ctx) {
    throw new Error("useAtelierUI must be used inside UIProvider");
  }
  return ctx;
}

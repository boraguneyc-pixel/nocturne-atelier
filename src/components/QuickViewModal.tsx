"use client";

import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Heart,
  Ruler,
  ShoppingBag,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CATEGORY_LABELS, DICTIONARY, formatCurrency } from "@/lib/i18n";
import { getProductTotalStock, nocturneActions, useNocturneStore } from "@/lib/store";
import type { Product } from "@/lib/types";
import { ProductAccordions } from "./ProductAccordions";
import { useAtelierUI } from "./UIContext";

function QuickViewContent({ product }: { product: Product }) {
  const store = useNocturneStore();
  const dict = DICTIONARY[store.locale];
  const { closeQuickView, openCart, openEditionGuide } = useAtelierUI();

  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [showVariantWarning, setShowVariantWarning] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuickView();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeQuickView]);

  const isSaved = store.wishlist.includes(product.id);
  const totalStock = getProductTotalStock(product);
  const variantEntries = Object.entries(product.variants);
  const selectedStock = selectedVariant ? (product.variants[selectedVariant] ?? 0) : null;

  const handleAddToBag = () => {
    if (!selectedVariant) {
      setShowVariantWarning(true);
      return;
    }
    const ok = nocturneActions.addToCart(product.id, selectedVariant, 1);
    if (ok) {
      setShowVariantWarning(false);
      setJustAdded(true);
      window.setTimeout(() => {
        setJustAdded(false);
      }, 1500);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name[store.locale]}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#07060A]/85 backdrop-blur-md"
        onClick={closeQuickView}
      />

      {/* Modal Frame */}
      <div className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border border-[#2A2438] bg-[#110F16] shadow-2xl md:grid md:grid-cols-2">
        {/* Dedicated Non-Overlapping Top-Right Close Button */}
        <button
          type="button"
          onClick={closeQuickView}
          aria-label={dict.nav.close}
          className="absolute right-3 top-3 z-30 flex h-9 w-9 cursor-pointer items-center justify-center border border-[#2A2438] bg-[#07060A]/90 text-[#F4EFE6] backdrop-blur-md transition-colors hover:border-[#FF5C1A] hover:text-[#FF5C1A]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Image Stage */}
        <div className="relative aspect-[4/3] w-full shrink-0 bg-[#07060A] md:aspect-auto md:h-full md:min-h-[540px]">
          <Image
            src={product.image}
            alt={product.name[store.locale]}
            fill
            sizes="(max-width: 768px) 100vw, 450px"
            className="object-cover"
          />
          <div className="absolute left-4 top-4 flex items-center gap-2">
            <span className="border border-[#2A2438] bg-[#07060A]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#A49BB5] backdrop-blur-md">
              {product.figureCode}
            </span>
            {product.isLimited && (
              <span className="border border-[#8B5CF6]/60 bg-[#8B5CF6]/20 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#E9DFFF] backdrop-blur-md">
                {dict.product.limitedBadge}
              </span>
            )}
          </div>
        </div>

        {/* Right Scrollable Dossier */}
        <div className="flex flex-1 flex-col overflow-y-auto p-5 pt-6 sm:p-7 md:pr-12">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#A49BB5]">
            <span>{CATEGORY_LABELS[product.category][store.locale].toUpperCase()}</span>
            <span>·</span>
            <span>{product.sku}</span>
          </div>

          <h2 className="mt-2 pr-6 font-display text-2xl leading-snug tracking-[0.06em] text-[#F4EFE6]">
            {product.name[store.locale]}
          </h2>

          <p className="mt-1 text-xs text-[#A49BB5]">{product.subtitle[store.locale]}</p>

          <div className="mt-4 flex items-baseline justify-between border-y border-[#2A2438] py-3">
            <span className="font-mono-tabular text-xl text-[#F4EFE6]">
              {formatCurrency(product.price, store.locale)}
            </span>
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#8B5CF6]">
              {product.edition[store.locale].toUpperCase()}
            </span>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#A49BB5]">
            {product.description[store.locale]}
          </p>

          {/* Variant Selector */}
          <div className="mt-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#F4EFE6]">
                {dict.product.selectVariant.toUpperCase()}
              </span>
              <button
                type="button"
                onClick={() => {
                  closeQuickView();
                  openEditionGuide();
                }}
                className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] tracking-[0.12em] text-[#A49BB5] underline decoration-[#52466B] underline-offset-4 hover:text-[#FF5C1A]"
              >
                <Ruler className="h-3 w-3" />
                <span>{dict.product.editionGuideLink}</span>
              </button>
            </div>

            <div className="mt-2.5 flex flex-wrap gap-2">
              {variantEntries.map(([variant, stock]) => {
                const out = stock <= 0;
                const active = selectedVariant === variant;
                return (
                  <button
                    key={variant}
                    type="button"
                    disabled={out}
                    onClick={() => {
                      setSelectedVariant(variant);
                      setShowVariantWarning(false);
                    }}
                    className={`min-w-[68px] border px-3 py-2 font-mono text-xs tracking-[0.1em] transition-colors ${
                      out
                        ? "cursor-not-allowed border-[#2A2438]/60 bg-[#07060A]/60 text-[#A49BB5]/35 line-through"
                        : active
                          ? "cursor-pointer border-[#FF5C1A] bg-[#FF5C1A]/15 text-[#FF5C1A]"
                          : "cursor-pointer border-[#2A2438] bg-[#191622]/60 text-[#F4EFE6] hover:border-[#52466B]"
                    }`}
                  >
                    {variant}
                  </button>
                );
              })}
            </div>

            {selectedVariant && selectedStock !== null && (
              <p className="mt-2 font-mono-tabular text-[11px] text-[#A49BB5]">
                <span className="text-[#FF5C1A]">{selectedStock}</span>{" "}
                {dict.product.leftInStock}
              </p>
            )}

            {showVariantWarning && (
              <div
                role="alert"
                className="mt-3 flex items-center gap-2 border border-[#DC2626]/60 bg-[#DC2626]/15 px-3 py-2 text-xs text-[#F4EFE6]"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-[#DC2626]" />
                <span>{dict.product.selectVariantWarn}</span>
              </div>
            )}
          </div>

          {/* Primary Actions */}
          <div className="mt-5 flex items-center gap-2.5">
            <button
              type="button"
              disabled={totalStock === 0}
              onClick={handleAddToBag}
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 bg-[#FF5C1A] px-5 py-3 font-mono text-xs font-medium tracking-[0.18em] text-[#07060A] transition-colors hover:bg-[#ff7238] disabled:cursor-not-allowed disabled:bg-[#2A2438] disabled:text-[#A49BB5]"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>{dict.product.addedToBag.toUpperCase()}</span>
                </>
              ) : totalStock === 0 ? (
                <span>{dict.product.soldOut.toUpperCase()}</span>
              ) : (
                <>
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>{dict.product.addToBag.toUpperCase()}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => nocturneActions.toggleWishlist(product.id)}
              aria-label={isSaved ? dict.product.savedPiece : dict.product.savePiece}
              aria-pressed={isSaved}
              className="flex h-[42px] w-[42px] shrink-0 cursor-pointer items-center justify-center border border-[#2A2438] bg-[#191622] text-[#F4EFE6] transition-colors hover:border-[#52466B]"
            >
              <Heart
                className={`h-4 w-4 ${
                  isSaved ? "fill-[#FF5C1A] text-[#FF5C1A]" : "text-[#A49BB5]"
                }`}
              />
            </button>
          </div>

          {justAdded && (
            <button
              type="button"
              onClick={() => {
                closeQuickView();
                openCart();
              }}
              className="mt-2.5 w-full cursor-pointer border border-[#FF5C1A]/60 bg-[#FF5C1A]/10 py-2 font-mono text-[11px] tracking-[0.16em] text-[#FF5C1A] transition-colors hover:bg-[#FF5C1A]/20"
            >
              {dict.cart.title} ↗
            </button>
          )}

          {/* Specs Mini Grid */}
          <div className="mt-5 grid grid-cols-2 gap-2 border border-[#2A2438] bg-[#0B0910] p-3 text-[11px]">
            <div>
              <p className="font-mono text-[9px] tracking-[0.16em] text-[#A49BB5]">
                {dict.product.materialLabel}
              </p>
              <p className="mt-0.5 text-[#F4EFE6]">{product.materialLabel[store.locale]}</p>
            </div>
            <div>
              <p className="font-mono text-[9px] tracking-[0.16em] text-[#A49BB5]">
                {dict.product.dimensionsLabel}
              </p>
              <p className="mt-0.5 font-mono-tabular text-[#F4EFE6]">{product.dimensions}</p>
            </div>
          </div>

          {/* 3 Collapsible Accordions */}
          <div className="mt-5">
            <ProductAccordions product={product} locale={store.locale} />
          </div>

          {/* Full Dossier Link */}
          <div className="mt-5 pt-1">
            <Link
              href={`/product/${product.id}`}
              onClick={closeQuickView}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] text-[#A49BB5] transition-colors hover:text-[#F4EFE6]"
            >
              <span>{dict.product.viewFullPage.toUpperCase()}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#FF5C1A]" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function QuickViewModal() {
  const store = useNocturneStore();
  const { quickViewProductId } = useAtelierUI();
  const product = store.products.find((p) => p.id === quickViewProductId) ?? null;

  if (!product) return null;
  return <QuickViewContent key={product.id} product={product} />;
}

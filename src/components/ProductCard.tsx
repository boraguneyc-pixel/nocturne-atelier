"use client";

import { Check, Eye, Heart, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CATEGORY_LABELS, DICTIONARY, formatCurrency } from "@/lib/i18n";
import { getProductTotalStock, nocturneActions, useNocturneStore } from "@/lib/store";
import type { Product } from "@/lib/types";
import { useAtelierUI } from "./UIContext";

interface ProductCardProps {
  product: Product;
  featuredWide?: boolean;
}

export function ProductCard({ product, featuredWide = false }: ProductCardProps) {
  const store = useNocturneStore();
  const dict = DICTIONARY[store.locale];
  const { openQuickView } = useAtelierUI();
  const [recentlyAddedVariant, setRecentlyAddedVariant] = useState<string | null>(null);

  const isSaved = store.wishlist.includes(product.id);
  const totalStock = getProductTotalStock(product);
  const isSoldOut = totalStock === 0;
  const variantEntries = Object.entries(product.variants);

  const handleQuickAdd = (variant: string) => {
    const ok = nocturneActions.addToCart(product.id, variant, 1);
    if (ok) {
      setRecentlyAddedVariant(variant);
      window.setTimeout(() => {
        setRecentlyAddedVariant((cur) => (cur === variant ? null : cur));
      }, 1300);
    }
  };

  return (
    <article className="group flex flex-col">
      {/* Frameless 3:4 Studio Image Stage */}
      <div
        className={`relative overflow-hidden bg-[#110F16] ${
          featuredWide ? "aspect-[3/4] sm:aspect-[4/5]" : "aspect-[3/4]"
        }`}
      >
        <Link
          href={`/product/${product.id}`}
          className="block h-full w-full focus:outline-none"
          aria-label={product.name[store.locale]}
        >
          <Image
            src={product.image}
            alt={product.name[store.locale]}
            fill
            sizes={
              featuredWide
                ? "(max-width: 640px) 100vw, 45vw"
                : "(max-width: 640px) 100vw, (max-width: 1280px) 42vw, 28vw"
            }
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        {/* Top-Left Figure Code + Atmospheric Edition Badge */}
        <div className="pointer-events-none absolute left-3 top-3 z-10 flex flex-wrap items-center gap-1.5">
          <span className="border border-[#2A2438]/90 bg-[#07060A]/80 px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] text-[#A49BB5] backdrop-blur-md">
            {product.figureCode}
          </span>
          {isSoldOut ? (
            <span className="border border-[#DC2626]/60 bg-[#DC2626]/20 px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-[#F4EFE6] backdrop-blur-md">
              {dict.product.soldOut.toUpperCase()}
            </span>
          ) : product.isLimited ? (
            <span className="border border-[#8B5CF6]/55 bg-[#8B5CF6]/20 px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-[#E9DFFF] backdrop-blur-md">
              {dict.product.limitedBadge}
            </span>
          ) : null}
        </div>

        {/* Top-Right Wishlist Button */}
        <button
          type="button"
          onClick={() => nocturneActions.toggleWishlist(product.id)}
          aria-label={isSaved ? dict.product.savedPiece : dict.product.savePiece}
          aria-pressed={isSaved}
          className="absolute right-3 top-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center border border-[#2A2438]/80 bg-[#07060A]/75 text-[#A49BB5] backdrop-blur-md transition-colors hover:border-[#52466B] hover:text-[#F4EFE6]"
        >
          <Heart
            className={`h-3.5 w-3.5 ${
              isSaved ? "fill-[#FF5C1A] text-[#FF5C1A]" : "text-current"
            }`}
          />
        </button>

        {/* Quick-Add Variant Bar + Quick View Overlay (Always visible on mobile, hover/focus reveal on desktop) */}
        <div className="absolute inset-x-0 bottom-0 z-10 border-t border-[#2A2438]/90 bg-[#07060A]/88 p-2.5 backdrop-blur-md transition-all duration-300 lg:translate-y-2 lg:opacity-0 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#A49BB5]">
              {recentlyAddedVariant ? (
                <span className="inline-flex items-center gap-1 text-[#FF5C1A]">
                  <Check className="h-3 w-3" />
                  {dict.product.addedToBag} ({recentlyAddedVariant})
                </span>
              ) : (
                dict.product.quickAdd.toUpperCase()
              )}
            </span>

            <button
              type="button"
              onClick={() => openQuickView(product.id)}
              className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] tracking-[0.14em] text-[#F4EFE6] transition-colors hover:text-[#FF5C1A]"
            >
              <Eye className="h-3 w-3" />
              <span>{dict.product.quickView}</span>
            </button>
          </div>

          <div className="mt-2 flex flex-wrap gap-1.5">
            {variantEntries.map(([variant, stock]) => {
              const out = stock <= 0;
              const isJustAdded = recentlyAddedVariant === variant;
              return (
                <button
                  key={variant}
                  type="button"
                  disabled={out}
                  onClick={() => handleQuickAdd(variant)}
                  title={
                    out
                      ? `${variant} — ${dict.product.soldOut}`
                      : `${dict.product.quickAdd} ${variant} (${stock})`
                  }
                  className={`inline-flex items-center gap-1 border px-2 py-1 font-mono text-[10px] tracking-[0.08em] transition-colors ${
                    out
                      ? "cursor-not-allowed border-[#2A2438]/60 bg-[#110F16]/60 text-[#A49BB5]/40 line-through"
                      : isJustAdded
                        ? "cursor-pointer border-[#FF5C1A] bg-[#FF5C1A] text-[#07060A]"
                        : "cursor-pointer border-[#2A2438] bg-[#110F16] text-[#F4EFE6] hover:border-[#FF5C1A] hover:text-[#FF5C1A]"
                  }`}
                >
                  {!out && !isJustAdded && <Plus className="h-2.5 w-2.5 opacity-70" />}
                  <span>{variant}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2-Line Ultra-Clean Editorial Caption */}
      <div className="mt-3.5 flex flex-col gap-1">
        <div className="flex items-baseline justify-between gap-3">
          <Link
            href={`/product/${product.id}`}
            className="truncate text-[14px] font-medium tracking-[0.01em] text-[#F4EFE6] transition-colors hover:text-[#FF5C1A] sm:text-[15px]"
          >
            {product.name[store.locale]}
          </Link>
          <span className="shrink-0 font-mono-tabular text-sm text-[#F4EFE6]">
            {formatCurrency(product.price, store.locale)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 text-xs text-[#A49BB5]">
          <span className="truncate">
            {CATEGORY_LABELS[product.category][store.locale]} ·{" "}
            {product.edition[store.locale]}
          </span>
          <span className="shrink-0 font-mono text-[10px] tracking-[0.12em] text-[#A49BB5]/70">
            {product.sku}
          </span>
        </div>
      </div>
    </article>
  );
}

"use client";

import {
  AlertCircle,
  ArrowLeft,
  Check,
  Heart,
  Ruler,
  ShoppingBag,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { ProductAccordions } from "@/components/ProductAccordions";
import { ProductCard } from "@/components/ProductCard";
import { useAtelierUI } from "@/components/UIContext";
import { MATERIAL_SWATCHES } from "@/lib/catalog";
import { CATEGORY_LABELS, DICTIONARY, formatCurrency } from "@/lib/i18n";
import { getProductTotalStock, nocturneActions, useNocturneStore } from "@/lib/store";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const productId = typeof params?.id === "string" ? params.id : "";
  const store = useNocturneStore();
  const dict = DICTIONARY[store.locale];
  const { openCart, openEditionGuide } = useAtelierUI();

  const product = store.products.find((p) => p.id === productId);

  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [showVariantWarning, setShowVariantWarning] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  if (!product) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 pb-24 pt-36 text-center sm:px-6 lg:px-10">
        <p className="font-mono text-xs tracking-[0.2em] text-[#FF5C1A]">404 · ARCHIVE</p>
        <h1 className="mt-3 font-display text-3xl tracking-[0.08em] text-[#F4EFE6]">
          {dict.product.notFoundTitle}
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#A49BB5]">
          {dict.product.notFoundBody}
        </p>
        <Link
          href="/#collection"
          className="mt-8 inline-flex items-center gap-2 border border-[#FF5C1A] bg-[#FF5C1A]/15 px-6 py-3 font-mono text-xs tracking-[0.18em] text-[#FF5C1A] transition-colors hover:bg-[#FF5C1A] hover:text-[#07060A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{dict.product.backToCollection.toUpperCase()}</span>
        </Link>
      </div>
    );
  }

  const isSaved = store.wishlist.includes(product.id);
  const totalStock = getProductTotalStock(product);
  const variantEntries = Object.entries(product.variants);
  const activeVariant =
    selectedVariant && selectedVariant in product.variants ? selectedVariant : null;
  const activeStock = activeVariant ? (product.variants[activeVariant] ?? 0) : null;
  const swatchMeta = MATERIAL_SWATCHES.find((s) => s.id === product.material);

  const companionProducts = store.products
    .filter((p) => p.id !== product.id)
    .sort((a, b) =>
      a.category === product.category && b.category !== product.category ? -1 : 1
    )
    .slice(0, 3);

  const handleAddToBag = () => {
    if (!activeVariant) {
      setShowVariantWarning(true);
      return;
    }
    const ok = nocturneActions.addToCart(product.id, activeVariant, 1);
    if (ok) {
      setShowVariantWarning(false);
      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 1800);
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-10">
      {/* Breadcrumb Bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#2A2438] pb-4">
        <Link
          href="/#collection"
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#A49BB5] transition-colors hover:text-[#FF5C1A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{dict.product.backToCollection.toUpperCase()}</span>
        </Link>

        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#A49BB5]">
          <span>{CATEGORY_LABELS[product.category][store.locale].toUpperCase()}</span>
          <span>/</span>
          <span className="text-[#F4EFE6]">{product.sku}</span>
        </div>
      </div>

      {/* 60 / 40 Editorial Dossier Grid */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left 60% (7 cols): Monumental Studio Photography Stage */}
        <div className="space-y-4 lg:col-span-7">
          <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#2A2438] bg-[#110F16]">
            <Image
              src={product.image}
              alt={product.name[store.locale]}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            <div className="absolute left-4 top-4 flex items-center gap-2">
              <span className="border border-[#2A2438] bg-[#07060A]/85 px-3 py-1 font-mono text-[11px] tracking-[0.16em] text-[#A49BB5] backdrop-blur-md">
                {product.figureCode}
              </span>
              {product.isLimited && (
                <span className="border border-[#8B5CF6]/60 bg-[#8B5CF6]/20 px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-[#E9DFFF] backdrop-blur-md">
                  {dict.product.limitedBadge}
                </span>
              )}
            </div>
          </div>

          {/* Technical Archive Footer Strip under Image */}
          <div className="grid grid-cols-2 gap-3 border border-[#2A2438] bg-[#110F16] p-4 sm:grid-cols-4">
            <div>
              <p className="font-mono text-[9px] tracking-[0.18em] text-[#A49BB5]">
                {dict.product.skuLabel}
              </p>
              <p className="mt-1 font-mono-tabular text-xs text-[#F4EFE6]">
                {product.sku}
              </p>
            </div>
            <div>
              <p className="font-mono text-[9px] tracking-[0.18em] text-[#A49BB5]">
                {dict.product.editionLabel}
              </p>
              <p className="mt-1 text-xs text-[#E9DFFF]">{product.edition[store.locale]}</p>
            </div>
            <div className="col-span-2">
              <p className="font-mono text-[9px] tracking-[0.18em] text-[#A49BB5]">
                {dict.product.dimensionsLabel}
              </p>
              <p className="mt-1 font-mono-tabular text-xs text-[#F4EFE6]">
                {product.dimensions}
              </p>
            </div>
          </div>
        </div>

        {/* Right 40% (5 cols): Sticky Acquisition Panel */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-2.5">
              {swatchMeta && (
                <span
                  className="h-3.5 w-3.5 rounded-full border border-[#52466B]"
                  style={{ backgroundColor: swatchMeta.hex }}
                />
              )}
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#FF5C1A]">
                {CATEGORY_LABELS[product.category][store.locale].toUpperCase()} ·{" "}
                {product.figureCode}
              </span>
            </div>

            <h1 className="mt-3 font-display text-3xl leading-tight tracking-[0.06em] text-[#F4EFE6] sm:text-4xl">
              {product.name[store.locale]}
            </h1>

            <p className="mt-2 text-sm text-[#A49BB5]">{product.subtitle[store.locale]}</p>

            <div className="mt-5 flex items-baseline justify-between border-y border-[#2A2438] py-4">
              <span className="font-mono-tabular text-2xl text-[#F4EFE6]">
                {formatCurrency(product.price, store.locale)}
              </span>
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#8B5CF6]">
                {product.edition[store.locale].toUpperCase()}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#A49BB5]">
              {product.description[store.locale]}
            </p>

            {/* Material Specification Badge */}
            <div className="mt-5 border border-[#2A2438] bg-[#110F16] px-4 py-3">
              <p className="font-mono text-[9px] tracking-[0.18em] text-[#A49BB5]">
                {dict.product.materialLabel}
              </p>
              <p className="mt-1 text-xs text-[#F4EFE6]">
                {product.materialLabel[store.locale]}
              </p>
            </div>

            {/* Variant Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#F4EFE6]">
                  {dict.product.selectVariant.toUpperCase()}
                </span>
                <button
                  type="button"
                  onClick={openEditionGuide}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-[#A49BB5] underline decoration-[#52466B] underline-offset-4 hover:text-[#FF5C1A]"
                >
                  <Ruler className="h-3 w-3" />
                  <span>{dict.product.editionGuideLink}</span>
                </button>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {variantEntries.map(([variant, stock]) => {
                  const out = stock <= 0;
                  const active = activeVariant === variant;
                  return (
                    <button
                      key={variant}
                      type="button"
                      disabled={out}
                      onClick={() => {
                        setSelectedVariant(variant);
                        setShowVariantWarning(false);
                      }}
                      className={`min-w-[74px] border px-3.5 py-2.5 font-mono text-xs tracking-[0.1em] transition-colors ${
                        out
                          ? "cursor-not-allowed border-[#2A2438]/60 bg-[#110F16]/50 text-[#A49BB5]/35 line-through"
                          : active
                            ? "cursor-pointer border-[#FF5C1A] bg-[#FF5C1A]/15 text-[#FF5C1A]"
                            : "cursor-pointer border-[#2A2438] bg-[#110F16] text-[#F4EFE6] hover:border-[#52466B]"
                      }`}
                    >
                      {variant}
                    </button>
                  );
                })}
              </div>

              {activeVariant && activeStock !== null && (
                <p className="mt-2.5 font-mono-tabular text-xs text-[#A49BB5]">
                  <span className="text-[#FF5C1A]">{activeStock}</span>{" "}
                  {dict.product.leftInStock}
                </p>
              )}

              {showVariantWarning && (
                <div
                  role="alert"
                  className="mt-3 flex items-center gap-2 border border-[#DC2626]/60 bg-[#DC2626]/15 px-3.5 py-2.5 text-xs text-[#F4EFE6]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-[#DC2626]" />
                  <span>{dict.product.selectVariantWarn}</span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                disabled={totalStock === 0}
                onClick={handleAddToBag}
                className="flex flex-1 cursor-pointer items-center justify-center gap-2 bg-[#FF5C1A] px-6 py-3.5 font-mono text-xs font-medium tracking-[0.18em] text-[#07060A] transition-colors hover:bg-[#ff7238] disabled:cursor-not-allowed disabled:bg-[#2A2438] disabled:text-[#A49BB5]"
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
                    <ShoppingBag className="h-4 w-4" />
                    <span>{dict.product.addToBag.toUpperCase()}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => nocturneActions.toggleWishlist(product.id)}
                aria-label={isSaved ? dict.product.savedPiece : dict.product.savePiece}
                aria-pressed={isSaved}
                className="flex h-[46px] w-[46px] shrink-0 cursor-pointer items-center justify-center border border-[#2A2438] bg-[#110F16] text-[#F4EFE6] transition-colors hover:border-[#52466B]"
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
                onClick={openCart}
                className="mt-3 w-full cursor-pointer border border-[#FF5C1A]/60 bg-[#FF5C1A]/10 py-2.5 font-mono text-xs tracking-[0.16em] text-[#FF5C1A] transition-colors hover:bg-[#FF5C1A]/20"
              >
                {dict.cart.title} ↗
              </button>
            )}

            {/* 3 Collapsible Accordions */}
            <div className="mt-8">
              <ProductAccordions product={product} locale={store.locale} />
            </div>
          </div>
        </div>
      </div>

      {/* Companion Editions */}
      {companionProducts.length > 0 && (
        <section className="mt-20 border-t border-[#2A2438] pt-14">
          <div className="mb-8 flex items-baseline justify-between">
            <h2 className="font-display text-2xl tracking-[0.1em] text-[#F4EFE6]">
              {dict.product.relatedHeading}
            </h2>
            <Link
              href="/#collection"
              className="font-mono text-[11px] tracking-[0.16em] text-[#A49BB5] hover:text-[#FF5C1A]"
            >
              {dict.nav.collection} ↗
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {companionProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

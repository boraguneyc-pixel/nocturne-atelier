"use client";

import {
  ArrowUpRight,
  Bookmark,
  RotateCcw,
  Ruler,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ALL_VARIANT_FILTERS,
  MATERIAL_SWATCHES,
  PRODUCT_CATEGORIES,
} from "@/lib/catalog";
import { CATEGORY_LABELS, DICTIONARY, formatCurrency } from "@/lib/i18n";
import { getProductTotalStock, useNocturneStore } from "@/lib/store";
import type { MaterialSwatch, ProductCategory } from "@/lib/types";
import { ProductCard } from "./ProductCard";
import { useAtelierUI } from "./UIContext";

type SortMode = "featured" | "price-asc" | "price-desc" | "stock-desc";

export function StorefrontView() {
  const store = useNocturneStore();
  const dict = DICTIONARY[store.locale];
  const { openEditionGuide, openQuickView, savedOnly, setSavedOnly } = useAtelierUI();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | "ALL">("ALL");
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialSwatch | null>(null);
  const [hoveredSwatch, setHoveredSwatch] = useState<MaterialSwatch | null>(null);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeFilterCount =
    (searchQuery.trim() ? 1 : 0) +
    (selectedCategory !== "ALL" ? 1 : 0) +
    (selectedVariant ? 1 : 0) +
    (selectedMaterial ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (savedOnly ? 1 : 0);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: store.products.length };
    for (const cat of PRODUCT_CATEGORIES) {
      counts[cat] = store.products.filter((p) => p.category === cat).length;
    }
    return counts;
  }, [store.products]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = store.products.filter((product) => {
      if (selectedCategory !== "ALL" && product.category !== selectedCategory) {
        return false;
      }
      if (selectedVariant) {
        if (!(selectedVariant in product.variants)) return false;
        if (inStockOnly && (product.variants[selectedVariant] ?? 0) <= 0) return false;
      }
      if (selectedMaterial && product.material !== selectedMaterial) {
        return false;
      }
      if (inStockOnly && getProductTotalStock(product) <= 0) {
        return false;
      }
      if (savedOnly && !store.wishlist.includes(product.id)) {
        return false;
      }
      if (query) {
        const haystack = [
          product.sku,
          product.figureCode,
          product.name.en,
          product.name.de,
          product.subtitle.en,
          product.subtitle.de,
          product.materialLabel.en,
          product.materialLabel.de,
          product.category,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortMode === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortMode === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortMode === "stock-desc") {
      sorted.sort((a, b) => getProductTotalStock(b) - getProductTotalStock(a));
    }
    return sorted;
  }, [
    store.products,
    store.wishlist,
    searchQuery,
    selectedCategory,
    selectedVariant,
    selectedMaterial,
    inStockOnly,
    savedOnly,
    sortMode,
  ]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("ALL");
    setSelectedVariant(null);
    setSelectedMaterial(null);
    setInStockOnly(false);
    setSavedOnly(false);
    setSortMode("featured");
  };

  const lookbookPlates = store.products.filter((p) => Boolean(p.lookIndexPin));

  const useAsymmetricLead =
    filteredProducts.length >= 2 &&
    activeFilterCount === 0 &&
    sortMode === "featured";
  const leadPair = useAsymmetricLead ? filteredProducts.slice(0, 2) : [];
  const gridRest = useAsymmetricLead ? filteredProducts.slice(2) : filteredProducts;

  const activeSwatchMeta = MATERIAL_SWATCHES.find(
    (s) => s.id === (hoveredSwatch ?? selectedMaterial)
  );

  const filterPanelContent = (
    <div className="space-y-6">
      {/* Live Search */}
      <div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#A49BB5]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={dict.filters.searchPlaceholder}
            aria-label={dict.filters.searchPlaceholder}
            className="w-full border border-[#2A2438] bg-[#110F16] py-2.5 pl-9 pr-8 text-xs text-[#F4EFE6] placeholder-[#A49BB5]/65 transition-colors focus:border-[#FF5C1A] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#A49BB5] hover:text-[#F4EFE6]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Vertical Categories with Counts */}
      <div className="border-t border-[#2A2438]/80 pt-5">
        <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[#A49BB5]">
          {dict.filters.categories}
        </p>
        <ul className="space-y-1">
          <li>
            <button
              type="button"
              onClick={() => setSelectedCategory("ALL")}
              className={`flex w-full cursor-pointer items-center justify-between border-l-2 px-2.5 py-1.5 text-left text-xs transition-colors ${
                selectedCategory === "ALL"
                  ? "border-[#FF5C1A] bg-[#191622]/75 font-medium text-[#F4EFE6]"
                  : "border-transparent text-[#A49BB5] hover:border-[#52466B] hover:text-[#F4EFE6]"
              }`}
            >
              <span>{dict.filters.allCategories}</span>
              <span className="font-mono-tabular text-[11px] opacity-75">
                {categoryCounts.ALL}
              </span>
            </button>
          </li>
          {PRODUCT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <li key={category}>
                <button
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`flex w-full cursor-pointer items-center justify-between border-l-2 px-2.5 py-1.5 text-left text-xs transition-colors ${
                    active
                      ? "border-[#FF5C1A] bg-[#191622]/75 font-medium text-[#F4EFE6]"
                      : "border-transparent text-[#A49BB5] hover:border-[#52466B] hover:text-[#F4EFE6]"
                  }`}
                >
                  <span>{CATEGORY_LABELS[category][store.locale]}</span>
                  <span className="font-mono-tabular text-[11px] opacity-75">
                    {categoryCounts[category] ?? 0}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Variant / Edition Pills */}
      <div className="border-t border-[#2A2438]/80 pt-5">
        <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[#A49BB5]">
          {dict.filters.variants}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {ALL_VARIANT_FILTERS.map((variant) => {
            const active = selectedVariant === variant;
            return (
              <button
                key={variant}
                type="button"
                onClick={() =>
                  setSelectedVariant((cur) => (cur === variant ? null : variant))
                }
                aria-pressed={active}
                className={`cursor-pointer border px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] transition-colors ${
                  active
                    ? "border-[#FF5C1A] bg-[#FF5C1A]/15 text-[#FF5C1A]"
                    : "border-[#2A2438] bg-[#110F16] text-[#A49BB5] hover:border-[#52466B] hover:text-[#F4EFE6]"
                }`}
              >
                {variant}
              </button>
            );
          })}
        </div>
      </div>

      {/* Material Swatches with Hover Label */}
      <div className="border-t border-[#2A2438]/80 pt-5">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#A49BB5]">
            {dict.filters.materials}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {MATERIAL_SWATCHES.map((swatch) => {
            const active = selectedMaterial === swatch.id;
            return (
              <button
                key={swatch.id}
                type="button"
                onClick={() =>
                  setSelectedMaterial((cur) => (cur === swatch.id ? null : swatch.id))
                }
                onMouseEnter={() => setHoveredSwatch(swatch.id)}
                onMouseLeave={() => setHoveredSwatch(null)}
                onFocus={() => setHoveredSwatch(swatch.id)}
                onBlur={() => setHoveredSwatch(null)}
                aria-label={swatch.label[store.locale]}
                aria-pressed={active}
                title={swatch.label[store.locale]}
                className={`relative h-6 w-6 cursor-pointer rounded-full border transition-transform hover:scale-110 ${
                  active
                    ? "border-[#FF5C1A] ring-2 ring-[#FF5C1A]/45"
                    : "border-[#52466B]"
                }`}
                style={{ backgroundColor: swatch.hex }}
              />
            );
          })}
        </div>
        <p className="mt-2 min-h-[16px] font-mono text-[10px] tracking-[0.06em] text-[#A49BB5]">
          {activeSwatchMeta ? activeSwatchMeta.label[store.locale] : "—"}
        </p>
      </div>

      {/* Availability & Saved Toggles */}
      <div className="space-y-2.5 border-t border-[#2A2438]/80 pt-5">
        <p className="font-mono text-[10px] tracking-[0.2em] text-[#A49BB5]">
          {dict.filters.availability}
        </p>

        <label className="flex cursor-pointer items-center justify-between border border-[#2A2438] bg-[#110F16] px-3 py-2 text-xs text-[#F4EFE6] transition-colors hover:border-[#52466B]">
          <span>{dict.filters.inStockOnly}</span>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="h-3.5 w-3.5 accent-[#FF5C1A]"
          />
        </label>

        <label className="flex cursor-pointer items-center justify-between border border-[#2A2438] bg-[#110F16] px-3 py-2 text-xs text-[#F4EFE6] transition-colors hover:border-[#52466B]">
          <span className="inline-flex items-center gap-1.5">
            <Bookmark className="h-3.5 w-3.5 text-[#FF5C1A]" />
            <span>
              {dict.filters.savedOnly} ({store.wishlist.length})
            </span>
          </span>
          <input
            type="checkbox"
            checked={savedOnly}
            onChange={(e) => setSavedOnly(e.target.checked)}
            className="h-3.5 w-3.5 accent-[#FF5C1A]"
          />
        </label>
      </div>

      {/* Sort Selector */}
      <div className="border-t border-[#2A2438]/80 pt-5">
        <label
          htmlFor="archive-sort"
          className="mb-2 block font-mono text-[10px] tracking-[0.2em] text-[#A49BB5]"
        >
          {dict.filters.sortBy}
        </label>
        <select
          id="archive-sort"
          value={sortMode}
          onChange={(e) => setSortMode(e.target.value as SortMode)}
          className="w-full cursor-pointer border border-[#2A2438] bg-[#110F16] px-3 py-2 text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
        >
          <option value="featured">{dict.filters.sortFeatured}</option>
          <option value="price-asc">{dict.filters.sortPriceAsc}</option>
          <option value="price-desc">{dict.filters.sortPriceDesc}</option>
          <option value="stock-desc">{dict.filters.sortStockDesc}</option>
        </select>
      </div>

      {/* Reset Filters */}
      <button
        type="button"
        onClick={resetFilters}
        disabled={activeFilterCount === 0 && sortMode === "featured"}
        className="flex w-full cursor-pointer items-center justify-center gap-2 border border-[#2A2438] bg-[#110F16] py-2.5 font-mono text-[10px] tracking-[0.18em] text-[#A49BB5] transition-colors hover:border-[#FF5C1A] hover:text-[#F4EFE6] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <RotateCcw className="h-3 w-3" />
        <span>{dict.filters.reset.toUpperCase()}</span>
      </button>
    </div>
  );

  return (
    <>
      {/* Main Archive Collection with Sticky 260px Left Index Sidebar */}
      <section
        id="collection"
        className="mx-auto max-w-[1440px] scroll-mt-24 px-4 py-14 sm:px-6 lg:px-10 lg:py-20"
      >
        {/* Mobile Filter Trigger Bar */}
        <div className="mb-6 flex items-center justify-between gap-3 border-y border-[#2A2438] py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex cursor-pointer items-center gap-2 border border-[#2A2438] bg-[#110F16] px-3.5 py-2 font-mono text-[11px] tracking-[0.16em] text-[#F4EFE6] active:border-[#FF5C1A]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#FF5C1A]" />
            <span>
              {dict.filters.mobileTrigger}
              {activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
            </span>
          </button>

          <p className="font-mono-tabular text-[11px] text-[#A49BB5]">
            {filteredProducts.length} / {store.products.length} {dict.filters.pieces}
          </p>
        </div>

        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12">
          {/* Sticky 260px Left Index Sidebar (Desktop lg+) */}
          <aside
            aria-label={dict.filters.heading}
            className="hidden w-[260px] shrink-0 lg:sticky lg:top-28 lg:block lg:self-start"
          >
            <div className="border border-[#2A2438] bg-[#0D0B12] p-5">
              <div className="mb-5 flex items-center justify-between border-b border-[#2A2438] pb-3">
                <h2 className="font-mono text-[11px] tracking-[0.2em] text-[#F4EFE6]">
                  {dict.filters.heading}
                </h2>
                {activeFilterCount > 0 && (
                  <span className="bg-[#FF5C1A]/15 px-1.5 py-0.5 font-mono-tabular text-[10px] text-[#FF5C1A]">
                    {activeFilterCount}
                  </span>
                )}
              </div>
              {filterPanelContent}
            </div>
          </aside>

          {/* Right Frameless Asymmetric Editorial Gallery */}
          <div className="min-w-0 flex-1">
            {/* Archive Header Strip */}
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#2A2438] pb-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#FF5C1A]">
                  {dict.hero.scrollHint}
                </p>
                <h2 className="mt-1 font-display text-2xl tracking-[0.12em] text-[#F4EFE6] sm:text-3xl">
                  {selectedCategory === "ALL"
                    ? dict.filters.allCategories
                    : CATEGORY_LABELS[selectedCategory][store.locale]}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <p className="font-mono-tabular text-xs text-[#A49BB5]">
                  {dict.filters.showing}{" "}
                  <span className="text-[#F4EFE6]">{filteredProducts.length}</span>{" "}
                  {dict.filters.of}{" "}
                  <span className="text-[#F4EFE6]">{store.products.length}</span>{" "}
                  {dict.filters.pieces}
                </p>

                <button
                  type="button"
                  onClick={openEditionGuide}
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-[#2A2438] bg-[#110F16] px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#A49BB5] transition-colors hover:border-[#52466B] hover:text-[#F4EFE6]"
                >
                  <Ruler className="h-3 w-3 text-[#FF5C1A]" />
                  <span>{dict.product.editionGuideLink}</span>
                </button>
              </div>
            </div>

            {/* Empty State */}
            {filteredProducts.length === 0 ? (
              <div className="border border-[#2A2438] bg-[#110F16]/70 px-6 py-16 text-center">
                <p className="font-display text-xl tracking-[0.08em] text-[#F4EFE6]">
                  {dict.filters.emptyTitle}
                </p>
                <p className="mx-auto mt-2 max-w-md text-xs text-[#A49BB5]">
                  {dict.filters.emptyBody}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 inline-flex cursor-pointer items-center gap-2 border border-[#FF5C1A] bg-[#FF5C1A]/15 px-5 py-2.5 font-mono text-xs tracking-[0.16em] text-[#FF5C1A] transition-colors hover:bg-[#FF5C1A] hover:text-[#07060A]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{dict.filters.reset}</span>
                </button>
              </div>
            ) : (
              <div className="space-y-12">
                {/* Featured Lead Row: FIG. 01–02 Wide 2-Column Asymmetric Showcase */}
                {leadPair.length > 0 && (
                  <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
                    {leadPair.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        featuredWide
                      />
                    ))}
                  </div>
                )}

                {/* Rhythmic 3-Column Editorial Grid */}
                {gridRest.length > 0 && (
                  <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                    {gridRest.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Editorial Lookbook Campaign Band */}
      <section
        id="lookbook"
        className="scroll-mt-24 border-t border-[#2A2438] bg-[#0B0910] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-[#2A2438] pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#8B5CF6]">
                {dict.lookbook.eyebrow}
              </p>
              <h2 className="mt-1 font-display text-2xl tracking-[0.12em] text-[#F4EFE6] sm:text-4xl">
                {dict.lookbook.title}
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#A49BB5] sm:text-sm">
              {dict.lookbook.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {lookbookPlates.map((product, idx) => (
              <div
                key={product.id}
                className="group flex flex-col border border-[#2A2438] bg-[#110F16] transition-colors hover:border-[#52466B]"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#07060A]">
                  <Image
                    src={product.image}
                    alt={product.name[store.locale]}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute left-3 top-3 border border-[#2A2438] bg-[#07060A]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#FF5C1A] backdrop-blur-md">
                    {dict.lookbook.plate} 0{idx + 1}
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-base tracking-[0.06em] text-[#F4EFE6]">
                        {product.name[store.locale]}
                      </h3>
                      <span className="font-mono-tabular text-xs text-[#F4EFE6]">
                        {formatCurrency(product.price, store.locale)}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#A49BB5]">
                      {product.description[store.locale]}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#2A2438]/80 pt-4">
                    <button
                      type="button"
                      onClick={() => openQuickView(product.id)}
                      className="cursor-pointer font-mono text-[11px] tracking-[0.16em] text-[#FF5C1A] transition-colors hover:text-[#F4EFE6]"
                    >
                      {dict.lookbook.inspectPiece.toUpperCase()}
                    </button>
                    <Link
                      href={`/product/${product.id}`}
                      className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.14em] text-[#A49BB5] hover:text-[#F4EFE6]"
                    >
                      <span>{product.sku}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Dark Slide-Over Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={dict.filters.heading}
        >
          <div
            className="fixed inset-0 bg-[#07060A]/80 backdrop-blur-sm"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 flex h-full w-[310px] max-w-[88vw] flex-col border-r border-[#2A2438] bg-[#110F16]">
            <div className="flex items-center justify-between border-b border-[#2A2438] px-5 py-4">
              <span className="font-mono text-xs tracking-[0.2em] text-[#F4EFE6]">
                {dict.filters.heading}
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label={dict.nav.close}
                className="flex h-8 w-8 cursor-pointer items-center justify-center border border-[#2A2438] bg-[#191622] text-[#F4EFE6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{filterPanelContent}</div>
          </div>
        </div>
      )}
    </>
  );
}

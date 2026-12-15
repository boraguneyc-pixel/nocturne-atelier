"use client";

import { Plus, Trash2, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { MATERIAL_SWATCHES, PRODUCT_CATEGORIES } from "@/lib/catalog";
import { CATEGORY_LABELS, DICTIONARY } from "@/lib/i18n";
import type { Locale, MaterialSwatch, Product, ProductCategory } from "@/lib/types";

const STUDIO_IMAGES = [
  { path: "/images/noc-obsidian-lantern.webp", label: "Obsidian Lantern" },
  { path: "/images/noc-velvet-cloak.webp", label: "Velvet Cloak" },
  { path: "/images/noc-ritual-candles.webp", label: "Ritual Candles" },
  { path: "/images/noc-plague-mask.webp", label: "Porcelain Mask" },
  { path: "/images/noc-bat-candelabra.webp", label: "Bat Candelabra" },
  { path: "/images/noc-apothecary-decanter.webp", label: "Smoked Decanter" },
  { path: "/images/noc-moth-throw.webp", label: "Moth Wool Throw" },
  { path: "/images/noc-wax-seal-kit.webp", label: "Wax Seal Kit" },
  { path: "/images/noc-witch-hat.webp", label: "Atelier Witch Hat" },
  { path: "/images/noc-pewter-goblets.webp", label: "Pewter Goblets" },
];

interface AdminEditorDrawerProps {
  open: boolean;
  locale: Locale;
  initialProduct: Product | null;
  nextFigureNumber: number;
  onClose: () => void;
  onSave: (product: Product) => void;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function AdminEditorForm({
  locale,
  initialProduct,
  nextFigureNumber,
  onClose,
  onSave,
}: Omit<AdminEditorDrawerProps, "open">) {
  const dict = DICTIONARY[locale];
  const isEditing = Boolean(initialProduct);
  const padded = String(nextFigureNumber).padStart(2, "0");

  const [nameEn, setNameEn] = useState(initialProduct?.name.en ?? "");
  const [nameDe, setNameDe] = useState(initialProduct?.name.de ?? "");
  const [subEn, setSubEn] = useState(
    initialProduct?.subtitle.en ?? "Hand-Finished Gothic Edition"
  );
  const [subDe, setSubDe] = useState(
    initialProduct?.subtitle.de ?? "Handgefertigte Gothic-Edition"
  );
  const [descEn, setDescEn] = useState(
    initialProduct?.description.en ??
      "Numbered Allhallows atelier study crafted in dark tactile mineral and metallic finishes."
  );
  const [descDe, setDescDe] = useState(
    initialProduct?.description.de ??
      "Nummerierte Allhallows-Atelierstudie in dunklen mineralischen und metallischen Oberflächen."
  );
  const [sku, setSku] = useState(initialProduct?.sku ?? `NOC-AH26-0${padded}`);
  const [figureCode, setFigureCode] = useState(
    initialProduct?.figureCode ?? `FIG. ${padded}`
  );
  const [category, setCategory] = useState<ProductCategory>(
    initialProduct?.category ?? "Decor"
  );
  const [material, setMaterial] = useState<MaterialSwatch>(
    initialProduct?.material ?? "obsidian"
  );
  const [price, setPrice] = useState(
    initialProduct ? String(initialProduct.price) : "125"
  );
  const [dimensions, setDimensions] = useState(
    initialProduct?.dimensions ?? "H 24 cm × Ø 16 cm · 1.2 kg"
  );
  const [image, setImage] = useState(initialProduct?.image ?? STUDIO_IMAGES[0].path);
  const [isLimited, setIsLimited] = useState(
    initialProduct ? Boolean(initialProduct.isLimited) : true
  );
  const [variants, setVariants] = useState<Record<string, number>>(
    initialProduct ? { ...initialProduct.variants } : { Standard: 6, Collector: 2 }
  );
  const [newVariantKey, setNewVariantKey] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleAddVariant = () => {
    const clean = newVariantKey.trim();
    if (!clean || clean in variants) return;
    setVariants((prev) => ({ ...prev, [clean]: 3 }));
    setNewVariantKey("");
  };

  const handleRemoveVariant = (key: string) => {
    if (Object.keys(variants).length <= 1) return;
    setVariants((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const safeNameEn = nameEn.trim() || "Untitled Nocturne Edition";
    const safeNameDe = nameDe.trim() || safeNameEn;
    const parsedPrice = Math.max(0, Number.parseFloat(price) || 0);
    const swatchObj = MATERIAL_SWATCHES.find((s) => s.id === material);

    const id =
      initialProduct?.id ??
      `noc-${slugify(safeNameEn) || "edition"}-${Date.now().toString(36).slice(-4)}`;

    const built: Product = {
      id,
      sku: sku.trim() || `NOC-AH26-${nextFigureNumber}`,
      figureCode: figureCode.trim() || `FIG. ${padded}`,
      name: { en: safeNameEn, de: safeNameDe },
      subtitle: {
        en: subEn.trim() || "Allhallows Atelier Study",
        de: subDe.trim() || subEn.trim() || "Allhallows Atelier-Studie",
      },
      description: {
        en: descEn.trim() || "Limited gothic luxury object from the NOCTURNE demo catalog.",
        de:
          descDe.trim() ||
          descEn.trim() ||
          "Limitiertes Gothic-Luxury-Objekt aus dem NOCTURNE Demo-Katalog.",
      },
      category,
      price: Math.round(parsedPrice * 100) / 100,
      image,
      edition: initialProduct?.edition ?? {
        en: isLimited ? "Limited Edition" : "Atelier Series",
        de: isLimited ? "Limitierte Edition" : "Atelier-Serie",
      },
      isLimited,
      featured: initialProduct?.featured,
      material,
      materialLabel: initialProduct?.materialLabel ?? {
        en: swatchObj?.label.en ?? "Atelier Material",
        de: swatchObj?.label.de ?? "Atelier-Material",
      },
      dimensions: dimensions.trim() || "Standard Atelier Proportions",
      variants,
      craftNotes: initialProduct?.craftNotes ?? {
        en: "Authored inside the client-side NOCTURNE Studio Admin console and persisted locally in localStorage.",
        de: "In der clientseitigen NOCTURNE Studio-Admin-Konsole erstellt und lokal im localStorage gespeichert.",
      },
      ritualNotes: initialProduct?.ritualNotes ?? {
        en: "Dust gently with a dry linen cloth and display away from direct noon glare.",
        de: "Sanft mit einem trockenen Leinentuch reinigen und fern von direkter Mittagssonne platzieren.",
      },
      shippingNotes: initialProduct?.shippingNotes ?? {
        en: "Demo portfolio edition — simulated DHL GoGreen checkout only.",
        de: "Portfolio-Demo-Edition — ausschließlich simulierter DHL-GoGreen-Versand.",
      },
      lookIndexPin: initialProduct?.lookIndexPin,
    };

    onSave(built);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={isEditing ? dict.admin.drawerEditTitle : dict.admin.drawerCreateTitle}
    >
      <div
        className="fixed inset-0 bg-[#07060A]/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 flex h-full w-full max-w-[540px] flex-col border-l border-[#2A2438] bg-[#110F16] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#2A2438] px-6 py-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#FF5C1A]">
              STUDIO EDITOR · LOCALSTORAGE
            </p>
            <h2 className="mt-0.5 font-display text-xl tracking-[0.08em] text-[#F4EFE6]">
              {isEditing ? dict.admin.drawerEditTitle : dict.admin.drawerCreateTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={dict.nav.close}
            className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#2A2438] bg-[#191622] text-[#F4EFE6] transition-colors hover:border-[#FF5C1A] hover:text-[#FF5C1A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Fields */}
        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          {/* Preview & Image Picker */}
          <div className="flex items-start gap-4 border border-[#2A2438] bg-[#0B0910] p-3.5">
            <div className="relative h-24 w-18 shrink-0 overflow-hidden bg-[#191622]">
              <Image
                src={image}
                alt={nameEn || "Studio preview"}
                fill
                sizes="72px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <label
                htmlFor="editor-image"
                className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-[#A49BB5]"
              >
                {dict.admin.fieldImage.toUpperCase()}
              </label>
              <select
                id="editor-image"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full border border-[#2A2438] bg-[#110F16] px-2.5 py-2 text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
              >
                {STUDIO_IMAGES.map((img) => (
                  <option key={img.path} value={img.path}>
                    {img.label} ({img.path})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Bilingual Titles */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="editor-name-en"
                className="mb-1 block font-mono text-[10px] tracking-[0.14em] text-[#A49BB5]"
              >
                {dict.admin.fieldNameEn} *
              </label>
              <input
                id="editor-name-en"
                type="text"
                required
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                className="w-full border border-[#2A2438] bg-[#0B0910] px-3 py-2 text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="editor-name-de"
                className="mb-1 block font-mono text-[10px] tracking-[0.14em] text-[#A49BB5]"
              >
                {dict.admin.fieldNameDe}
              </label>
              <input
                id="editor-name-de"
                type="text"
                value={nameDe}
                onChange={(e) => setNameDe(e.target.value)}
                className="w-full border border-[#2A2438] bg-[#0B0910] px-3 py-2 text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
              />
            </div>
          </div>

          {/* Subtitles */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="editor-sub-en"
                className="mb-1 block font-mono text-[10px] tracking-[0.14em] text-[#A49BB5]"
              >
                {dict.admin.fieldSubEn}
              </label>
              <input
                id="editor-sub-en"
                type="text"
                value={subEn}
                onChange={(e) => setSubEn(e.target.value)}
                className="w-full border border-[#2A2438] bg-[#0B0910] px-3 py-2 text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="editor-sub-de"
                className="mb-1 block font-mono text-[10px] tracking-[0.14em] text-[#A49BB5]"
              >
                {dict.admin.fieldSubDe}
              </label>
              <input
                id="editor-sub-de"
                type="text"
                value={subDe}
                onChange={(e) => setSubDe(e.target.value)}
                className="w-full border border-[#2A2438] bg-[#0B0910] px-3 py-2 text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
              />
            </div>
          </div>

          {/* SKU, Figure, Price */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label
                htmlFor="editor-sku"
                className="mb-1 block font-mono text-[10px] tracking-[0.14em] text-[#A49BB5]"
              >
                {dict.admin.fieldSku}
              </label>
              <input
                id="editor-sku"
                type="text"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                className="w-full border border-[#2A2438] bg-[#0B0910] px-2.5 py-2 font-mono text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="editor-fig"
                className="mb-1 block font-mono text-[10px] tracking-[0.14em] text-[#A49BB5]"
              >
                {dict.admin.fieldFigure}
              </label>
              <input
                id="editor-fig"
                type="text"
                value={figureCode}
                onChange={(e) => setFigureCode(e.target.value)}
                className="w-full border border-[#2A2438] bg-[#0B0910] px-2.5 py-2 font-mono text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="editor-price"
                className="mb-1 block font-mono text-[10px] tracking-[0.14em] text-[#A49BB5]"
              >
                {dict.admin.fieldPrice}
              </label>
              <input
                id="editor-price"
                type="number"
                min="0"
                step="0.5"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full border border-[#2A2438] bg-[#0B0910] px-2.5 py-2 font-mono-tabular text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
              />
            </div>
          </div>

          {/* Category & Material */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="editor-cat"
                className="mb-1 block font-mono text-[10px] tracking-[0.14em] text-[#A49BB5]"
              >
                {dict.admin.fieldCategory}
              </label>
              <select
                id="editor-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="w-full border border-[#2A2438] bg-[#0B0910] px-3 py-2 text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
              >
                {PRODUCT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORY_LABELS[cat][locale]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="editor-mat"
                className="mb-1 block font-mono text-[10px] tracking-[0.14em] text-[#A49BB5]"
              >
                {dict.admin.fieldMaterial}
              </label>
              <select
                id="editor-mat"
                value={material}
                onChange={(e) => setMaterial(e.target.value as MaterialSwatch)}
                className="w-full border border-[#2A2438] bg-[#0B0910] px-3 py-2 text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
              >
                {MATERIAL_SWATCHES.map((swatch) => (
                  <option key={swatch.id} value={swatch.id}>
                    {swatch.label[locale]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Dimensions & Limited Toggle */}
          <div>
            <label
              htmlFor="editor-dim"
              className="mb-1 block font-mono text-[10px] tracking-[0.14em] text-[#A49BB5]"
            >
              {dict.admin.fieldDimensions}
            </label>
            <input
              id="editor-dim"
              type="text"
              value={dimensions}
              onChange={(e) => setDimensions(e.target.value)}
              className="w-full border border-[#2A2438] bg-[#0B0910] px-3 py-2 font-mono-tabular text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
            />
          </div>

          <label className="flex cursor-pointer items-center justify-between border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-3.5 py-2.5 text-xs text-[#E9DFFF]">
            <span>{dict.admin.fieldLimited}</span>
            <input
              type="checkbox"
              checked={isLimited}
              onChange={(e) => setIsLimited(e.target.checked)}
              className="h-4 w-4 accent-[#8B5CF6]"
            />
          </label>

          {/* Descriptions */}
          <div className="space-y-3">
            <div>
              <label
                htmlFor="editor-desc-en"
                className="mb-1 block font-mono text-[10px] tracking-[0.14em] text-[#A49BB5]"
              >
                {dict.admin.fieldDescEn}
              </label>
              <textarea
                id="editor-desc-en"
                rows={2}
                value={descEn}
                onChange={(e) => setDescEn(e.target.value)}
                className="w-full border border-[#2A2438] bg-[#0B0910] px-3 py-2 text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="editor-desc-de"
                className="mb-1 block font-mono text-[10px] tracking-[0.14em] text-[#A49BB5]"
              >
                {dict.admin.fieldDescDe}
              </label>
              <textarea
                id="editor-desc-de"
                rows={2}
                value={descDe}
                onChange={(e) => setDescDe(e.target.value)}
                className="w-full border border-[#2A2438] bg-[#0B0910] px-3 py-2 text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
              />
            </div>
          </div>

          {/* Variant Stock Allocation */}
          <div className="border-t border-[#2A2438] pt-4">
            <p className="mb-3 font-mono text-[10px] tracking-[0.18em] text-[#F4EFE6]">
              {dict.admin.fieldVariants.toUpperCase()}
            </p>
            <div className="space-y-2">
              {Object.entries(variants).map(([vKey, vStock]) => (
                <div
                  key={vKey}
                  className="flex items-center justify-between gap-2 border border-[#2A2438] bg-[#0B0910] px-3 py-2"
                >
                  <span className="font-mono text-xs text-[#F4EFE6]">{vKey}</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      max="999"
                      value={vStock}
                      onChange={(e) =>
                        setVariants((prev) => ({
                          ...prev,
                          [vKey]: Math.max(0, Number.parseInt(e.target.value, 10) || 0),
                        }))
                      }
                      aria-label={`Stock for ${vKey}`}
                      className="w-20 border border-[#2A2438] bg-[#110F16] px-2 py-1 text-right font-mono-tabular text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
                    />
                    <button
                      type="button"
                      disabled={Object.keys(variants).length <= 1}
                      onClick={() => handleRemoveVariant(vKey)}
                      aria-label={`Remove variant ${vKey}`}
                      className="cursor-pointer p-1 text-[#A49BB5] hover:text-[#DC2626] disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={newVariantKey}
                onChange={(e) => setNewVariantKey(e.target.value)}
                placeholder={dict.admin.addVariantPlaceholder}
                className="min-w-0 flex-1 border border-[#2A2438] bg-[#0B0910] px-3 py-1.5 font-mono text-xs text-[#F4EFE6] placeholder-[#A49BB5]/50 focus:border-[#FF5C1A] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddVariant}
                className="inline-flex cursor-pointer items-center gap-1 border border-[#2A2438] bg-[#191622] px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#F4EFE6] hover:border-[#FF5C1A] hover:text-[#FF5C1A]"
              >
                <Plus className="h-3 w-3" />
                <span>{dict.admin.addVariantBtn}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 border-t border-[#2A2438] bg-[#0B0910] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer border border-[#2A2438] bg-[#191622] px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-[#A49BB5] hover:text-[#F4EFE6]"
          >
            {dict.admin.cancel.toUpperCase()}
          </button>
          <button
            type="submit"
            className="cursor-pointer bg-[#FF5C1A] px-5 py-2.5 font-mono text-xs font-medium tracking-[0.16em] text-[#07060A] transition-colors hover:bg-[#ff7238]"
          >
            {dict.admin.saveChanges.toUpperCase()}
          </button>
        </div>
      </form>
    </div>
  );
}

export function AdminEditorDrawer(props: AdminEditorDrawerProps) {
  if (!props.open) return null;
  const formKey = props.initialProduct?.id ?? `new-${props.nextFigureNumber}`;
  return (
    <AdminEditorForm
      key={formKey}
      locale={props.locale}
      initialProduct={props.initialProduct}
      nextFigureNumber={props.nextFigureNumber}
      onClose={props.onClose}
      onSave={props.onSave}
    />
  );
}

"use client";

import {
  AlertTriangle,
  ArrowLeft,
  Download,
  Edit3,
  Gift,
  Layers,
  Minus,
  Package,
  Plus,
  Receipt,
  RotateCcw,
  Trash2,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AdminEditorDrawer } from "@/components/AdminEditorDrawer";
import {
  CATEGORY_LABELS,
  DICTIONARY,
  PAYMENT_METHODS,
  formatCurrency,
  formatDateTime,
} from "@/lib/i18n";
import { getProductTotalStock, nocturneActions, useNocturneStore } from "@/lib/store";
import type { PaymentMethodId, Product } from "@/lib/types";

type AdminTab = "inventory" | "orders";

export default function AdminConsolePage() {
  const store = useNocturneStore();
  const dict = DICTIONARY[store.locale];

  const [activeTab, setActiveTab] = useState<AdminTab>("inventory");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [resetArmed, setResetArmed] = useState(false);
  const [exportedFeedback, setExportedFeedback] = useState(false);

  const metrics = useMemo(() => {
    let totalUnits = 0;
    let lowOrOutVariants = 0;
    let zeroVariants = 0;

    for (const product of store.products) {
      for (const qty of Object.values(product.variants)) {
        totalUnits += qty;
        if (qty === 0) {
          zeroVariants += 1;
          lowOrOutVariants += 1;
        } else if (qty <= 2) {
          lowOrOutVariants += 1;
        }
      }
    }

    const simulatedRevenue = store.orders.reduce((sum, order) => sum + order.total, 0);

    return {
      activeProducts: store.products.length,
      totalUnits,
      lowOrOutVariants,
      zeroVariants,
      simulatedRevenue,
    };
  }, [store.products, store.orders]);

  const handleOpenCreate = () => {
    setEditingProduct(null);
    setEditorOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setEditorOpen(true);
  };

  const handleDeleteClick = (productId: string) => {
    if (pendingDeleteId === productId) {
      nocturneActions.deleteProduct(productId);
      setPendingDeleteId(null);
    } else {
      setPendingDeleteId(productId);
      window.setTimeout(() => {
        setPendingDeleteId((cur) => (cur === productId ? null : cur));
      }, 4000);
    }
  };

  const handleResetDemo = () => {
    if (resetArmed) {
      nocturneActions.resetDemoData();
      setResetArmed(false);
    } else {
      setResetArmed(true);
      window.setTimeout(() => setResetArmed(false), 4000);
    }
  };

  const handleExportJson = () => {
    const payload = JSON.stringify(store, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nocturne-atelier-demo-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExportedFeedback(true);
    window.setTimeout(() => setExportedFeedback(false), 2000);
  };

  const getPaymentLabel = (id: PaymentMethodId) =>
    PAYMENT_METHODS.find((m) => m.id === id)?.name[store.locale] ?? id;

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-10">
      {/* Top Header Row */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#2A2438] pb-7 lg:flex-row lg:items-end">
        <div>
          <Link
            href="/"
            className="mb-3 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-[#A49BB5] transition-colors hover:text-[#FF5C1A]"
          >
            <ArrowLeft className="h-3 w-3" />
            <span>{dict.admin.backStorefront.toUpperCase()}</span>
          </Link>
          <p className="font-mono text-[10px] tracking-[0.22em] text-[#FF5C1A]">
            {dict.admin.eyebrow}
          </p>
          <h1 className="mt-1.5 font-display text-3xl tracking-[0.1em] text-[#F4EFE6] sm:text-4xl">
            {dict.admin.title}
          </h1>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#A49BB5] sm:text-sm">
            {dict.admin.subtitle}
          </p>
        </div>

        {/* Utility Buttons */}
        <div className="flex shrink-0 flex-wrap items-center gap-2.5 xl:flex-nowrap">
          <button
            type="button"
            onClick={handleOpenCreate}
            className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap bg-[#FF5C1A] px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.14em] text-[#07060A] transition-colors hover:bg-[#ff7238]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{dict.admin.newPiece.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap border border-[#2A2438] bg-[#110F16] px-4 py-2.5 font-mono text-[11px] tracking-[0.14em] text-[#F4EFE6] transition-colors hover:border-[#52466B] hover:bg-[#191622]"
          >
            <Download className="h-3.5 w-3.5 text-[#A49BB5]" />
            <span>
              {exportedFeedback
                ? dict.admin.exportedJson.toUpperCase()
                : dict.admin.exportJson.toUpperCase()}
            </span>
          </button>

          <button
            type="button"
            onClick={handleResetDemo}
            className={`inline-flex cursor-pointer items-center gap-2 whitespace-nowrap border px-4 py-2.5 font-mono text-[11px] tracking-[0.14em] transition-colors ${
              resetArmed
                ? "border-[#DC2626] bg-[#DC2626]/20 text-[#F4EFE6]"
                : "border-[#2A2438] bg-[#110F16] text-[#A49BB5] hover:border-[#DC2626]/70 hover:text-[#F4EFE6]"
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>
              {resetArmed
                ? dict.admin.resetConfirm.toUpperCase()
                : dict.admin.resetDemo.toUpperCase()}
            </span>
          </button>
        </div>
      </div>

      {/* 4 Dark KPI Cards */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="border border-[#2A2438] bg-[#110F16] p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#A49BB5]">
              {dict.admin.kpiProducts.toUpperCase()}
            </span>
            <Layers className="h-4 w-4 text-[#8B5CF6]" />
          </div>
          <p className="mt-3 font-mono-tabular text-3xl font-medium text-[#F4EFE6]">
            {metrics.activeProducts}
          </p>
          <p className="mt-1 font-mono text-[10px] text-[#A49BB5]">
            ALLHALLOWS CATALOG
          </p>
        </div>

        <div className="border border-[#2A2438] bg-[#110F16] p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#A49BB5]">
              {dict.admin.kpiUnits.toUpperCase()}
            </span>
            <Package className="h-4 w-4 text-[#FF5C1A]" />
          </div>
          <p className="mt-3 font-mono-tabular text-3xl font-medium text-[#F4EFE6]">
            {metrics.totalUnits}
          </p>
          <p className="mt-1 font-mono text-[10px] text-[#A49BB5]">
            LOCALSTORAGE SYNCED
          </p>
        </div>

        <div
          className={`border p-5 ${
            metrics.zeroVariants > 0
              ? "border-[#DC2626]/60 bg-[#DC2626]/10"
              : "border-[#2A2438] bg-[#110F16]"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#A49BB5]">
              {dict.admin.kpiLowOut.toUpperCase()}
            </span>
            <AlertTriangle
              className={`h-4 w-4 ${
                metrics.zeroVariants > 0 ? "text-[#DC2626]" : "text-[#FF5C1A]"
              }`}
            />
          </div>
          <p className="mt-3 font-mono-tabular text-3xl font-medium text-[#F4EFE6]">
            {metrics.lowOrOutVariants}
          </p>
          <p
            className={`mt-1 font-mono text-[10px] ${
              metrics.zeroVariants > 0 ? "text-[#DC2626]" : "text-[#A49BB5]"
            }`}
          >
            {metrics.zeroVariants} {dict.admin.zeroAlert} (0 STOCK)
          </p>
        </div>

        <div className="border border-[#2A2438] bg-[#110F16] p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#A49BB5]">
              {dict.admin.kpiRevenue.toUpperCase()}
            </span>
            <TrendingUp className="h-4 w-4 text-[#FF5C1A]" />
          </div>
          <p className="mt-3 font-mono-tabular text-3xl font-medium text-[#F4EFE6]">
            {formatCurrency(metrics.simulatedRevenue, store.locale)}
          </p>
          <p className="mt-1 font-mono text-[10px] text-[#A49BB5]">
            {store.orders.length} NOC-DEMO RECEIPTS
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex items-center gap-2 border-b border-[#2A2438]">
        <button
          type="button"
          onClick={() => setActiveTab("inventory")}
          className={`inline-flex cursor-pointer items-center gap-2 border-b-2 px-4 py-3 font-mono text-xs tracking-[0.16em] transition-colors ${
            activeTab === "inventory"
              ? "border-[#FF5C1A] text-[#F4EFE6]"
              : "border-transparent text-[#A49BB5] hover:text-[#F4EFE6]"
          }`}
        >
          <Package className="h-3.5 w-3.5" />
          <span>
            {dict.admin.tabInventory.toUpperCase()} ({store.products.length})
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("orders")}
          className={`inline-flex cursor-pointer items-center gap-2 border-b-2 px-4 py-3 font-mono text-xs tracking-[0.16em] transition-colors ${
            activeTab === "orders"
              ? "border-[#FF5C1A] text-[#F4EFE6]"
              : "border-transparent text-[#A49BB5] hover:text-[#F4EFE6]"
          }`}
        >
          <Receipt className="h-3.5 w-3.5" />
          <span>
            {dict.admin.tabOrders.toUpperCase()} ({store.orders.length})
          </span>
        </button>
      </div>

      {/* TAB 1: INVENTORY LEDGER */}
      {activeTab === "inventory" && (
        <div className="mt-6 space-y-3">
          {/* Desktop Table Header */}
          <div className="hidden grid-cols-12 gap-4 border border-[#2A2438] bg-[#191622]/75 px-4 py-3 font-mono text-[10px] tracking-[0.16em] text-[#A49BB5] lg:grid">
            <div className="col-span-3">{dict.admin.colPiece.toUpperCase()}</div>
            <div className="col-span-2">{dict.admin.colCategory.toUpperCase()}</div>
            <div className="col-span-1">{dict.admin.colPrice.toUpperCase()}</div>
            <div className="col-span-4">{dict.admin.colStock.toUpperCase()}</div>
            <div className="col-span-2 text-right">
              {dict.admin.colActions.toUpperCase()}
            </div>
          </div>

          {store.products.map((product) => {
            const totalStock = getProductTotalStock(product);
            const variantList = Object.entries(product.variants);
            const hasZeroVariant = variantList.some(([, qty]) => qty === 0);
            const barPercent = Math.min(100, Math.round((totalStock / 20) * 100));
            const isConfirmingDelete = pendingDeleteId === product.id;

            return (
              <div
                key={product.id}
                className="grid grid-cols-1 items-center gap-4 border border-[#2A2438] bg-[#110F16] p-4 transition-colors hover:border-[#52466B] lg:grid-cols-12"
              >
                {/* Piece + Thumbnail */}
                <div className="flex items-center gap-3.5 lg:col-span-3">
                  <div className="relative h-16 w-12 shrink-0 overflow-hidden bg-[#07060A]">
                    <Image
                      src={product.image}
                      alt={product.name[store.locale]}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <Link
                      href={`/product/${product.id}`}
                      className="block truncate text-sm font-medium text-[#F4EFE6] hover:text-[#FF5C1A]"
                    >
                      {product.name[store.locale]}
                    </Link>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-[#A49BB5]">
                      <span>{product.sku}</span>
                      <span>·</span>
                      <span>{product.figureCode}</span>
                      {product.isLimited && (
                        <span className="border border-[#8B5CF6]/50 bg-[#8B5CF6]/15 px-1.5 py-0.2 text-[9px] text-[#E9DFFF]">
                          {dict.product.limitedBadge}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Category */}
                <div className="lg:col-span-2">
                  <span className="inline-block border border-[#2A2438] bg-[#0B0910] px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-[#A49BB5]">
                    {CATEGORY_LABELS[product.category][store.locale]}
                  </span>
                </div>

                {/* Inline Unit Price Editor */}
                <div className="lg:col-span-1">
                  <label className="sr-only" htmlFor={`price-${product.id}`}>
                    {dict.admin.colPrice} {product.name[store.locale]}
                  </label>
                  <div className="relative flex items-center">
                    <span className="pointer-events-none absolute left-2 font-mono text-[11px] text-[#A49BB5]">
                      €
                    </span>
                    <input
                      id={`price-${product.id}`}
                      type="number"
                      min="0"
                      step="1"
                      value={product.price}
                      onChange={(e) =>
                        nocturneActions.updateProductPrice(
                          product.id,
                          Number.parseFloat(e.target.value)
                        )
                      }
                      className="w-24 border border-[#2A2438] bg-[#0B0910] py-1.5 pl-6 pr-2 font-mono-tabular text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none lg:w-full"
                    />
                  </div>
                </div>

                {/* Inline Variant Stock Chips + Visual Stock Bar */}
                <div className="space-y-2.5 lg:col-span-4">
                  <div className="flex flex-wrap gap-1.5">
                    {variantList.map(([variant, qty]) => {
                      const isZero = qty === 0;
                      return (
                        <div
                          key={variant}
                          className={`inline-flex items-center border font-mono text-[10px] ${
                            isZero
                              ? "border-[#DC2626] bg-[#DC2626]/20 text-[#F4EFE6]"
                              : qty <= 2
                                ? "border-[#FF5C1A]/60 bg-[#FF5C1A]/10 text-[#F4EFE6]"
                                : "border-[#2A2438] bg-[#0B0910] text-[#F4EFE6]"
                          }`}
                        >
                          <span className="border-r border-current/20 px-2 py-1 text-[#A49BB5]">
                            {variant}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              nocturneActions.updateVariantStock(
                                product.id,
                                variant,
                                qty - 1
                              )
                            }
                            aria-label={`Decrease ${product.sku} ${variant} stock`}
                            className="flex h-6 w-5 cursor-pointer items-center justify-center text-[#A49BB5] hover:text-[#F4EFE6]"
                          >
                            <Minus className="h-2.5 w-2.5" />
                          </button>
                          <span
                            className={`min-w-[26px] px-1 text-center font-mono-tabular ${
                              isZero ? "font-semibold text-[#DC2626]" : "text-[#F4EFE6]"
                            }`}
                          >
                            {isZero ? `0` : qty}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              nocturneActions.updateVariantStock(
                                product.id,
                                variant,
                                qty + 1
                              )
                            }
                            aria-label={`Increase ${product.sku} ${variant} stock`}
                            className="flex h-6 w-5 cursor-pointer items-center justify-center text-[#A49BB5] hover:text-[#F4EFE6]"
                          >
                            <Plus className="h-2.5 w-2.5" />
                          </button>
                          {isZero && (
                            <span className="bg-[#DC2626] px-1.5 py-1 text-[9px] font-semibold tracking-[0.08em] text-[#F4EFE6]">
                              {dict.admin.zeroAlert}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Visual Stock Depth Bar */}
                  <div className="flex items-center gap-2.5">
                    <div className="h-1.5 flex-1 overflow-hidden bg-[#191622]">
                      <div
                        className={`h-full transition-all duration-300 ${
                          totalStock === 0
                            ? "bg-[#DC2626]"
                            : hasZeroVariant || totalStock <= 4
                              ? "bg-[#FF5C1A]"
                              : "bg-[#8B5CF6]"
                        }`}
                        style={{ width: `${Math.max(totalStock > 0 ? 6 : 0, barPercent)}%` }}
                      />
                    </div>
                    <span className="shrink-0 font-mono-tabular text-[10px] text-[#A49BB5]">
                      {totalStock} u.
                    </span>
                  </div>
                </div>

                {/* Actions: Edit Drawer + 2-Click Delete */}
                <div className="flex items-center justify-end gap-2 lg:col-span-2">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(product)}
                    className="inline-flex cursor-pointer items-center gap-1.5 border border-[#2A2438] bg-[#191622] px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-[#F4EFE6] transition-colors hover:border-[#FF5C1A] hover:text-[#FF5C1A]"
                  >
                    <Edit3 className="h-3 w-3" />
                    <span>{dict.admin.editBtn.toUpperCase()}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteClick(product.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] transition-colors ${
                      isConfirmingDelete
                        ? "border-[#DC2626] bg-[#DC2626] text-[#F4EFE6]"
                        : "border-[#2A2438] bg-[#0B0910] text-[#A49BB5] hover:border-[#DC2626] hover:text-[#DC2626]"
                    }`}
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>
                      {isConfirmingDelete
                        ? dict.admin.confirmDeleteBtn.toUpperCase()
                        : dict.admin.deleteBtn.toUpperCase()}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: DEMO ORDERS */}
      {activeTab === "orders" && (
        <div className="mt-6 space-y-4">
          {store.orders.length === 0 ? (
            <div className="border border-[#2A2438] bg-[#110F16] px-6 py-16 text-center">
              <p className="font-display text-xl tracking-[0.08em] text-[#F4EFE6]">
                {dict.admin.noOrdersTitle}
              </p>
              <p className="mt-2 text-xs text-[#A49BB5]">{dict.admin.noOrdersBody}</p>
            </div>
          ) : (
            store.orders.map((order) => (
              <article
                key={order.id}
                className="border border-[#2A2438] bg-[#110F16] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#2A2438] pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono-tabular text-base font-semibold text-[#FF5C1A]">
                        {order.id}
                      </span>
                      <span className="border border-[#2A2438] bg-[#191622] px-2 py-0.5 font-mono text-[10px] text-[#F4EFE6]">
                        {getPaymentLabel(order.paymentMethod)}
                      </span>
                      {order.discountCode && (
                        <span className="border border-[#FF5C1A]/50 bg-[#FF5C1A]/15 px-2 py-0.5 font-mono text-[10px] text-[#FF5C1A]">
                          {order.discountCode} (−15%)
                        </span>
                      )}
                      {order.giftWrap && (
                        <span className="inline-flex items-center gap-1 border border-[#8B5CF6]/50 bg-[#8B5CF6]/15 px-2 py-0.5 font-mono text-[10px] text-[#E9DFFF]">
                          <Gift className="h-3 w-3" />
                          <span>WAX SEAL</span>
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs text-[#A49BB5]">
                      {order.customerName} ({order.customerEmail}) · {order.postalCode}{" "}
                      {order.city}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-mono-tabular text-lg font-medium text-[#F4EFE6]">
                      {formatCurrency(order.total, store.locale)}
                    </p>
                    <p className="font-mono-tabular text-[10px] text-[#A49BB5]">
                      {formatDateTime(order.createdAt, store.locale)}
                    </p>
                  </div>
                </div>

                <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {order.items.map((item) => (
                    <li
                      key={`${order.id}-${item.productId}-${item.variant}`}
                      className="flex items-center gap-3 border border-[#2A2438]/70 bg-[#0B0910] p-2.5"
                    >
                      <div className="relative h-12 w-9 shrink-0 overflow-hidden bg-[#191622]">
                        <Image
                          src={item.image}
                          alt={item.name[store.locale]}
                          fill
                          sizes="36px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs text-[#F4EFE6]">
                          {item.name[store.locale]}
                        </p>
                        <p className="font-mono-tabular text-[10px] text-[#A49BB5]">
                          {item.quantity}× {item.variant} ·{" "}
                          {formatCurrency(item.unitPrice, store.locale)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            ))
          )}
        </div>
      )}

      {/* Slide-Over Editor Drawer */}
      <AdminEditorDrawer
        open={editorOpen}
        locale={store.locale}
        initialProduct={editingProduct}
        nextFigureNumber={store.products.length + 1}
        onClose={() => setEditorOpen(false)}
        onSave={(product) => nocturneActions.upsertProduct(product)}
      />
    </div>
  );
}

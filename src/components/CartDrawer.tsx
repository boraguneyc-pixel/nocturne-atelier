"use client";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Gift,
  Minus,
  Plus,
  ShieldAlert,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  DICTIONARY,
  FLAT_SHIPPING_COST,
  FREE_SHIPPING_THRESHOLD,
  PAYMENT_METHODS,
  PROMO_CODE,
  PROMO_RATE,
  formatCurrency,
  formatDateTime,
} from "@/lib/i18n";
import { nocturneActions, useNocturneStore } from "@/lib/store";
import type { DemoOrder, PaymentMethodId } from "@/lib/types";
import { DemoGiroCodeSvg } from "./DemoGiroCodeSvg";
import { useAtelierUI } from "./UIContext";

type DrawerStep = "bag" | "checkout" | "receipt";

export function CartDrawer() {
  const store = useNocturneStore();
  const dict = DICTIONARY[store.locale];
  const { cartOpen, closeCart } = useAtelierUI();

  const [step, setStep] = useState<DrawerStep>("bag");
  const [giftWrap, setGiftWrap] = useState(true);
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState(false);

  // Simulated DE Checkout state
  const [customerName, setCustomerName] = useState("Elena Schwarz");
  const [customerEmail, setCustomerEmail] = useState("elena.schwarz@example.de");
  const [postalCode, setPostalCode] = useState("04109");
  const [city, setCity] = useState("Leipzig");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>("sepa");
  const [formError, setFormError] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<DemoOrder | null>(null);

  useEffect(() => {
    if (!cartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cartOpen, closeCart]);

  if (!cartOpen) return null;

  const lineItems = store.cart
    .map((line) => {
      const product = store.products.find((p) => p.id === line.productId);
      if (!product) return null;
      return {
        ...line,
        product,
        maxStock: product.variants[line.variant] ?? 0,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = lineItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const discountAmount =
    appliedPromo === PROMO_CODE
      ? Math.round(subtotal * PROMO_RATE * 100) / 100
      : 0;
  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const shippingCost =
    lineItems.length === 0 ||
    paymentMethod === "click-collect" ||
    discountedSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : FLAT_SHIPPING_COST;
  const total = Math.round((discountedSubtotal + shippingCost) * 100) / 100;

  const shippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal);
  const shippingProgress = Math.min(
    100,
    Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const handleApplyPromo = () => {
    const clean = promoInput.trim().toUpperCase();
    if (clean === PROMO_CODE) {
      setAppliedPromo(PROMO_CODE);
      setPromoError(false);
    } else {
      setPromoError(true);
    }
  };

  const handlePlaceOrder = () => {
    if (!customerName.trim() || !customerEmail.trim() || !city.trim()) {
      setFormError(true);
      return;
    }
    setFormError(false);
    const created = nocturneActions.placeDemoOrder({
      customerName,
      customerEmail,
      postalCode: postalCode || "10115",
      city,
      paymentMethod,
      promoCode: appliedPromo,
      giftWrap,
    });
    if (created) {
      setConfirmedOrder(created);
      setStep("receipt");
    }
  };

  const handleCloseAndReset = () => {
    closeCart();
    window.setTimeout(() => {
      setStep("bag");
    }, 150);
  };

  const getPaymentName = (id: PaymentMethodId) =>
    PAYMENT_METHODS.find((m) => m.id === id)?.name[store.locale] ?? id;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={dict.cart.title}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#07060A]/80 backdrop-blur-sm"
        onClick={handleCloseAndReset}
      />

      {/* Dark Slide-Over Panel */}
      <div className="relative z-10 flex h-full w-full max-w-[470px] flex-col border-l border-[#2A2438] bg-[#110F16] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#2A2438] px-5 py-4">
          <div className="flex items-center gap-2.5">
            {step === "checkout" && (
              <button
                type="button"
                onClick={() => setStep("bag")}
                aria-label={dict.cart.backToBag}
                className="flex h-7 w-7 cursor-pointer items-center justify-center border border-[#2A2438] bg-[#191622] text-[#A49BB5] hover:text-[#F4EFE6]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
            )}
            <h2 className="font-mono text-xs tracking-[0.2em] text-[#F4EFE6]">
              {step === "bag"
                ? `${dict.cart.title} [${lineItems.reduce((s, i) => s + i.quantity, 0)}]`
                : step === "checkout"
                  ? dict.cart.checkoutTitle
                  : dict.cart.receiptTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseAndReset}
            aria-label={dict.nav.close}
            className="flex h-8 w-8 cursor-pointer items-center justify-center border border-[#2A2438] bg-[#191622] text-[#F4EFE6] transition-colors hover:border-[#FF5C1A] hover:text-[#FF5C1A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* STEP 1: BAG */}
        {step === "bag" && (
          <>
            {/* Free DHL GoGreen Shipping Bar */}
            <div className="border-b border-[#2A2438] bg-[#0B0910] px-5 py-3.5">
              <div className="flex items-center gap-2 text-xs text-[#F4EFE6]">
                <Truck className="h-3.5 w-3.5 shrink-0 text-[#FF5C1A]" />
                {shippingRemaining === 0 && lineItems.length > 0 ? (
                  <span>{dict.cart.shippingUnlocked}</span>
                ) : (
                  <span>
                    {dict.cart.shippingRemainingPrefix}{" "}
                    <strong className="font-mono-tabular text-[#FF5C1A]">
                      {formatCurrency(
                        lineItems.length === 0 ? FREE_SHIPPING_THRESHOLD : shippingRemaining,
                        store.locale
                      )}
                    </strong>{" "}
                    {dict.cart.shippingRemainingSuffix}
                  </span>
                )}
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden bg-[#191622]">
                <div
                  className="h-full bg-[#FF5C1A] transition-all duration-500"
                  style={{ width: `${lineItems.length === 0 ? 0 : shippingProgress}%` }}
                />
              </div>
            </div>

            {lineItems.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <p className="font-display text-xl tracking-[0.08em] text-[#F4EFE6]">
                  {dict.cart.emptyTitle}
                </p>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#A49BB5]">
                  {dict.cart.emptyBody}
                </p>
                <button
                  type="button"
                  onClick={closeCart}
                  className="mt-6 cursor-pointer border border-[#FF5C1A] bg-[#FF5C1A]/15 px-5 py-2.5 font-mono text-xs tracking-[0.16em] text-[#FF5C1A] transition-colors hover:bg-[#FF5C1A] hover:text-[#07060A]"
                >
                  {dict.cart.continueShopping.toUpperCase()}
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto p-5">
                  {/* Cart Lines */}
                  <ul className="space-y-3">
                    {lineItems.map((item) => (
                      <li
                        key={`${item.productId}-${item.variant}`}
                        className="flex gap-3.5 border border-[#2A2438] bg-[#0B0910] p-3"
                      >
                        <div className="relative h-24 w-18 shrink-0 overflow-hidden bg-[#191622]">
                          <Image
                            src={item.product.image}
                            alt={item.product.name[store.locale]}
                            fill
                            sizes="72px"
                            className="object-cover"
                          />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/product/${item.product.id}`}
                                onClick={closeCart}
                                className="truncate text-xs font-medium text-[#F4EFE6] hover:text-[#FF5C1A]"
                              >
                                {item.product.name[store.locale]}
                              </Link>
                              <button
                                type="button"
                                onClick={() =>
                                  nocturneActions.removeFromCart(
                                    item.productId,
                                    item.variant
                                  )
                                }
                                aria-label="Remove item"
                                className="cursor-pointer text-[#A49BB5] hover:text-[#DC2626]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <p className="mt-1 font-mono text-[10px] tracking-[0.12em] text-[#A49BB5]">
                              {item.variant} · {item.product.sku}
                            </p>
                          </div>

                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#2A2438] bg-[#110F16]">
                              <button
                                type="button"
                                onClick={() =>
                                  nocturneActions.updateCartQuantity(
                                    item.productId,
                                    item.variant,
                                    item.quantity - 1
                                  )
                                }
                                aria-label="Decrease quantity"
                                className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#A49BB5] hover:text-[#F4EFE6]"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-7 text-center font-mono-tabular text-xs text-[#F4EFE6]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                disabled={item.quantity >= item.maxStock}
                                onClick={() =>
                                  nocturneActions.updateCartQuantity(
                                    item.productId,
                                    item.variant,
                                    item.quantity + 1
                                  )
                                }
                                aria-label="Increase quantity"
                                className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#A49BB5] hover:text-[#F4EFE6] disabled:cursor-not-allowed disabled:opacity-35"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <span className="font-mono-tabular text-xs text-[#F4EFE6]">
                              {formatCurrency(
                                item.product.price * item.quantity,
                                store.locale
                              )}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Optional Black Wax Seal Gift Wrap Toggle */}
                  <div className="border border-[#2A2438] bg-[#191622]/55 p-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <Gift className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C1A]" />
                        <div>
                          <p className="text-xs font-medium text-[#F4EFE6]">
                            {dict.cart.giftWrapTitle}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-relaxed text-[#A49BB5]">
                            {dict.cart.giftWrapDesc}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={giftWrap}
                        aria-label={dict.cart.giftWrapTitle}
                        onClick={() => setGiftWrap((v) => !v)}
                        className={`relative h-5 w-10 shrink-0 cursor-pointer rounded-full border transition-colors ${
                          giftWrap
                            ? "border-[#FF5C1A] bg-[#FF5C1A]"
                            : "border-[#52466B] bg-[#07060A]"
                        }`}
                      >
                        <span
                          className={`block h-3.5 w-3.5 rounded-full bg-[#07060A] transition-transform ${
                            giftWrap ? "translate-x-5" : "translate-x-0.5 bg-[#A49BB5]"
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Promo Code SPOOKY15 */}
                  <div className="border border-[#2A2438] bg-[#0B0910] p-3.5">
                    <label
                      htmlFor="promo-code-input"
                      className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-[#A49BB5]"
                    >
                      <Tag className="h-3 w-3 text-[#FF5C1A]" />
                      <span>{dict.cart.promoLabel}</span>
                    </label>

                    {appliedPromo ? (
                      <div className="mt-2.5 flex items-center justify-between border border-[#FF5C1A]/50 bg-[#FF5C1A]/10 px-3 py-2">
                        <span className="font-mono text-xs text-[#FF5C1A]">
                          {dict.cart.promoApplied}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setAppliedPromo(null);
                            setPromoInput("");
                          }}
                          className="cursor-pointer font-mono text-[10px] tracking-[0.12em] text-[#A49BB5] hover:text-[#F4EFE6]"
                        >
                          {dict.cart.promoRemove}
                        </button>
                      </div>
                    ) : (
                      <div className="mt-2 flex gap-2">
                        <input
                          id="promo-code-input"
                          type="text"
                          value={promoInput}
                          onChange={(e) => {
                            setPromoInput(e.target.value);
                            setPromoError(false);
                          }}
                          placeholder={dict.cart.promoPlaceholder}
                          className="min-w-0 flex-1 border border-[#2A2438] bg-[#110F16] px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#F4EFE6] placeholder-[#A49BB5]/55 focus:border-[#FF5C1A] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleApplyPromo}
                          className="cursor-pointer border border-[#2A2438] bg-[#191622] px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-[#F4EFE6] transition-colors hover:border-[#FF5C1A] hover:text-[#FF5C1A]"
                        >
                          {dict.cart.promoApply}
                        </button>
                      </div>
                    )}

                    {promoError && (
                      <p className="mt-2 font-mono text-[10px] text-[#FF5C1A]">
                        {dict.cart.promoInvalid}
                      </p>
                    )}
                  </div>
                </div>

                {/* Bag Footer Summary */}
                <div className="border-t border-[#2A2438] bg-[#0B0910] p-5">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-[#A49BB5]">
                      <span>{dict.cart.subtotal}</span>
                      <span className="font-mono-tabular text-[#F4EFE6]">
                        {formatCurrency(subtotal, store.locale)}
                      </span>
                    </div>

                    {discountAmount > 0 && (
                      <div className="flex justify-between text-[#FF5C1A]">
                        <span>{dict.cart.discount}</span>
                        <span className="font-mono-tabular">
                          −{formatCurrency(discountAmount, store.locale)}
                        </span>
                      </div>
                    )}

                    {giftWrap && (
                      <div className="flex justify-between text-[#A49BB5]">
                        <span>{dict.cart.giftWrapLine}</span>
                        <span className="font-mono-tabular text-[#F4EFE6]">
                          {formatCurrency(0, store.locale)}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between text-[#A49BB5]">
                      <span>{dict.cart.shipping}</span>
                      <span className="font-mono-tabular text-[#F4EFE6]">
                        {shippingCost === 0
                          ? dict.cart.free
                          : formatCurrency(shippingCost, store.locale)}
                      </span>
                    </div>

                    <div className="flex justify-between border-t border-[#2A2438] pt-2.5 text-sm font-medium text-[#F4EFE6]">
                      <span>{dict.cart.total}</span>
                      <span className="font-mono-tabular text-base text-[#F4EFE6]">
                        {formatCurrency(total, store.locale)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep("checkout")}
                    className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 bg-[#FF5C1A] px-5 py-3.5 font-mono text-xs font-medium tracking-[0.16em] text-[#07060A] transition-colors hover:bg-[#ff7238]"
                  >
                    <span>{dict.cart.proceedCheckout.toUpperCase()}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {/* STEP 2: SIMULATED GERMAN CHECKOUT */}
        {step === "checkout" && (
          <>
            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              {/* Zero-Backend Banner */}
              <div className="flex items-start gap-2.5 border border-[#FF5C1A]/50 bg-[#FF5C1A]/10 p-3 text-[11px] leading-relaxed text-[#F4EFE6]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C1A]" />
                <span>{dict.cart.demoBanner}</span>
              </div>

              {/* Recipient Fields */}
              <div className="space-y-3">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#A49BB5]">
                  {dict.cart.customerSection}
                </p>

                <div className="grid grid-cols-1 gap-2.5">
                  <div>
                    <label
                      htmlFor="demo-name"
                      className="mb-1 block font-mono text-[10px] text-[#A49BB5]"
                    >
                      {dict.cart.nameLabel}
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full border border-[#2A2438] bg-[#0B0910] px-3 py-2 text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-email"
                      className="mb-1 block font-mono text-[10px] text-[#A49BB5]"
                    >
                      {dict.cart.emailLabel}
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full border border-[#2A2438] bg-[#0B0910] px-3 py-2 text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label
                        htmlFor="demo-plz"
                        className="mb-1 block font-mono text-[10px] text-[#A49BB5]"
                      >
                        {dict.cart.postalLabel}
                      </label>
                      <input
                        id="demo-plz"
                        type="text"
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        className="w-full border border-[#2A2438] bg-[#0B0910] px-3 py-2 font-mono-tabular text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
                      />
                    </div>
                    <div className="col-span-2">
                      <label
                        htmlFor="demo-city"
                        className="mb-1 block font-mono text-[10px] text-[#A49BB5]"
                      >
                        {dict.cart.cityLabel}
                      </label>
                      <input
                        id="demo-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full border border-[#2A2438] bg-[#0B0910] px-3 py-2 text-xs text-[#F4EFE6] focus:border-[#FF5C1A] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 6 Simulated German Payment Methods */}
              <div className="space-y-2.5">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#A49BB5]">
                  {dict.cart.paymentSection}
                </p>

                <div className="space-y-2">
                  {PAYMENT_METHODS.map((method) => {
                    const selected = paymentMethod === method.id;
                    return (
                      <div key={method.id}>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod(method.id)}
                          aria-pressed={selected}
                          className={`flex w-full cursor-pointer items-start justify-between gap-3 border p-3 text-left transition-colors ${
                            selected
                              ? "border-[#FF5C1A] bg-[#191622]"
                              : "border-[#2A2438] bg-[#0B0910] hover:border-[#52466B]"
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span
                              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                                selected
                                  ? "border-[#FF5C1A]"
                                  : "border-[#52466B]"
                              }`}
                            >
                              {selected && (
                                <span className="h-2 w-2 rounded-full bg-[#FF5C1A]" />
                              )}
                            </span>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs font-medium text-[#F4EFE6]">
                                  {method.name[store.locale]}
                                </span>
                                <span
                                  className={`border px-1.5 py-0.5 font-mono text-[9px] tracking-[0.1em] ${
                                    method.id === "sepa"
                                      ? "border-[#FF5C1A]/60 bg-[#FF5C1A]/15 text-[#FF5C1A]"
                                      : "border-[#2A2438] bg-[#110F16] text-[#A49BB5]"
                                  }`}
                                >
                                  {method.badge[store.locale]}
                                </span>
                              </div>
                              <p className="mt-1 text-[11px] leading-snug text-[#A49BB5]">
                                {method.description[store.locale]}
                              </p>
                            </div>
                          </div>
                        </button>

                        {/* Expanded SEPA Vorkasse + Fictional DE00 IBAN + Non-Scannable Demo GiroCode */}
                        {method.id === "sepa" && selected && (
                          <div className="mt-2 border border-[#FF5C1A]/50 bg-[#0B0910] p-3.5">
                            <p className="font-mono text-[10px] tracking-[0.14em] text-[#FF5C1A]">
                              {dict.cart.sepaBoxTitle}
                            </p>
                            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
                              <div className="flex-1 space-y-2 font-mono text-[11px]">
                                <div>
                                  <p className="text-[9px] tracking-[0.14em] text-[#A49BB5]">
                                    {dict.cart.sepaIbanLabel}
                                  </p>
                                  <p className="font-mono-tabular text-[#F4EFE6]">
                                    DE00 0000 0000 0000 0000 00
                                  </p>
                                </div>
                                <div>
                                  <p className="text-[9px] tracking-[0.14em] text-[#A49BB5]">
                                    {dict.cart.sepaBicLabel}
                                  </p>
                                  <p className="text-[#F4EFE6]">NOCDEMOXXXX</p>
                                </div>
                                <div>
                                  <p className="text-[9px] tracking-[0.14em] text-[#A49BB5]">
                                    {dict.cart.sepaRecipientLabel}
                                  </p>
                                  <p className="text-[#F4EFE6]">NOCTURNE Atelier (Demo)</p>
                                </div>
                                <div>
                                  <p className="text-[9px] tracking-[0.14em] text-[#A49BB5]">
                                    {dict.cart.sepaRefLabel}
                                  </p>
                                  <p className="text-[#FF5C1A]">NOC-DEMO-XXXX</p>
                                </div>
                              </div>

                              <DemoGiroCodeSvg
                                caption={dict.cart.girocodeCaption}
                                warnLabel={dict.cart.girocodeWarn}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {formError && (
                <p role="alert" className="font-mono text-xs text-[#DC2626]">
                  {dict.cart.fillRequired}
                </p>
              )}
            </div>

            {/* Checkout Submit Footer */}
            <div className="border-t border-[#2A2438] bg-[#0B0910] p-5">
              <div className="mb-3 flex items-baseline justify-between text-sm">
                <span className="text-[#A49BB5]">{dict.cart.total}</span>
                <span className="font-mono-tabular text-lg font-medium text-[#F4EFE6]">
                  {formatCurrency(total, store.locale)}
                </span>
              </div>
              <button
                type="button"
                onClick={handlePlaceOrder}
                className="flex w-full cursor-pointer items-center justify-center gap-2 bg-[#FF5C1A] px-5 py-3.5 font-mono text-xs font-medium tracking-[0.16em] text-[#07060A] transition-colors hover:bg-[#ff7238]"
              >
                <span>{dict.cart.placeOrder.toUpperCase()}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </>
        )}

        {/* STEP 3: NOC-DEMO-XXXX DIGITAL RECEIPT */}
        {step === "receipt" && confirmedOrder && (
          <div className="flex flex-1 flex-col justify-between overflow-y-auto p-5">
            <div className="space-y-5">
              <div className="border border-[#FF5C1A]/55 bg-[#FF5C1A]/10 p-4">
                <div className="flex items-center gap-2 text-[#FF5C1A]">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-mono text-xs tracking-[0.18em]">
                    {dict.cart.receiptTitle}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#F4EFE6]/90">
                  {dict.cart.receiptSubtitle}
                </p>
              </div>

              {/* Digital Receipt Card */}
              <div className="border border-[#2A2438] bg-[#0B0910] p-4">
                <div className="flex items-baseline justify-between border-b border-[#2A2438] pb-3">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#A49BB5]">
                      {dict.cart.receiptOrderNo}
                    </p>
                    <p className="mt-0.5 font-mono-tabular text-lg font-semibold text-[#FF5C1A]">
                      {confirmedOrder.id}
                    </p>
                  </div>
                  <span className="font-mono-tabular text-[10px] text-[#A49BB5]">
                    {formatDateTime(confirmedOrder.createdAt, store.locale)}
                  </span>
                </div>

                <div className="mt-3 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#A49BB5]">{dict.admin.orderCustomer}</span>
                    <span className="text-[#F4EFE6]">
                      {confirmedOrder.customerName} · {confirmedOrder.postalCode}{" "}
                      {confirmedOrder.city}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#A49BB5]">{dict.cart.receiptPayment}</span>
                    <span className="font-mono text-[11px] text-[#F4EFE6]">
                      {getPaymentName(confirmedOrder.paymentMethod)}
                    </span>
                  </div>
                  {confirmedOrder.giftWrap && (
                    <div className="flex items-center gap-1.5 pt-1 text-[11px] text-[#FF5C1A]">
                      <Gift className="h-3.5 w-3.5" />
                      <span>{dict.cart.receiptGiftWrap}</span>
                    </div>
                  )}
                </div>

                <ul className="mt-4 space-y-2 border-t border-[#2A2438] pt-3">
                  {confirmedOrder.items.map((item) => (
                    <li
                      key={`${item.productId}-${item.variant}`}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="truncate text-[#F4EFE6]">
                        {item.quantity}× {item.name[store.locale]}{" "}
                        <span className="font-mono text-[10px] text-[#A49BB5]">
                          ({item.variant})
                        </span>
                      </span>
                      <span className="shrink-0 font-mono-tabular text-[#F4EFE6]">
                        {formatCurrency(item.unitPrice * item.quantity, store.locale)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 space-y-1 border-t border-[#2A2438] pt-3 text-xs">
                  {confirmedOrder.discountAmount > 0 && (
                    <div className="flex justify-between text-[#FF5C1A]">
                      <span>{dict.cart.discount}</span>
                      <span className="font-mono-tabular">
                        −{formatCurrency(confirmedOrder.discountAmount, store.locale)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#A49BB5]">
                    <span>{dict.cart.shipping}</span>
                    <span className="font-mono-tabular text-[#F4EFE6]">
                      {confirmedOrder.shippingCost === 0
                        ? dict.cart.free
                        : formatCurrency(confirmedOrder.shippingCost, store.locale)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1.5 text-sm font-medium text-[#F4EFE6]">
                    <span>{dict.cart.total}</span>
                    <span className="font-mono-tabular text-base">
                      {formatCurrency(confirmedOrder.total, store.locale)}
                    </span>
                  </div>
                </div>
              </div>

              <p className="font-mono text-[10px] tracking-[0.12em] text-[#A49BB5]">
                {dict.cart.receiptStockNote}
              </p>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-[#2A2438] pt-4">
              <Link
                href="/admin"
                onClick={handleCloseAndReset}
                className="flex w-full items-center justify-center gap-2 border border-[#FF5C1A] bg-[#FF5C1A]/15 py-3 font-mono text-xs tracking-[0.16em] text-[#FF5C1A] transition-colors hover:bg-[#FF5C1A] hover:text-[#07060A]"
              >
                <span>{dict.cart.viewAdminOrders.toUpperCase()}</span>
              </Link>
              <button
                type="button"
                onClick={handleCloseAndReset}
                className="w-full cursor-pointer border border-[#2A2438] bg-[#191622] py-3 font-mono text-xs tracking-[0.16em] text-[#F4EFE6] transition-colors hover:border-[#52466B]"
              >
                {dict.cart.closeReceipt.toUpperCase()}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

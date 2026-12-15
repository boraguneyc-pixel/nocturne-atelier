"use client";

import { Heart, Menu, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { DICTIONARY } from "@/lib/i18n";
import { nocturneActions, useNocturneStore } from "@/lib/store";
import { useAtelierUI } from "./UIContext";

export function AtelierHeader() {
  const store = useNocturneStore();
  const dict = DICTIONARY[store.locale];
  const pathname = usePathname();
  const router = useRouter();
  const { openCart, openEditionGuide, setSavedOnly } = useAtelierUI();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const bagCount = store.cart.reduce((sum, item) => sum + item.quantity, 0);
  const savedCount = store.wishlist.length;

  const handleSavedClick = () => {
    setSavedOnly(true);
    if (pathname !== "/") {
      router.push("/#collection");
    } else {
      const el = document.getElementById("collection");
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Transparency Micro-Bar */}
      <div className="border-b border-[#2A2438]/90 bg-[#07060A]/95 px-2.5 py-1.5 text-center backdrop-blur-md sm:px-3">
        <p className="mx-auto max-w-[1440px] font-mono text-[9px] leading-tight tracking-[0.06em] text-[#A49BB5] sm:text-[11px] sm:leading-snug sm:tracking-[0.12em]">
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#FF5C1A] align-middle sm:mr-2" />
          {dict.transparencyBar}
        </p>
      </div>

      {/* Main Floating Glass Navigation */}
      <div className="border-b border-[#2A2438]/70 bg-[#07060A]/70 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 px-3 sm:h-16 sm:gap-3 sm:px-6 lg:px-10">
          {/* Brand Wordmark */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
            aria-label="NOCTURNE Home"
          >
            <span className="font-display text-[15px] font-medium tracking-[0.2em] text-[#F4EFE6] transition-colors group-hover:text-[#FF5C1A] sm:text-xl sm:tracking-[0.26em]">
              NOCTURNE
            </span>
            <span className="hidden border-l border-[#2A2438] pl-2.5 font-mono text-[10px] tracking-[0.18em] text-[#A49BB5] xl:inline">
              ALLHALLOWS
            </span>
          </Link>

          {/* Center Editorial Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 md:flex"
          >
            <Link
              href="/#collection"
              className="font-mono text-[11px] tracking-[0.18em] text-[#A49BB5] transition-colors hover:text-[#F4EFE6]"
            >
              {dict.nav.collection}
            </Link>
            <span className="text-[#2A2438]" aria-hidden="true">
              ·
            </span>
            <Link
              href="/#lookbook"
              className="font-mono text-[11px] tracking-[0.18em] text-[#A49BB5] transition-colors hover:text-[#F4EFE6]"
            >
              {dict.nav.lookbook}
            </Link>
            <span className="text-[#2A2438]" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              onClick={openEditionGuide}
              className="cursor-pointer font-mono text-[11px] tracking-[0.18em] text-[#A49BB5] transition-colors hover:text-[#F4EFE6]"
            >
              {dict.nav.editionGuide}
            </button>
            <span className="text-[#2A2438]" aria-hidden="true">
              ·
            </span>
            <Link
              href="/admin"
              className={`font-mono text-[11px] tracking-[0.18em] transition-colors ${
                pathname === "/admin"
                  ? "text-[#FF5C1A]"
                  : "text-[#A49BB5] hover:text-[#F4EFE6]"
              }`}
            >
              {dict.nav.admin}
            </Link>
          </nav>

          {/* Right Controls: EN/DE + Saved + BAG [0] + Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            {/* Instant EN / DE Switch */}
            <div
              role="group"
              aria-label="Language Selector"
              className="flex items-center border border-[#2A2438] bg-[#110F16]/90 p-0.5"
            >
              <button
                type="button"
                onClick={() => nocturneActions.setLocale("en")}
                aria-pressed={store.locale === "en"}
                className={`cursor-pointer px-1.5 py-1 font-mono text-[10px] tracking-[0.1em] transition-colors sm:px-2 sm:tracking-[0.14em] ${
                  store.locale === "en"
                    ? "bg-[#191622] text-[#F4EFE6] shadow-[inset_0_-1px_0_#FF5C1A]"
                    : "text-[#A49BB5] hover:text-[#F4EFE6]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => nocturneActions.setLocale("de")}
                aria-pressed={store.locale === "de"}
                className={`cursor-pointer px-1.5 py-1 font-mono text-[10px] tracking-[0.1em] transition-colors sm:px-2 sm:tracking-[0.14em] ${
                  store.locale === "de"
                    ? "bg-[#191622] text-[#F4EFE6] shadow-[inset_0_-1px_0_#FF5C1A]"
                    : "text-[#A49BB5] hover:text-[#F4EFE6]"
                }`}
              >
                DE
              </button>
            </div>

            {/* Wishlist Counter */}
            <button
              type="button"
              onClick={handleSavedClick}
              aria-label={`${dict.nav.saved} (${savedCount})`}
              className="flex cursor-pointer items-center gap-1 border border-[#2A2438] bg-[#110F16]/85 px-2 py-1.5 font-mono text-[11px] text-[#A49BB5] transition-colors hover:border-[#52466B] hover:text-[#F4EFE6] sm:gap-1.5 sm:px-2.5"
            >
              <Heart
                className={`h-3.5 w-3.5 ${
                  savedCount > 0 ? "fill-[#FF5C1A] text-[#FF5C1A]" : "text-[#A49BB5]"
                }`}
              />
              <span className="font-mono-tabular">{savedCount}</span>
            </button>

            {/* Bag Button */}
            <button
              type="button"
              onClick={openCart}
              aria-label={`${dict.nav.bag} [${bagCount}]`}
              className="flex cursor-pointer items-center gap-1 border border-[#2A2438] bg-[#110F16]/90 px-2 py-1.5 font-mono text-[11px] tracking-[0.08em] text-[#F4EFE6] transition-colors hover:border-[#FF5C1A] sm:gap-1.5 sm:px-3 sm:tracking-[0.12em]"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#FF5C1A]" />
              <span className="hidden sm:inline">{dict.nav.bag}</span>
              <span
                className={`font-mono-tabular ${
                  bagCount > 0 ? "text-[#FF5C1A]" : "text-[#A49BB5]"
                }`}
              >
                [{bagCount}]
              </span>
            </button>

            {/* Mobile Nav Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? dict.nav.close : dict.nav.menu}
              aria-expanded={mobileMenuOpen}
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-[#2A2438] bg-[#110F16] text-[#F4EFE6] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="border-t border-[#2A2438] bg-[#110F16]/98 px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-3">
              <Link
                href="/#collection"
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-[#2A2438]/60 pb-2.5 font-mono text-xs tracking-[0.18em] text-[#F4EFE6]"
              >
                {dict.nav.collection}
              </Link>
              <Link
                href="/#lookbook"
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-[#2A2438]/60 pb-2.5 font-mono text-xs tracking-[0.18em] text-[#F4EFE6]"
              >
                {dict.nav.lookbook}
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openEditionGuide();
                }}
                className="border-b border-[#2A2438]/60 pb-2.5 text-left font-mono text-xs tracking-[0.18em] text-[#F4EFE6]"
              >
                {dict.nav.editionGuide}
              </button>
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="font-mono text-xs tracking-[0.18em] text-[#FF5C1A]"
              >
                {dict.nav.admin} ↗
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

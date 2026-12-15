"use client";

import Link from "next/link";
import { DICTIONARY } from "@/lib/i18n";
import { nocturneActions, useNocturneStore } from "@/lib/store";
import { useAtelierUI } from "./UIContext";

export function AtelierFooter() {
  const store = useNocturneStore();
  const dict = DICTIONARY[store.locale];
  const { openEditionGuide, openCart } = useAtelierUI();

  return (
    <footer className="border-t border-[#2A2438] bg-[#0B0910] text-[#A49BB5]">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Colophon Brand Block */}
          <div className="md:col-span-5">
            <p className="font-mono text-[10px] tracking-[0.22em] text-[#FF5C1A]">
              {dict.footer.colophonTitle}
            </p>
            <h2 className="mt-2 font-display text-2xl tracking-[0.26em] text-[#F4EFE6]">
              NOCTURNE
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#A49BB5]">
              {dict.footer.tagline}
            </p>
            <div className="mt-5 border border-[#2A2438] bg-[#110F16] p-3.5">
              <p className="font-mono text-[11px] leading-relaxed text-[#F4EFE6]/90">
                {dict.transparencyBar}
              </p>
            </div>
          </div>

          {/* Navigation Index */}
          <div className="md:col-span-3">
            <p className="font-mono text-[10px] tracking-[0.22em] text-[#A49BB5]">
              {dict.footer.navHeading}
            </p>
            <ul className="mt-4 space-y-2.5 font-mono text-xs tracking-[0.14em]">
              <li>
                <Link href="/#collection" className="transition-colors hover:text-[#F4EFE6]">
                  {dict.nav.collection}
                </Link>
              </li>
              <li>
                <Link href="/#lookbook" className="transition-colors hover:text-[#F4EFE6]">
                  {dict.nav.lookbook}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openEditionGuide}
                  className="cursor-pointer transition-colors hover:text-[#F4EFE6]"
                >
                  {dict.nav.editionGuide}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openCart}
                  className="cursor-pointer transition-colors hover:text-[#F4EFE6]"
                >
                  {dict.nav.bag}
                </button>
              </li>
              <li>
                <Link href="/admin" className="text-[#FF5C1A] transition-colors hover:text-[#F4EFE6]">
                  {dict.nav.admin} ↗
                </Link>
              </li>
            </ul>
          </div>

          {/* Local Persistence + Language Toggle */}
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] tracking-[0.22em] text-[#A49BB5]">
              {dict.footer.demoHeading}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#A49BB5]">
              {dict.footer.demoNote}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#A49BB5]">
                {dict.footer.languageLabel}:
              </span>
              <div className="inline-flex border border-[#2A2438] bg-[#110F16] p-0.5">
                <button
                  type="button"
                  onClick={() => nocturneActions.setLocale("en")}
                  className={`cursor-pointer px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] transition-colors ${
                    store.locale === "en"
                      ? "bg-[#191622] text-[#F4EFE6] shadow-[inset_0_-1px_0_#FF5C1A]"
                      : "text-[#A49BB5] hover:text-[#F4EFE6]"
                  }`}
                >
                  ENGLISH (EN)
                </button>
                <button
                  type="button"
                  onClick={() => nocturneActions.setLocale("de")}
                  className={`cursor-pointer px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] transition-colors ${
                    store.locale === "de"
                      ? "bg-[#191622] text-[#F4EFE6] shadow-[inset_0_-1px_0_#FF5C1A]"
                      : "text-[#A49BB5] hover:text-[#F4EFE6]"
                  }`}
                >
                  DEUTSCH (DE)
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#2A2438]/70 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] tracking-[0.14em] text-[#A49BB5]/80">
            {dict.footer.rights}
          </p>
          <p className="font-mono text-[10px] tracking-[0.14em] text-[#A49BB5]/70">
            NEXT.JS APP ROUTER · TAILWIND V4 · ZERO BACKEND
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DICTIONARY, formatCurrency } from "@/lib/i18n";
import { useNocturneStore } from "@/lib/store";
import { useAtelierUI } from "./UIContext";

export function HeroSection() {
  const store = useNocturneStore();
  const dict = DICTIONARY[store.locale];
  const { openQuickView } = useAtelierUI();

  const lookIndexProducts = store.products.filter((p) => Boolean(p.lookIndexPin));

  return (
    <section
      aria-label="NOCTURNE Allhallows Editorial Hero"
      className="relative isolate flex min-h-[86vh] w-full flex-col justify-end overflow-hidden bg-[#07060A] pt-28 lg:h-[90vh] lg:min-h-[680px] lg:max-h-[960px]"
    >
      {/* Full-bleed campaign image positioned to preserve generous headroom above models */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src="/images/hero-allhallows.webp"
          alt="NOCTURNE Allhallows Editions candlelit gothic limestone atelier"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[66%_14%] sm:object-[60%_15%] lg:object-[54%_16%]"
        />
        {/* Subtle top veil for floating header clarity */}
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#07060A]/80 via-[#07060A]/30 to-transparent" />
        {/* Left negative-space vignette for bottom-left typography */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07060A]/85 via-[#07060A]/30 to-transparent" />
        {/* Smooth bottom vignette transitioning cleanly into canvas */}
        <div className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#07060A] via-[#07060A]/65 to-transparent" />
      </div>

      {/* Interactive Look Index Pins on Desktop / Tablet */}
      <div className="pointer-events-none absolute inset-0 z-10 hidden md:block">
        {lookIndexProducts.map((product) => {
          const pin = product.lookIndexPin;
          if (!pin) return null;
          return (
            <button
              key={product.id}
              type="button"
              onClick={() => openQuickView(product.id)}
              style={{
                left: `${pin.xPercent}%`,
                top: `${pin.yPercent}%`,
              }}
              className="group pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
            >
              <span className="flex items-center gap-2 border border-[#2A2438] bg-[#110F16]/85 px-2.5 py-1.5 backdrop-blur-md transition-all duration-300 group-hover:border-[#FF5C1A] group-hover:bg-[#191622]/95">
                <span className="ember-pulse h-2 w-2 shrink-0 rounded-full bg-[#FF5C1A]" />
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#FF5C1A]">
                  {pin.code}
                </span>
                <span className="whitespace-nowrap font-mono text-[10px] tracking-[0.1em] text-[#F4EFE6]">
                  {pin.label[store.locale]}
                </span>
                <span className="hidden border-l border-[#2A2438] pl-2 font-mono-tabular text-[10px] text-[#A49BB5] xl:inline">
                  {formatCurrency(product.price, store.locale)}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Bottom Foreground Content */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-4 pb-8 pt-24 sm:px-6 sm:pb-12 lg:px-10 lg:pb-14">
        {/* Compact Mobile Look Index Strip */}
        <div className="mb-6 flex flex-wrap items-center gap-2 md:hidden">
          <span className="mr-1 font-mono text-[10px] tracking-[0.18em] text-[#A49BB5]">
            {dict.hero.lookIndexTitle}:
          </span>
          {lookIndexProducts.map((product) => {
            const pin = product.lookIndexPin;
            if (!pin) return null;
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => openQuickView(product.id)}
                className="flex cursor-pointer items-center gap-1.5 border border-[#2A2438] bg-[#110F16]/85 px-2.5 py-1.5 backdrop-blur-md active:border-[#FF5C1A]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF5C1A]" />
                <span className="font-mono text-[10px] text-[#FF5C1A]">{pin.code}</span>
                <span className="font-mono text-[10px] text-[#F4EFE6]">
                  {pin.label[store.locale]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          {/* Bottom-Left Monumental Typography */}
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 border border-[#2A2438] bg-[#110F16]/75 px-3 py-1 backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-[#8B5CF6]" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#FF5C1A] sm:text-[11px]">
                {dict.hero.eyebrow}
              </span>
            </div>

            <h1 className="font-display text-5xl font-normal leading-[0.94] tracking-[0.16em] text-[#F4EFE6] sm:text-7xl lg:text-[86px]">
              NOCTURNE
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#A49BB5] sm:text-[15px]">
              {dict.hero.subtitle}
            </p>
          </div>

          {/* Bottom-Right Dual Editorial CTAs */}
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <a
              href="#collection"
              className="group inline-flex items-center justify-center gap-3 bg-[#FF5C1A] px-6 py-3.5 font-mono text-xs font-medium tracking-[0.18em] text-[#07060A] transition-colors hover:bg-[#ff7238]"
            >
              <span>{dict.hero.exploreCta}</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            </a>

            <Link
              href="/admin"
              className="group inline-flex items-center justify-center gap-2.5 border border-[#2A2438] bg-[#110F16]/85 px-6 py-3.5 font-mono text-xs tracking-[0.18em] text-[#F4EFE6] backdrop-blur-md transition-colors hover:border-[#52466B] hover:bg-[#191622]"
            >
              <span>{dict.hero.adminCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#A49BB5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5C1A]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

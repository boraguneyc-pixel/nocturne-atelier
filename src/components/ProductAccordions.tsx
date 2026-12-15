"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { DICTIONARY } from "@/lib/i18n";
import type { Locale, Product } from "@/lib/types";

interface ProductAccordionsProps {
  product: Product;
  locale: Locale;
}

export function ProductAccordions({ product, locale }: ProductAccordionsProps) {
  const dict = DICTIONARY[locale];
  const [openKey, setOpenKey] = useState<"craft" | "ritual" | "shipping" | null>("craft");

  const items = [
    {
      key: "craft" as const,
      title: dict.product.accCraft,
      body: product.craftNotes[locale],
    },
    {
      key: "ritual" as const,
      title: dict.product.accRitual,
      body: product.ritualNotes[locale],
    },
    {
      key: "shipping" as const,
      title: dict.product.accShipping,
      body: product.shippingNotes[locale],
    },
  ];

  return (
    <div className="divide-y divide-[#2A2438] border-y border-[#2A2438]">
      {items.map((item) => {
        const isOpen = openKey === item.key;
        return (
          <div key={item.key}>
            <button
              type="button"
              onClick={() => setOpenKey(isOpen ? null : item.key)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between py-3.5 text-left font-mono text-[11px] tracking-[0.14em] text-[#F4EFE6] transition-colors hover:text-[#FF5C1A]"
            >
              <span>{item.title.toUpperCase()}</span>
              <ChevronDown
                className={`h-4 w-4 text-[#A49BB5] transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#FF5C1A]" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="pb-4 pr-2 text-xs leading-relaxed text-[#A49BB5]">
                {item.body}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

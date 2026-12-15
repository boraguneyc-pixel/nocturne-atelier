"use client";

import { Ruler, X } from "lucide-react";
import { useEffect } from "react";
import { DICTIONARY } from "@/lib/i18n";
import { useNocturneStore } from "@/lib/store";
import { useAtelierUI } from "./UIContext";

const SIZE_ROWS = [
  { size: "XS", chest: "84–89", height: "160–168", hat: "54–55", cloak: "136" },
  { size: "S", chest: "90–95", height: "166–174", hat: "56–57", cloak: "139" },
  { size: "M", chest: "96–102", height: "172–180", hat: "57–58", cloak: "142" },
  { size: "L", chest: "103–110", height: "178–186", hat: "59–60", cloak: "146" },
  { size: "XL", chest: "111–118", height: "184–192", hat: "61–62", cloak: "150" },
];

export function EditionGuideModal() {
  const store = useNocturneStore();
  const dict = DICTIONARY[store.locale];
  const { editionGuideOpen, closeEditionGuide } = useAtelierUI();

  useEffect(() => {
    if (!editionGuideOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeEditionGuide();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [editionGuideOpen, closeEditionGuide]);

  if (!editionGuideOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={dict.editionGuide.title}
    >
      <div
        className="fixed inset-0 bg-[#07060A]/85 backdrop-blur-md"
        onClick={closeEditionGuide}
      />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden border border-[#2A2438] bg-[#110F16] shadow-2xl">
        {/* Clean Header with Dedicated Non-Overlapping X */}
        <div className="flex items-start justify-between gap-4 border-b border-[#2A2438] px-6 py-5">
          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#FF5C1A]">
              <Ruler className="h-3.5 w-3.5" />
              <span>NOCTURNE · METRIC SPECIFICATIONS (CM)</span>
            </div>
            <h2 className="mt-1.5 font-display text-2xl tracking-[0.08em] text-[#F4EFE6]">
              {dict.editionGuide.title}
            </h2>
            <p className="mt-1 text-xs text-[#A49BB5]">{dict.editionGuide.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={closeEditionGuide}
            aria-label={dict.nav.close}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-[#2A2438] bg-[#191622] text-[#F4EFE6] transition-colors hover:border-[#FF5C1A] hover:text-[#FF5C1A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-6">
          {/* Attire & Millinery Metric Table */}
          <h3 className="font-mono text-[11px] tracking-[0.18em] text-[#F4EFE6]">
            {dict.editionGuide.attireHeading.toUpperCase()}
          </h3>
          <div className="mt-3 overflow-x-auto border border-[#2A2438]">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#2A2438] bg-[#191622] font-mono text-[10px] tracking-[0.14em] text-[#A49BB5]">
                <tr>
                  <th className="px-3.5 py-2.5">{dict.editionGuide.colSize}</th>
                  <th className="px-3.5 py-2.5">{dict.editionGuide.colChest}</th>
                  <th className="px-3.5 py-2.5">{dict.editionGuide.colHeight}</th>
                  <th className="px-3.5 py-2.5">{dict.editionGuide.colHat}</th>
                  <th className="px-3.5 py-2.5">{dict.editionGuide.colCloak}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2A2438]/70 font-mono-tabular text-[#F4EFE6]">
                {SIZE_ROWS.map((row) => (
                  <tr key={row.size} className="hover:bg-[#191622]/40">
                    <td className="px-3.5 py-2.5 font-medium text-[#FF5C1A]">{row.size}</td>
                    <td className="px-3.5 py-2.5">{row.chest}</td>
                    <td className="px-3.5 py-2.5">{row.height}</td>
                    <td className="px-3.5 py-2.5">{row.hat}</td>
                    <td className="px-3.5 py-2.5">{row.cloak}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Object Editions Breakdown */}
          <h3 className="mt-7 font-mono text-[11px] tracking-[0.18em] text-[#F4EFE6]">
            {dict.editionGuide.objectHeading.toUpperCase()}
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="border border-[#2A2438] bg-[#0B0910] p-4">
              <p className="font-mono text-xs tracking-[0.12em] text-[#F4EFE6]">
                {dict.editionGuide.standardTitle}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#A49BB5]">
                {dict.editionGuide.standardDesc}
              </p>
            </div>
            <div className="border border-[#8B5CF6]/50 bg-[#8B5CF6]/10 p-4">
              <p className="font-mono text-xs tracking-[0.12em] text-[#E9DFFF]">
                {dict.editionGuide.collectorTitle}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#A49BB5]">
                {dict.editionGuide.collectorDesc}
              </p>
            </div>
            <div className="border border-[#2A2438] bg-[#0B0910] p-4">
              <p className="font-mono text-xs tracking-[0.12em] text-[#F4EFE6]">
                {dict.editionGuide.osTitle}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#A49BB5]">
                {dict.editionGuide.osDesc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

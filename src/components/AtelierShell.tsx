"use client";

import type { ReactNode } from "react";
import { AtelierFooter } from "./AtelierFooter";
import { AtelierHeader } from "./AtelierHeader";
import { CartDrawer } from "./CartDrawer";
import { EditionGuideModal } from "./EditionGuideModal";
import { QuickViewModal } from "./QuickViewModal";
import { UIProvider } from "./UIContext";

export function AtelierShell({ children }: { children: ReactNode }) {
  return (
    <UIProvider>
      <div className="flex min-h-screen flex-col bg-[#07060A] text-[#F4EFE6]">
        <AtelierHeader />
        <main className="flex-1">{children}</main>
        <AtelierFooter />
        <QuickViewModal />
        <EditionGuideModal />
        <CartDrawer />
      </div>
    </UIProvider>
  );
}

import type { Metadata } from "next";
import { Cinzel, Inter, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { AtelierShell } from "@/components/AtelierShell";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NOCTURNE — Allhallows Editions & Gothic Atelier",
  description:
    "Gothic Luxury / Midnight Atelier Halloween e-commerce & localStorage inventory management portfolio demo. Zero backend, instant EN/DE localization, simulated German checkout.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#07060A] text-[#F4EFE6] antialiased">
        <AtelierShell>{children}</AtelierShell>
      </body>
    </html>
  );
}

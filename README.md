# NOCTURNE — Allhallows Editions & Gothic Atelier

> **Personal Demo / Portfolio Project** · Fictional Halloween Atelier · Zero backend · Data persists locally in `localStorage`  
> **Persönliche Demo / Portfolio-Projekt** · Fiktives Halloween-Atelier · Kein Backend · Daten lokal im `localStorage`

**NOCTURNE** is a Gothic Luxury / Midnight Atelier Halloween e-commerce storefront and client-side inventory management console inspired by **A24 × Diptyque × Rick Owens** Allhallows aesthetics. Built from scratch with **Next.js App Router (Turbopack)**, **TypeScript (strict)**, **Tailwind CSS v4**, and **zero backend** — every catalog edit, variant stock deduction, wishlist save, language switch (`EN / DE`), and simulated German checkout receipt (`NOC-DEMO-XXXX`) persists locally in the browser via SSR-safe `useSyncExternalStore` + `localStorage`.

![NOCTURNE Allhallows Editorial Hero](./docs/screenshots/storefront-hero.png)

---

## Live Preview & Routes

- **Live Demo (Vercel):** [https://nocturne-atelier-two.vercel.app](https://nocturne-atelier-two.vercel.app)
- **GitHub Repository:** [https://github.com/boraguneyc-pixel/nocturne-atelier](https://github.com/boraguneyc-pixel/nocturne-atelier)
- **Storefront (`/`)** — 90vh full-bleed candlelit hero with interactive **Look Index** pins (`[01] Velvet Cloak`, `[02] Obsidian Lantern`, `[03] Bat Candelabra`), sticky `260px` index/filter sidebar, asymmetric frameless editorial gallery (`FIG. 01–02` lead row + 3-column rhythm), and Midnight Atelier Lookbook triptych.
- **Product Dossier (`/product/[id]`)** — 60/40 architectural detail page with live variant stock validation, metric `cm` Edition & Size Guide modal, and 3 collapsible accordions (`Craft & Materials`, `Care & Ritual Notes`, `Shipping & Demo Info`).
- **Studio Admin Console (`/admin`)** — No-login dark operations dashboard with 4 KPI cards, inline unit price inputs, variant stock stepper chips (`0` stock crimson alert), visual stock depth bars, right Slide-Over Editor Drawer, 2-click delete, JSON export, Demo Data reset, and Demo Orders ledger.

---

## Visual Walkthrough

### Editorial Archive & Sticky Index Sidebar
![Storefront Catalog & Sticky Sidebar](./docs/screenshots/storefront-catalog.png)

### Quick-View Modal & Variant Validation
![Product Quick-View Modal](./docs/screenshots/product-modal.png)

### Simulated German Checkout (`SPOOKY15`, Gift Wrap & SEPA Demo GiroCode)
![Cart & Simulated DE Checkout](./docs/screenshots/cart-checkout.png)

### Dark Studio Admin Operations Console (`/admin`)
![Studio Admin Operations Console](./docs/screenshots/admin-panel.png)

### Instant German Localization (`DE` · `385,00 €` Format)
![German Locale View](./docs/screenshots/german-locale.png)

### Responsive Mobile Storefront (`390×844`)
![Mobile Storefront View](./docs/screenshots/mobile-view.png)

---

## Key Features

- **Gothic Luxury Design System**
  - Midnight Pitch `#07060A` canvas, Velvet Charcoal `#110F16` & Smoked Plum `#191622` surfaces, Amethyst Zinc `#2A2438` hairlines, Bone Parchment `#F4EFE6` & Ash Lavender `#A49BB5` inks, Ember Pumpkin `#FF5C1A` interactive accents, Witching Violet `#8B5CF6` limited edition badges, and Crimson Wax `#DC2626` zero-stock alerts.
  - Typography via `next/font/google`: `Cinzel` display serif, `Inter` body sans, and `JetBrains Mono` (`tabular-nums`) for SKUs, prices, dimensions, and receipts.
- **11 Bespoke Studio Editorial Images (`public/images/*.webp`)**
  - Cohesive chiaroscuro campaign hero (`hero-allhallows.webp`, 16:9) plus 10 matched 3:4 dark-plinth studio photographs (`noc-*.webp`).
- **Instant Bilingual Switch (`EN / DE`)**
  - Single-click toggle in the floating header and footer colophon switches all UI copy, product titles/descriptions, accordions, checkout labels, `/admin` console, and localized currency formatting (`€89.00` ↔ `89,00 €`).
- **Simulated German Checkout & Local Stock Deduction**
  - `€99` simulated complimentary DHL GoGreen progress bar (`#FF5C1A`).
  - Optional **Black Wax Seal Gift Wrap (€0.00 Demo)** switch.
  - Working demo promo code **`SPOOKY15`** (`−15%`).
  - 6 simulated German payment methods: **PayPal** (`DE #1`), **Wero** (`SEPA Instant`), **SEPA-Überweisung** (`Vorkasse` with fictional `DE00 0000 0000 0000 0000 00` IBAN + high-contrast non-scannable SVG `Demo GiroCode / EPC-QR`), **Klarna** (`30 Tage Demo`), **Visa/Mastercard · Apple/Google Pay** (`Demo`), and **Click & Collect** (`0 € Gebühr`).
  - Generates a **`NOC-DEMO-XXXX`** digital receipt and decrements the exact purchased variant stock locally in `localStorage`.
- **Zero-Login `/admin` Inventory Console**
  - Real-time KPI cards, inline unit pricing, per-variant stock chips with `#DC2626` `OUT` indicators, visual stock depth bars, right Slide-Over Editor Drawer to create/edit bilingual editions, 2-click delete confirmation, `Export JSON`, `Reset Demo Data`, and `Demo Orders` tab.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16.5 (App Router, Turbopack) |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS v4 (`@tailwindcss/turbopack`) |
| Icons | `lucide-react` |
| Persistence | Browser `localStorage` + SSR-safe `useSyncExternalStore` (`nocturne_atelier_state_v1`) |
| Images | Local `.webp` assets (`images: { unoptimized: true }`) |

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the storefront and [http://localhost:3000/admin](http://localhost:3000/admin) for the operations console.

### Quality Checks

```bash
npm run lint
npm run build
```

---

## Transparency & Demo Disclaimer

This application is strictly a **personal frontend portfolio demonstration** for a fictional brand (**NOCTURNE — Allhallows Editions & Gothic Atelier**). No backend server, payment processor, personal data collection, or real shipping is connected. All IBANs (`DE00 0000 0000 0000 0000 00`), GiroCode graphics (`NON-SCANNABLE`), promo codes (`SPOOKY15`), and order receipts (`NOC-DEMO-XXXX`) are purely simulated in local browser storage.

# Arsitektur Sistem — Nami Ramen House (Next.js)

Dokumen ini menjelaskan arsitektur **Nami Ramen House v2.0** di `/home/antigravity/nami-ramen/` menggunakan **Next.js App Router, React, TypeScript (strict), Tailwind CSS 4, Motion for React, GSAP + ScrollTrigger, Zustand, dan Lucide React**, dengan cakupan 1:1 halaman tunggal (*single-page landing* + *split-ticket bag modal*).

---

## 1. Gambaran Arsitektur Komponen & Data Flow

```mermaid
flowchart TD
    Root["src/app/layout.tsx (next/font Fraunces & DM Sans + MotionProvider)"] --> Page["src/app/page.tsx"]
    Data["src/data/menu.ts & toppings.ts"] --> Components
    Store["src/stores/cart-store.ts (Zustand)"] <--> Components

    subgraph Components["Komponen UI & Section"]
        Boot["BootSplash.tsx"]
        Nav["Navbar.tsx + MobileDrawer.tsx (<dialog>)"]
        Hero["HeroSection.tsx (GSAP Parallax + Motion Cycle)"]
        Builder["BowlBuilderSection.tsx (Dual Pointer Drag + Click)"]
        Menu["HouseMenuSection.tsx (GSAP ScrollTrigger Reveal)"]
        Visit["VisitSection.tsx (Torn Seam + GSAP Yatai Parallax)"]
        Footer["FooterSection.tsx"]
        Modal["BagModal.tsx (Perforated Split-Ticket)"]
    end

    Page --> Boot
    Page --> Nav
    Page --> Hero
    Page --> Builder
    Page --> Menu
    Page --> Visit
    Page --> Footer
    Page --> Modal
    Store --> Live["#announcer (aria-live='polite')"]
    Assets["public/images/**/*.webp + nami.svg"] -->|"next/image (AVIF/WebP)"| Components
```

---

## 2. Alur Dual-Input Drag-and-Drop (Builder → Zustand → Motion)

```mermaid
sequenceDiagram
    actor User
    participant Saucer as "Topping Saucer (#topping0..5)"
    participant Builder as "BowlBuilderSection"
    participant Store as "Zustand cart-store"
    participant Bowl as "RamenBowlVisual (Motion)"
    participant Live as "aria-live announcer"

    User->>Saucer: pointerdown (setPointerCapture)
    User->>Saucer: pointermove (> 8px threshold)
    Builder->>Builder: Render floating ghost + highlight ring
    User->>Saucer: pointerup
    alt Dilepas di atas area mangkuk
        Builder->>Store: addTopping(id) + spawn splash ripple
    else Klik singkat (< 8px) / Enter / Space
        Builder->>Store: toggleTopping(id)
    end
    Store->>Live: Umumkan perubahan & total harga
    Store->>Bowl: Update selectedToppingIds
    Bowl->>Bowl: AnimatePresence spring pop-in (scale 0.55 -> 1)
```

---

## 3. State Machine Bag Split-Ticket Modal

```mermaid
stateDiagram-v2
    [*] --> Closed
    Closed --> Empty : Click #bag (bag.length == 0)
    Closed --> SingleBowl : Add Custom / Add Dish (len == 1)
    Closed --> MultiCarousel : Add Bowl when len >= 1
    MultiCarousel --> SingleBowl : Remove Bowl (len == 1)
    SingleBowl --> Empty : Remove Bowl (len == 0)
    Empty --> Closed : Close / Escape / Backdrop / "View house menu"
    SingleBowl --> Closed : Close / Escape / Backdrop / "View house menu"
    MultiCarousel --> Closed : Close / Escape / Backdrop / "View house menu"
```

---

## 4. Pemisahan Tegas Motion vs GSAP (Anti-Collision Rule)

Sesuai panduan di [techstack.md](../techstack.md), kedua library tidak pernah menganimasikan properti yang sama pada elemen DOM yang sama:

| Library | Lingkup Tanggung Jawab | Elemen Target |
| :--- | :--- | :--- |
| **Motion for React** (`motion/react`) | Transisi state UI, hover/tap tombol, *crossfade* judul & mangkuk Hero (`AnimatePresence`), *spring pop-in* topping di dalam mangkuk (`RamenBowlVisual`), `BootSplash`, auto-hide `Navbar`, serta buka/tutup `BagModal`. | Elemen `<motion.*>` di dalam wrapper statis; dikemas `<MotionConfig reducedMotion="user">`. |
| **GSAP + ScrollTrigger** (`gsap`) | Paralaks latar Gunung Fuji di Hero, ayunan lembut sumpit Hero, gerak berenang dua ikan koi & riak kolam, animasi reveal baris *House favourites*, dan paralaks ilustrasi *yatai* malam hari. | Wrapper `<div>` / `<svg>` terpisah, selalu di dalam `gsap.context(..., ref)` + `gsap.matchMedia()` dengan cleanup `ctx.revert()`. |

---

## 5. Struktur Direktori (`src/`)

```text
nami-ramen/
├── public/images/
│   ├── decorations/   (nami.svg, hero-fuji-bg.webp, yatai-stall.webp, footer-waves.webp)
│   ├── menu/          (bowl-shoyu-base.webp, bowl-shoyu-full.webp, bowl-karamiso.webp, bowl-tonkotsu.webp)
│   └── toppings/      (topping-chashu..corn.webp)
├── docs/              (PRD.md, REVERSE_ENGINEERING.md, ARCHITECTURE.md, DESIGN.md)
├── src/
│   ├── app/           (layout.tsx, globals.css, page.tsx)
│   ├── types/         (ramen.ts)
│   ├── data/          (menu.ts, toppings.ts)
│   ├── lib/           (format.ts — formatIDR & top-layer dialog exit fallback)
│   ├── stores/        (cart-store.ts — Zustand)
│   ├── hooks/         (use-active-section.ts — IntersectionObserver + header auto-hide)
│   └── components/
│       ├── ui/        (BootSplash, HankoSeal, ScallopedStamp, WavyDivider, ChopsticksSvg, KoiPondLayer, RamenBowlVisual, MotionProvider)
│       ├── layout/    (Navbar, MobileDrawer, FooterSection)
│       ├── home/      (HeroSection, HouseMenuSection, VisitSection)
│       ├── customize/ (BowlBuilderSection)
│       └── cart/      (BagModal)
├── next.config.ts
├── techstack.md
└── package.json
```

---

## 6. Desain Zustand Store (`src/stores/cart-store.ts`)

```ts
type RamenConfiguration = {
  base: string;
  toppings: number[];
};

type CartItem = {
  id: string;
  kind: 'custom' | 'house';
  title: string;
  image?: string;
  unitPrice: number;
  quantity: number;
  lines: { name: string; price: number; image: string; isRound: boolean }[];
  configuration?: RamenConfiguration;
};
```

- **Actions:** `toggleTopping`, `addTopping`, `addCustomBowlToBag`, `addHouseDishToBag`, `removeCurrentBowl`, `switchBagIndex`, `openBag`, `closeBag`, `setActiveSection`, `announce`.
- **Selectors:** `getBuilderTotal(selectedToppingIds)` dan `getBagGrandTotal(bag)`.

---

## 7. Aksesibilitas, Hidrasi SSR & Ketahanan Browser

- **SSR & Hydration Safe:** Tidak ada pembacaan `window` / `matchMedia` pada render awal; seluruh preferensi runtime dan `IntersectionObserver` dijalankan dalam `useEffect`.
- **Native `<dialog>` Mobile Drawer:** Menggunakan `showModal()` plus `@starting-style`, `transition-behavior: allow-discrete` (terpisah dari shorthand), dan deteksi `canTransitionDisplay()` (`data-closing` + `getAnimations()`) agar animasi keluar tetap halus lintas browser.
- **Modal Focus Management:** `BagModal` memindahkan fokus ke `#close` saat terbuka, mengunci scroll `document.documentElement`, merespons `Escape` / klik scrim, dan mengembalikan fokus ke `lastModalTriggerId` saat ditutup.
- **SEO & Image Pipeline:** Gambar menggunakan `next/image` dengan konfigurasi `unoptimized: true` pada `next.config.ts` agar aset `.webp` yang sudah dioptimasi di `public/images/` disajikan langsung tanpa *re-encoding* runtime (dan Hero memakai `priority` untuk LCP optimal).

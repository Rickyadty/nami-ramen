# Laporan Reverse Engineering — Nami Ramen House

**Target:** `https://nami-ramen.vercel.app/`  
**Tanggal Inspeksi:** 31 Desember 2026  
**Metode:** Inspeksi visual & DOM desktop (`1280×712`) dan mobile (`390×844`), pembacaan penuh `styles/site.css`, rekonstruksi `assets/images/nami.svg`, serta pengukuran koordinat `#controls`.

> **Catatan Batasan Sandbox:** Alat inspeksi browser menghapus tag `<script>` eksekutabel dari output DOM dan menonaktifkan `page.evaluate()` serta penangkapan jaringan. Oleh karena itu, nama berkas bundle JS internal serta apakah konteks kanvas asli menggunakan `2D` atau `WebGL` tidak dapat diverifikasi langsung dari jaringan—rekonstruksi di bawah dibangun secara *clean-room* dengan arsitektur HTML5 Canvas 2D murni.

---

## 1. Kerangka DOM & Metadata Teramati

### `<head>` (8 node statis utama)
- `<meta charset="utf-8">`
- `<meta name="viewport" content="width=device-width,initial-scale=1">`
- `<meta name="theme-color" content="#f8ebce">`
- `<title>Nami - Tokyo-style ramen in Jakarta</title>`
- `<meta name="description" content="Explore Nami Ramen House, from the foothills of Mount Fuji to a shoyu bowl with your favourite toppings. Interactive restaurant concept.">`
- `<link rel="icon" href="assets/images/nami.svg">`
- `<link rel="preload" href="assets/fonts/dm.woff2" as="font" type="font/woff2" crossorigin="">`
- `<link rel="stylesheet" href="styles/site.css">`

### `<body>` (3 elemen tingkat atas)
1. `<main style="height: 4046px;">` (desktop; `4464px` di mobile `390×844`):
   - `#boot` — layar *splash* sementara berisi `assets/images/nami.svg` (`76px`) dan teks `Nami Ramen House`.
   - `<canvas aria-hidden="true" width="1280" height="712">` — permukaan render visual utama `position: fixed; inset: 0`.
   - `<div id="controls" role="group" aria-label="Nami Ramen House">` — berisi **28 slot `<button type="button">` teralokasi awal (*pooled*)**.
   - Elemen *live region* tersembunyi (kelas `.sr`) untuk pengumuman pembaca layar.
2. `<button id="menu-toggle" hidden>` — hanya aktif pada viewport sempit (`390×844`), dilengkapi badge merah `.count`.
3. `<dialog id="mobile-menu">` — dialog navigasi native berisi tombol `.close-menu`, panel `.menu-panel` dengan 4 tombol `<nav>` dan tombol `.open-bag` beserta `.bag-count`.

---

## 2. Analisis Lengkap `styles/site.css` (4.539 byte)

Seluruh styling halaman asli sangat ramping tanpa Tailwind/framework CSS:

- **Token Warna & Dimensi (`:root`):**
  - `--ink: #102344` (biru nila gelap teks, tombol menu, latar gelap Visit)
  - `--red: #c8361e` (merah *vermilion* stempel, CTA, status aktif, ring fokus)
  - `--paper: #f8ebce` (krem kertas *washi* latar halaman)
  - `--bar-height: 52px` (diperbarui dinamis oleh JS menjadi `62.4978px` di desktop `1280px`)
- **Typography:** `@font-face` variable font **`DM`** (`assets/fonts/dm.woff2`, bobot `100 1000`, `font-display: swap`), angka harga memakai `font-variant-numeric: tabular-nums`.
- **Native Scroll Tersembunyi:** `html, body` memakai `overscroll-behavior: none; scrollbar-width: none;` dan `::-webkit-scrollbar { display: none; }`. Class `.locked` / `.menu-open` mengunci scroll (`overflow: hidden`) saat modal atau drawer aktif.
- **Layering Fixed Canvas & `#controls`:**
  - `canvas` dan `#controls` sama-sama `position: fixed; inset: 0; width: 100%; height: 100%`.
  - `#controls` memakai `pointer-events: none; overflow: clip`, sedangkan tombol di dalamnya memakai `position: absolute; pointer-events: auto; background: transparent; border: 0`.
- **Indikator Fokus:** `button:focus-visible` menggunakan `outline: 2px solid #c8361e; outline-offset: -4px; box-shadow: inset 0 0 0 2px #fff4d6;`.
- **Pointer Drag:** Kelas `.food` memakai `touch-action: none; cursor: grab;` dan `.food:active { cursor: grabbing; }` agar drag tidak memicu scroll sentuh.
- **Mobile `<dialog>`:** `#mobile-menu[open]` menggunakan backdrop gradien `linear-gradient(transparent var(--bar-height), #091b38a6 var(--bar-height))` sehingga area bar atas tetap terlihat jelas; `.menu-panel` meluncur turun menggunakan `clip-path: inset(0 0 100%) → inset(0)` selama `0.28s cubic-bezier(0.2, 0.72, 0.3, 1)` di dalam `@media (prefers-reduced-motion: no-preference)`.

---

## 3. Anatomi Vektor `assets/images/nami.svg`

Emblem bundar `viewBox="0 0 100 100"` terdiri dari 13 node SVG:
- Lingkaran latar penuh merah: `<circle cx="50" cy="50" r="50" fill="#c8361e"/>`.
- `<clipPath id="c">` berupa lingkaran berjari-jari `46` berpusat di `(50, 50)` sehingga tercipta bingkai tepi merah `4px`.
- `<pattern id="a" width="48" height="36" patternUnits="userSpaceOnUse">` membentuk pola ombak *seigaiha* dari tiga lingkaran konsentris (`r=22`, `r=15`, `r=8`, `fill="#c8361e"`, `stroke="#f8ebce"`, `stroke-width="3"`) yang diduplikasi pada offset baris selang-seling (`x="-24" y="18"`, `x="24" y="18"`).

---

## 4. Pemetaan Geometri & Slot `#controls`

### 4.1 Desktop (`1280×712`, `<main>` = `4046px`, `--bar-height` = `62.5px`)

| Grup / Section | Slot ID | `aria-label` | Posisi & Ukuran CSS (px) |
| :--- | :--- | :--- | :--- |
| **Header** | `#logo` | `Nami home` | `left: 19, top: 0, w: 158, h: 60` |
| **Header** | `#nav0` | `Home` | `left: 384, top: 4.7, w: 103, h: 51.4` |
| **Header** | `#nav1` | `Build a bowl` | `left: 516, top: 4.7, w: 152, h: 51.4` |
| **Header** | `#nav2` | `Menu` | `left: 695, top: 4.7, w: 102, h: 51.4` |
| **Header** | `#nav3` | `Visit us` | `left: 814, top: 4.7, w: 110, h: 51.4` |
| **Header** | `#bag` | `Bag (N)` | `left: 1095, top: 4, w: 160, h: 55.4` |
| **Builder** | `#topping0` | `Chashu Rp18.000` | `left: 281, top: 211, w: 112, h: 123` |
| **Builder** | `#topping3` | `Nori Rp6.000` | `left: 281, top: 336, w: 112, h: 123` |
| **Builder** | `#topping4` | `Kikurage Rp8.000` | `left: 281, top: 461, w: 112, h: 123` |
| **Builder** | `#topping1` | `Ajitama Rp10.000` | `left: 887, top: 211, w: 112, h: 123` |
| **Builder** | `#topping2` | `Negi Rp5.000` | `left: 887, top: 336, w: 112, h: 123` |
| **Builder** | `#topping5` | `Corn Rp6.000` | `left: 887, top: 461, w: 112, h: 123` |
| **Builder** | `#custom` | `Add custom Shoyu to bag` | `left: 674, top: 613, w: 161, h: 46` |
| **Menu** | `#dish0` | `Add Shoyu Rp68.000 to bag` | `left: 835, top: 435, w: 120, h: 41` |
| **Menu** | `#dish1` | `Add Kara Miso Rp75.000 to bag` | `left: 433, top: 335, w: 120, h: 41` (setelah scroll `+480px`) |
| **Menu** | `#dish2` | `Add Tonkotsu Rp78.000 to bag` | `left: 835, top: 307, w: 120, h: 41` (setelah scroll `+920px`) |
| **Visit** | `#map` | `Get directions to Blok M, South Jakarta` | `left: 100, top: 507, w: 202, h: 53` |
| **Footer** | `#home` | `Back to Nami home` | `left: 216, top: 167, w: 316, h: 119` |
| **Footer** | `#foot0..2` | `Build a bowl`, `Menu`, `Visit us` | `left: 640, top: 189 / 228 / 266, w: 162, h: 37` |
| **Bag Modal** | `#backdrop` | Close overlay | `left: 0, top: 58.5, w: 1280, h: 653` |
| **Bag Modal** | `#card` | Ticket container (non-dismiss) | `left: 226, top: 118, w: 832, h: 536` |
| **Bag Modal** | `#close` | Close order modal | `left: 991, top: 152, w: 51, h: 51` |
| **Bag Modal** | `#switch-1` | Previous bowl | `left: 270, top: 574, w: 57, h: 57` |
| **Bag Modal** | `#switch1` | Next bowl | `left: 607, top: 574, w: 57, h: 57` |
| **Bag Modal** | `#next` | View house menu | `left: 725, top: 561, w: 302, h: 49` |
| **Bag Modal** | `#remove` | Remove bowl | `left: 731, top: 611, w: 287, h: 39` |

### 4.2 Mobile (`390×844`, `<main>` = `4464px`, `--bar-height` = `52px`)
- **Hero:** Vertikal (teks di atas mangkuk + stamp).
- **Build a bowl:** Subtitle berganti menjadi *"Tap or drag toppings onto the shoyu ramen."*; grid 3×2 topping (`92.3×100.8px` pada `y=437 / 545`, `x=33 / 149 / 265`) di bawah papan kayu; ticket bar penuh dengan tombol `Add to bag` di `left: 223, top: 663, w: 133, h: 38`.
- **Menu:** Kartu vertikal rata tengah (mangkuk di atas teks).
- **Visit Nami:** Panel indigo di atas ilustrasi *yatai* (`Get directions` di tengah).
- **Bag Modal:** Kartu tiket vertikal (`left: 23, top: 136, w: 344.5, h: 624`), bagian merah di atas dan `Your order` krem di bawah.

---

## 5. Perilaku Runtime Teramati

1. **Single-Page Only:** Rute langsung `/menu`, `/build-a-bowl`, `/visit` mengembalikan HTTP 404.
2. **Scroll-Coupled Camera & Header Auto-Hide:** Native scroll menggerakkan offset Y adegan kanvas. Menggulir manual ke bawah melewati hero menyembunyikan bar header agar pengalaman visual bersih; klik navigasi menggulir mulus ke bagian tujuan dan menampilkan header.
3. **Dual-Input Topping:** Mengklik *atau* menyeret topping ke area mangkuk sama-sama mengaktifkan toggle topping, menukar piring nampan menjadi centang biru `ADDED`, memperbarui `aria-pressed`, dan menghitung ulang total tiket.
4. **Carousel Bag Modal:** Saat `bag.length >= 2`, tombol bulat `<` dan `>` muncul di sudut bawah panel merah untuk menelusuri tiap mangkuk.

---

## 6. Keputusan Clean-Room Rebuild & Peningkatan Modern Web

Dalam pembangunan ulang di `/home/antigravity/nami-ramen/`, seluruh kode, ilustrasi *ukiyo-e*, foto mangkuk/topping, serta konfigurasi font dibuat ulang secara bersih dengan beberapa peningkatan standar web modern:
- **Semantic Heading Outline & SEO:** Menambahkan `<h1 class="sr">` dan ringkasan struktur dokumen tersembunyi untuk pembaca layar & mesin pencari tanpa mengganggu visual kanvas.
- **WCAG 2.2.2 Pause/Play Control:** Menambahkan tombol `Pause` / `Play` eksplisit pada rotasi hero otomatis (dan default jeda jika `prefers-reduced-motion: reduce`).
- **Top-Layer `<dialog>` Exit Animation Fallback:** Menggunakan `@starting-style`, `transition-behavior: allow-discrete` (terpisah dari shorthand), serta deteksi `canTransitionDisplay()` + atribut `data-closing` untuk kompatibilitas animasi tutup lintas browser (Firefox/Safari/Chromium).
- **Accessible `<nav>` Naming:** Menggunakan `aria-label="Primary"` (bukan `"Main navigation"`) agar pembaca layar tidak mengucapkan *"navigation, navigation"*.
- **Font Google Alternatif:** Memakai `Fraunces` (editorial *variable serif* regular & italic) sebagai pasangan `DM Sans` (`tabular-nums`) untuk menyamai karakter visual display & UI situs referensi.

---

> **Pembaruan v2.0 (Next.js App Router):** Implementasi *clean-room* terbaru berada di `/home/antigravity/nami-ramen/` menggunakan Next.js App Router, TypeScript, Tailwind CSS 4, Motion, GSAP + ScrollTrigger, Zustand, dan Lucide React (arsitektur & spesifikasi di [PRD.md](./PRD.md), [ARCHITECTURE.md](./ARCHITECTURE.md), dan [DESIGN.md](./DESIGN.md)), sedangkan versi Canvas 2D awal diarsipkan di `/home/antigravity/nami-ramen-canvas/`.

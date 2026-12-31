# Product Requirements Document (PRD) — Nami Ramen House (Next.js)

**Versi:** 2.0 (Migrasi ke Next.js App Router + Tailwind CSS 4 + Motion + GSAP + Zustand)  
**Tanggal:** 31 Desember 2026  
**Referensi Produk:** [Nami Ramen House](https://nami-ramen.vercel.app/)  
**Referensi Stack:** [techstack.md](../techstack.md)  
**Arsip Versi Canvas 2D:** `/home/antigravity/nami-ramen-canvas/`

---

## 1. Ringkasan Eksekutif & Visi Produk

**Nami Ramen House** (`波` = *nami* / ombak) adalah website konsep restoran interaktif bergaya Tokyo di **Blok M, Jakarta Selatan**. Pada versi 2.0 ini, seluruh antarmuka dibangun ulang **1:1 dengan cakupan halaman tunggal (*single-page landing*)** menggunakan stack modern **Next.js App Router, React, TypeScript (strict), Tailwind CSS 4, Motion for React, GSAP + ScrollTrigger, Zustand, dan Lucide React**.

Pendekatan *DOM-first* dengan `next/image` (WebP/AVIF) dan `next/font/google` (`Fraunces` + `DM Sans`) mempertahankan nuansa *editorial-tactile* (*ukiyo-e*, kertas *washi*, papan kayu *hinoki*, kupon *split-ticket*) sekaligus meningkatkan SEO semantik, aksesibilitas native, dan kemudahan pemeliharaan kode.

### Identitas Brand
- **Nama:** Nami Ramen House (`Nami`)
- **Stempel Kanji (*Hanko*):** `波`
- **Tagline Hero:** `TOKYO STYLE / JAKARTA`
- **Tagline Footer:** `Tokyo-style ramen in Blok M.`
- **Lokasi & Jam Operasional:** Blok M, South Jakarta · Every day, `11:00 – 22:00`
- **Mata Uang:** Rupiah Indonesia (`Rp` dengan pemisah ribuan titik, mis. `Rp46.000`, `Rp79.000`, `Rp157.000`)

---

## 2. Alur Pengguna Utama (1:1 Single-Page Scope)

```
[Boot Splash (#boot)]
        │
        ▼
[Hero Section (#home)] ──(Auto-cycle mangkuk + tombol Pause/Play)──► Scroll / klik Nav
        │
        ▼
[Build a Bowl (#builder): "Make it yours"]
   ├── Seret (drag) atau klik/ketuk topping (Chashu, Ajitama, Negi, Nori, Kikurage, Corn)
   ├── Topping muncul di mangkuk Shoyu base (Motion spring) + harga ticket bar live update
   └── Klik "Add to bag" ──► membuka [Bag Modal: Custom Shoyu]
                                     │
                                     ▼
                           Klik "View house menu"
                                     │
                                     ▼
[House Favourites (#menu)]
   ├── 01 Shoyu (Rp68.000) / 02 Kara Miso (Rp75.000) / 03 Tonkotsu (Rp78.000)
   └── Klik "Add to bag" ──► membuka [Bag Modal: Multi-Bowl Carousel]
                                     ├── Navigasi < / > antar mangkuk
                                     └── Hapus mangkuk ("Remove bowl")
        │
        ▼
[Visit Nami (#visit)] ──► Klik "Get directions" (tab baru Google Maps Blok M)
        │
        ▼
[Footer] ──► Navigasi cepat "EXPLORE" & informasi "FIND US"
```

---

## 3. Kebutuhan Fungsional (Functional Requirements)

| ID | Fitur | Deskripsi & Aturan Perilaku | Prioritas |
| :--- | :--- | :--- | :--- |
| **FR-01** | **Boot Splash (`#boot`)** | Menampilkan emblem `nami.svg` dan teks `Nami Ramen House` di atas latar krem `#f8ebce`, lalu memudar mulus saat hidrasi klien selesai tanpa menghalangi SSR. | P0 |
| **FR-02** | **Navigasi Adaptif & Auto-Hide** | **Desktop (`≥ 768px`):** Header krem menampilkan logo `Nami`, tombol `Home`, `Build a bowl`, `Menu`, `Visit us` (section aktif berwarna `#c8361e` dengan `aria-current="page"` via `IntersectionObserver`), dan tombol gelap `Bag (N)` (`#bag`). Bersembunyi halus saat scroll manual ke bawah melewati hero. **Mobile (`< 768px`):** Logo + tombol hamburger `#menu-toggle` (dengan badge merah `.count`) membuka native `<dialog id="mobile-menu">`. | P0 |
| **FR-03** | **Auto-Cycling Hero + Pause/Play** | Latar *ukiyo-e* Gunung Fuji (`hero-fuji-bg.webp`) dengan paralaks halus GSAP ScrollTrigger. Judul dua warna (*navy* bold + *vermilion* italic) & mangkuk tampak atas berganti otomatis tiap `5s` (`Tonkotsu Ramen`, `Kara Miso Ramen`, `Shoyu Ramen`) disertai ayunan lembut sumpit. Tombol eksplisit `#hero-pause` (`Pause`/`Play`, WCAG 2.2.2) + titik indikator. | P0 |
| **FR-04** | **Interactive Dual-Input Bowl Builder** | Bagian `Make it yours` berlatar kolam biru nila + animasi 2 ikan koi (GSAP) & riak air. Papan kayu *hinoki* di tengah memegang `Shoyu base` (`Rp46.000`). **6 topping** (Desktop: nampan merah kiri & kanan; Mobile: grid **3×2** di bawah mangkuk) mendukung **drag pointer** ke mangkuk (`> 8px`) *dan* **klik/keyboard toggle**. Piring terpilih menampilkan centang biru + label `ADDED`, `aria-pressed="true"`, serta bilah tiket bergerigi memperbarui label (`Shoyu base` / `Shoyu + N toppings`) dan total harga. | P0 |
| **FR-05** | **House Favourites (`#menu`)** | Tiga mangkuk favorit (*01 Shoyu*, *02 Kara Miso*, *03 Tonkotsu*) dengan garis gelombang SVG dan tata letak selang-seling kiri-kanan (desktop) atau bertumpuk tengah (mobile). Animasi reveal via GSAP ScrollTrigger; klik `Add to bag` menambahkan mangkuk ke Zustand store dan membuka Bag Modal. | P0 |
| **FR-06** | **Visit Nami (`#visit`)** | Split-screen desktop `43%` panel navy / `57%` ilustrasi *yatai* malam hari (`yatai-stall.webp`) dipisahkan batas **sobekan kertas vertikal SVG** (mobile bertumpuk). Tombol `Get directions` (`#map`) membuka tab baru Google Maps Blok M, South Jakarta. | P0 |
| **FR-07** | **Footer** | Latar kertas *washi* dengan 3 kolom (`Nami`, `EXPLORE`, `FIND US`) di area langit krem bersih **di atas** ilustrasi `footer-waves.webp` (ombak besar & matahari merah) tanpa tumpang tindih. | P1 |
| **FR-08** | **Perforated Split-Ticket Bag Modal** | Dialog modal (`role="dialog" aria-modal="true"`) bergaya kupon berlubang (`NAMI / BLOK M`). State kosong, 1 mangkuk (dengan komposit live topping untuk `Custom Shoyu` + lencana centang), dan ≥ 2 mangkuk (carousel `#switch-1` / `#switch1`, `BOWL X / Y • Rp...`). Tombol `#next` (`View house menu`), `#remove` (`Remove bowl`), `#close`, klik scrim, dan `Escape` dengan pengembalian fokus ke pemicu. | P0 |

---

## 4. Matriks Katalog & Harga

- **Base:** `Shoyu base` — `Rp46.000`
- **Toppings (`#topping0..5`):**
  - `0` **Chashu** (`+18k` / `Rp18.000`, kiri baris 1)
  - `3` **Nori** (`+6k` / `Rp6.000`, kiri baris 2)
  - `4` **Kikurage** (`+8k` / `Rp8.000`, kiri baris 3)
  - `1` **Ajitama** (`+10k` / `Rp10.000`, kanan baris 1)
  - `2` **Negi** (`+5k` / `Rp5.000`, kanan baris 2)
  - `5` **Corn** (`+6k` / `Rp6.000`, kanan baris 3)
- **House Favourites (`#dish0..2`):**
  - `01 / LIGHT & SAVOURY` — **Shoyu** (`Rp68.000`)
  - `02 / SPICY` — **Kara Miso** (`Rp75.000`)
  - `03 / RICH & CREAMY` — **Tonkotsu** (`Rp78.000`)

---

## 5. Kebutuhan Non-Fungsional & Di Luar Cakupan

### NFR
- **Stack & Kualitas Kode:** Next.js App Router, React, TypeScript strict (`tsc --noEmit` exit 0), ESLint (`npm run lint` exit 0), Tailwind CSS 4 (`@theme inline`), `npm run build` sukses.
- **Optimasi Media & Font:** Semua raster dikonversi ke WebP (`quality=90`) di `public/images/` dan dirender melalui `next/image`; font `Fraunces` & `DM Sans` (`tabular-nums`) dimuat via `next/font/google`.
- **Aksesibilitas (WCAG 2.1 AA):** HTML semantik penuh (`<header>`, `<nav aria-label="Primary">`, `<main>`, `<section>`, `<footer>`, satu `<h1>` di Hero), `<dialog>` native mobile dengan fallback exit top-layer, `aria-pressed` / `aria-current`, live region `aria-live="polite"`, double `:focus-visible` ring, serta dukungan `prefers-reduced-motion` pada Motion & GSAP (`gsap.matchMedia()`).

### Di Luar Cakupan (Sesuai Konfirmasi 1:1)
- Tidak menambahkan rute terpisah `/menu` atau `/customize` — seluruh interaksi 1:1 berada di halaman utama `/`.
- Tidak mencakup backend, database, autentikasi, formulir checkout, atau payment gateway (`react-hook-form`/`zod` dilewati karena tidak ada form kompleks).

---

## 6. Kriteria Penerimaan (Acceptance Criteria)
- [ ] `npx tsc --noEmit`, `npm run lint`, dan `npm run build` lolos tanpa error.
- [ ] Zero console error & zero hydration warning pada desktop (`1280×712`) dan mobile (`390×844`).
- [ ] Drag `Chashu` + klik `Ajitama` & `Negi` menampilkan ketiga topping di atas kuah shoyu (`ADDED`, `Rp79.000`).
- [ ] Bag Modal menampilkan rincian item `Custom Shoyu` (`Rp79.000`), penambahan `Tonkotsu` (`Rp78.000`) memunculkan `Bag (2)`, `Total Rp157.000`, carousel `BOWL 2 / 2`, tombol `<` / `>`, dan `Remove bowl`.
- [ ] Mobile `390×844` menampilkan grid topping **3×2** di bawah mangkuk (*"Tap or drag toppings onto the shoyu ramen."*), badge `#menu-toggle`, `<dialog id="mobile-menu">` mulus, dan tanpa *horizontal overflow*.

# Design System & Visual Spec — Nami Ramen House (Next.js)

Dokumen ini mendefinisikan token desain **Tailwind CSS 4 (`@theme inline`)**, sistem tipografi `next/font/google`, tekstur permukaan kustom CSS, motif grafis Jepang SVG, serta koreografi animasi Motion/GSAP untuk **Nami Ramen House v2.0**.

---

## 1. Arah Visual

**Editorial Ukiyo-e × Craft Culinary:**  
Perpaduan cukil kayu Jepang tradisional (*Gunung Fuji*, *Great Wave*, *yatai* malam hari), kertas *washi* krem hangat, papan kayu *hinoki*, stempel *hanko* merah (`波`), dan fotografi ramen tampak atas WebP transparan bertepi keramik biru presisi.

---

## 2. Token Warna Tailwind CSS 4 (`@theme inline`)

```css
@theme inline {
  --color-paper: #f8ebce;         /* Latar washi krem utama */
  --color-paper-warm: #f5e4be;    /* Krem hangat sekunder */
  --color-ink: #102344;           /* Tinta indigo teks, tombol gelap, panel Visit */
  --color-ink-soft: #22385f;      /* Indigo lembut untuk eyebrow/deskripsi */
  --color-vermilion: #c8361e;     /* Merah hanko, status aktif, CTA, judul menu */
  --color-vermilion-dark: #a72b17;/* Hover state merah */
  --color-gold: #e7ad3e;          /* Aksen miring "a seat." & ikon Visit */
  --color-pond: #143366;          /* Latar kolam koi Build a Bowl */
  --color-pond-deep: #0c2046;     /* Vignette dalam kolam */
  --color-tray: #8f301e;          /* Nampan kayu merah desktop */
  --color-tray-dark: #611e12;     /* Bingkai dalam nampan kayu */
  --color-focus-inner: #fff4d6;   /* Ring fokus dalam */
  --font-sans: var(--font-dm-sans), system-ui, sans-serif;
  --font-serif: var(--font-fraunces), Georgia, serif;
}
```

### Kontras Utama
- `--color-ink` di atas `--color-paper`: **~13.6 : 1 (AAA)**
- `--color-vermilion` di atas `--color-paper`: **~4.7 : 1 (AA)**
- `--color-gold` di atas `--color-ink`: **~8.2 : 1 (AAA)**

---

## 3. Tipografi (`next/font/google`)

| Peran | Font | Konfigurasi | Pemakaian |
| :--- | :--- | :--- | :--- |
| **Display & Wordmark** | `Fraunces` | `weight: 'variable'`, `style: ['normal', 'italic']`, `axes: ['SOFT', 'WONK', 'opsz']` | Wordmark `Nami`, judul Hero dua warna, `Make it yours`, `House favourites`, nama menu *vermilion italic*, `Pull up a seat.`, `Your order`. |
| **UI, Body & Harga** | `DM_Sans` | `weight: 'variable'`, `subsets: ['latin']` | Navigasi, tombol, deskripsi, label topping, serta seluruh harga Rupiah dengan kelas `tabular-nums`. |

---

## 4. Utilitas Tekstur Kustom (`src/app/globals.css`)

1. **`.bg-washi`:** Warna dasar `#f8ebce` dilapisi *SVG turbulence noise* ultra-halus untuk tekstur kertas cetak kayu Jepang.
2. **`.bg-pond`:** Gradien radial biru nila `#1b427f → #143366 → #0d2248` dipadu pola tenun garis tipis.
3. **`.bg-hinoki`:** Papan kayu cemara Jepang dengan gradien krem kayu `#ebd3a7 → #d8b680`, garis sambungan papan, serat kayu SVG, dan bevel tepi.
4. **`.bg-seigaiha-navy` & `.bg-seigaiha-red`:** Pola sisik ombak *seigaiha* menggunakan *inline SVG data URI* tanpa permintaan jaringan tambahan.
5. **`.ticket-serrated`:** Efek tepi tiket bergerigi (*sawtooth*) pada bilah total *Build a bowl* menggunakan `mask-image` SVG.
6. **Fokus Ganda Aksesibel:** `outline: 2px solid #c8361e; outline-offset: -3px; box-shadow: inset 0 0 0 2px #fff4d6;` (fallback `Highlight` pada `forced-colors: active`).

---

## 5. Komponen Motif Jepang (SVG)

- **`HankoSeal`:** Stempel kotak merah `波` pada Hero, Visit Nami, dan Footer.
- **`ScallopedStamp`:** Cap 22-lekuk krem berbingkai vermilion dengan `<textPath>` `NAMI RAMEN • TOKYO STYLE •` dan ikon mangkuk beruap.
- **`ChopsticksSvg`:** Sumpit kayu runcing berujung merah lak dengan 3 garis krem pegangan.
- **`WavyDivider`:** Garis gelombang sinus tipis warna tinta indigo pemisah section menu.
- **`KoiPondLayer`:** Dua ikan koi *kohaku* (oranye-putih-hitam) dan riak air konsentris tipis di sudut kolam.
- **Sobekan Kertas Vertikal (`VisitSection`):** `<svg preserveAspectRatio="none">` berpinggir gerigi kertas organik memisahkan panel navy kiri dan ilustrasi *yatai* kanan.
- **Perforasi Split-Ticket (`BagModal`):** *Punch notch* setengah lingkaran krem/indigo di garis putus-putus vertikal (desktop) atau horizontal (mobile).

---

## 6. Responsivitas & Tata Letak

- **Desktop (`≥ 768px`, acuan `1280×712`):**
  - Header fixed `62px`, auto-hide saat scroll manual ke bawah melewati hero.
  - Hero 2 kolom (teks kiri + *soft cream wash* agar `"Rich pork broth"` tajam di atas pinus, mangkuk + sumpit + stamp kanan).
  - Builder: Nampan kayu kiri (`Chashu`, `Nori`, `Kikurage`), papan *hinoki* tengah, nampan kayu kanan (`Ajitama`, `Negi`, `Corn`), tiket bergerigi bawah.
  - Menu: 3 baris selang-seling (mangkuk kiri/kanan).
  - Visit: Split `43%` / `57%`.
  - Footer: 3 kolom di atas langit krem bersih di atas `footer-waves.webp`.
- **Mobile (`< 768px`, acuan `390×844`):**
  - Header `52px` + tombol `#menu-toggle` + badge `.count`, drawer `<dialog id="mobile-menu">` animasi `clip-path`.
  - Hero & Menu bertumpuk rata tengah.
  - Builder: Subtitle *"Tap or drag toppings onto the shoyu ramen."*, **grid 3×2** lingkaran topping langsung di bawah papan *hinoki*.
  - Visit & Bag Modal bertumpuk vertikal rapi tanpa *horizontal overflow*.

---

## 7. Koreografi Animasi & Reduced Motion

- **Hero Cycle:** Interval `5000ms` dengan *crossfade* Motion `0.45s`, berhenti otomatis bila pengguna menekan **Pause** atau aktif `prefers-reduced-motion: reduce`.
- **Topping Pop-in:** Motion *spring* (`stiffness: 380, damping: 24`) dari `scale: 0.55 → 1` disertai riak kuah.
- **Ambient Koi & Parallax:** GSAP + ScrollTrigger dibungkus `gsap.matchMedia()` — hanya aktif pada `(prefers-reduced-motion: no-preference)`.

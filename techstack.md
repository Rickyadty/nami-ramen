# Tech Stack — Nami Ramen House Inspired Website

Dokumen ini berisi rekomendasi teknologi untuk membangun website restoran ramen yang terinspirasi dari Nami Ramen House. Targetnya adalah menghasilkan tampilan modern bergaya Jepang, animasi yang halus, menu interaktif, custom ramen builder, dan shopping cart.

> Catatan: Ini adalah rekomendasi stack untuk proyek replika/inspirasi, bukan klaim bahwa website referensi menggunakan seluruh teknologi di bawah.

## 1. Core Stack

| Teknologi | Kegunaan | Rekomendasi |
|---|---|---|
| Next.js | Framework React untuk routing, rendering, dan struktur aplikasi | App Router |
| React | Membangun UI berbasis komponen | Versi stabil yang kompatibel dengan Next.js |
| TypeScript | Type safety dan kode yang lebih mudah dirawat | Strict mode |
| Tailwind CSS | Styling, layout, responsive design, dan utility classes | Tailwind CSS 4 |
| Motion for React | Animasi UI, transisi halaman, hover, dan reveal | `motion` |
| GSAP | Animasi kompleks, timeline, dan scroll-based animation | GSAP + ScrollTrigger |
| Zustand | State management untuk cart dan konfigurasi ramen | Store ringan |
| Lucide React | Ikon antarmuka | `lucide-react` |
| Vercel | Hosting dan deployment | Cocok untuk Next.js |

## 2. Animation

Gunakan Motion for React dan GSAP sesuai kebutuhan. Keduanya tidak harus digunakan untuk setiap elemen.

### Motion for React
Gunakan untuk:
- Animasi masuk komponen saat halaman dibuka.
- Hover dan tap interaction pada tombol atau kartu menu.
- Modal, drawer, dan cart panel.
- Transisi antar-state pada custom ramen builder.
- Animasi sederhana yang terikat pada lifecycle komponen React.

Package:

```bash
npm install motion
```

Contoh import:

```tsx
import { motion, AnimatePresence } from "motion/react";
```

Dokumentasi: https://motion.dev/

### GSAP
Gunakan untuk:
- Hero animation yang memiliki beberapa tahapan.
- Animasi elemen dekoratif atau ilustrasi ramen.
- Parallax dan animasi berbasis scroll.
- Timeline animasi yang membutuhkan kontrol detail.

Package:

```bash
npm install gsap
```

Dokumentasi: https://gsap.com/

**Panduan pemilihan:** gunakan Motion untuk interaksi UI sehari-hari. Gunakan GSAP untuk animasi yang kompleks atau dikendalikan oleh scroll. Hindari menganimasikan properti elemen yang sama dengan kedua library secara bersamaan.

## 3. State Management dan Cart

### Zustand
Zustand digunakan untuk menyimpan state yang dibutuhkan lintas komponen, seperti:
- Item yang ditambahkan ke shopping cart.
- Jumlah setiap item.
- Pilihan jenis mie, kuah, tingkat kepedasan, dan topping.
- Harga dasar dan tambahan harga topping.
- Subtotal dan total pesanan.

Package:

```bash
npm install zustand
```

Dokumentasi: https://zustand.docs.pmnd.rs/

Contoh struktur data:

```ts
type RamenConfiguration = {
  noodle: string;
  broth: string;
  spiceLevel: string;
  toppings: string[];
};

type CartItem = {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  configuration?: RamenConfiguration;
};
```

## 4. Form dan Validasi

| Teknologi | Kegunaan |
|---|---|
| React Hook Form | Mengelola input dan form |
| Zod | Validasi data berbasis schema |
| `@hookform/resolvers` | Integrasi Zod dengan React Hook Form |

Install:

```bash
npm install react-hook-form zod @hookform/resolvers
```

Teknologi ini bersifat opsional apabila website hanya berupa demo frontend tanpa form yang kompleks.

## 5. UI dan Icon

### Lucide React
Digunakan untuk ikon seperti:
- Shopping bag.
- Search.
- Plus dan minus.
- Close.
- Arrow.
- Menu navigation.

Install:

```bash
npm install lucide-react
```

Dokumentasi: https://lucide.dev/

### Styling Guidelines
- Gunakan Tailwind CSS untuk sebagian besar styling.
- Buat reusable component untuk button, card, badge, modal, dan navigation.
- Gunakan CSS custom untuk detail dekoratif yang sulit dibuat dengan utility classes.
- Pastikan layout responsif untuk mobile, tablet, dan desktop.
- Gunakan font dengan karakter editorial/Jepang yang sesuai dengan identitas visual restoran.

## 6. Image dan Asset

Untuk mendapatkan tampilan yang meyakinkan, kualitas aset visual sangat penting.

Rekomendasi:
- Gunakan foto ramen berkualitas tinggi dengan pencahayaan konsisten.
- Siapkan gambar terpisah untuk setiap menu dan topping.
- Gunakan format WebP atau AVIF untuk mengurangi ukuran file.
- Gunakan `next/image` untuk optimasi gambar.
- Simpan aset lokal di folder `public/images` jika aset memang dimiliki atau memiliki izin penggunaan.

Jangan mengandalkan emoji sebagai pengganti foto makanan pada tampilan final.

## 7. Suggested Project Structure

```text
nami-ramen/
├── public/
│   ├── images/
│   │   ├── menu/
│   │   ├── toppings/
│   │   └── decorations/
│   └── fonts/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── menu/
│   │   │   └── page.tsx
│   │   └── customize/
│   │       └── page.tsx
│   ├── components/
│   │   ├── layout/
│   │   ├── home/
│   │   ├── menu/
│   │   ├── customize/
│   │   ├── cart/
│   │   └── ui/
│   ├── data/
│   │   ├── menu.ts
│   │   └── toppings.ts
│   ├── stores/
│   │   └── cart-store.ts
│   ├── lib/
│   ├── hooks/
│   └── types/
├── package.json
└── techstack.md
```

Struktur ini dapat disesuaikan dengan kompleksitas proyek. Untuk demo frontend, data menu dapat disimpan sementara di file lokal pada folder `data`.

## 8. Installation

Buat project Next.js:

```bash
npx create-next-app@latest nami-ramen
```

Pilih konfigurasi:
- TypeScript: Yes
- ESLint: Yes
- Tailwind CSS: Yes
- `src/` directory: Yes
- App Router: Yes
- Import alias: `@/*`

Masuk ke direktori project:

```bash
cd nami-ramen
```

Install library:

```bash
npm install motion gsap zustand lucide-react
npm install react-hook-form zod @hookform/resolvers
```

Jalankan development server:

```bash
npm run dev
```

## 9. Recommended Implementation Priority

1. **Foundation:** setup Next.js, TypeScript, Tailwind CSS, font, dan global styles.
2. **Layout:** buat navbar, hero section, footer, dan responsive layout.
3. **Menu:** buat katalog menu dan detail produk.
4. **Ramen Builder:** buat pemilihan mie, kuah, level pedas, dan topping.
5. **Cart:** implementasikan tambah item, ubah kuantitas, hapus item, dan kalkulasi harga.
6. **Animation:** tambahkan Motion dan GSAP setelah struktur UI stabil.
7. **Polish:** optimasi gambar, responsive testing, accessibility, dan performa.
8. **Deployment:** deploy ke Vercel.

## 10. Final Stack Summary

```text
Framework       : Next.js
UI Library      : React
Language        : TypeScript
Styling         : Tailwind CSS
UI Animation    : Motion for React
Advanced Motion : GSAP + ScrollTrigger
State           : Zustand
Icons           : Lucide React
Forms           : React Hook Form
Validation      : Zod
Image           : Next.js Image
Deployment      : Vercel
```

## 11. Scope

Rekomendasi ini ditujukan untuk website restoran ramen dengan fitur frontend:
- Landing page restoran.
- Menu katalog.
- Detail menu.
- Custom ramen builder.
- Pemilihan topping.
- Shopping cart.
- Kalkulasi total harga.
- Responsive layout dan animasi interaktif.

Backend, database, autentikasi, pembayaran, dan integrasi pemesanan sungguhan belum termasuk dalam scope awal. Jika nantinya dibutuhkan, backend dapat ditambahkan menggunakan Route Handlers/Server Actions Next.js dan database seperti PostgreSQL melalui Prisma atau Drizzle.

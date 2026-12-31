import type { HeroBowl, HouseDish, SectionId } from '@/types/ramen';

export const BRAND = {
  name: 'Nami',
  fullName: 'Nami Ramen House',
  seal: '波',
  heroEyebrow: 'TOKYO STYLE  /  JAKARTA',
  visitEyebrow: 'VISIT NAMI',
  footerEyebrow: 'RAMEN HOUSE  /  JAKARTA',
  footerTagline: 'Tokyo-style ramen in Blok M.',
} as const;

export const NAV_ITEMS: { id: SectionId; label: string; footerLabel: string }[] = [
  { id: 'home', label: 'Home', footerLabel: 'Home' },
  { id: 'builder', label: 'Build a bowl', footerLabel: 'Build a bowl' },
  { id: 'menu', label: 'Menu', footerLabel: 'House menu' },
  { id: 'visit', label: 'Visit us', footerLabel: 'Visit us' },
];

export const HERO_BOWLS: HeroBowl[] = [
  {
    id: 'tonkotsu',
    title: 'Tonkotsu',
    accent: 'Ramen',
    subtitle: 'Rich pork broth',
    image: '/images/menu/bowl-tonkotsu.webp',
  },
  {
    id: 'karamiso',
    title: 'Kara Miso',
    accent: 'Ramen',
    subtitle: 'Red miso & chilli oil',
    image: '/images/menu/bowl-karamiso.webp',
  },
  {
    id: 'shoyu',
    title: 'Shoyu',
    accent: 'Ramen',
    subtitle: 'Clear chicken broth',
    image: '/images/menu/bowl-shoyu-full.webp',
  },
];

export const BASE_BOWL = {
  id: 'shoyu-base',
  name: 'Shoyu base',
  price: 46000,
  image: '/images/menu/bowl-shoyu-base.webp',
} as const;

export const HOUSE_MENU: HouseDish[] = [
  {
    id: 'shoyu',
    eyebrow: '01  /  LIGHT & SAVOURY',
    name: 'Shoyu',
    description: 'Clear chicken broth with soy tare, braised chashu and a jammy egg.',
    price: 68000,
    image: '/images/menu/bowl-shoyu-full.webp',
    bowlSide: 'left',
  },
  {
    id: 'karamiso',
    eyebrow: '02  /  SPICY',
    name: 'Kara Miso',
    description: 'Red miso broth with minced pork, bean sprouts and a swirl of chilli oil.',
    price: 75000,
    image: '/images/menu/bowl-karamiso.webp',
    bowlSide: 'right',
  },
  {
    id: 'tonkotsu',
    eyebrow: '03  /  RICH & CREAMY',
    name: 'Tonkotsu',
    description: 'Silky pork broth with sliced chashu, wood ear mushrooms and scallions.',
    price: 78000,
    image: '/images/menu/bowl-tonkotsu.webp',
    bowlSide: 'left',
  },
];

export const LOCATION = {
  address: 'Blok M, South Jakarta',
  hoursShort: 'Every day, 11:00 – 22:00',
  openLabel: 'Open every day',
  hoursRange: '11:00 – 22:00',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Blok+M+South+Jakarta',
} as const;

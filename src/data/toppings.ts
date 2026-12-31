import type { Topping } from '@/types/ramen';

/**
 * Topping IDs match the reverse-engineered `#topping0..5` mapping:
 * - Desktop left tray (top→bottom):  0 (Chashu), 3 (Nori), 4 (Kikurage)
 * - Desktop right tray (top→bottom): 1 (Ajitama), 2 (Negi), 5 (Corn)
 * - Mobile 3×2 grid order: Chashu, Ajitama, Negi, Nori, Kikurage, Corn
 *
 * `layer` values are percentages relative to the clipped circular bowl interior.
 */
export const TOPPINGS: Topping[] = [
  {
    id: 0,
    key: 'chashu',
    name: 'Chashu',
    price: 18000,
    shortPrice: '+18k',
    image: '/images/toppings/topping-chashu.webp',
    traySide: 'left',
    trayRow: 0,
    mobileOrder: 0,
    layer: { xPct: 33, yPct: 55, sizePct: 54, rotateDeg: -33, zIndex: 2 },
  },
  {
    id: 1,
    key: 'ajitama',
    name: 'Ajitama',
    price: 10000,
    shortPrice: '+10k',
    image: '/images/toppings/topping-ajitama.webp',
    traySide: 'right',
    trayRow: 0,
    mobileOrder: 1,
    layer: { xPct: 68, yPct: 65, sizePct: 39, rotateDeg: -18, zIndex: 4 },
  },
  {
    id: 2,
    key: 'negi',
    name: 'Negi',
    price: 5000,
    shortPrice: '+5k',
    image: '/images/toppings/topping-negi.webp',
    traySide: 'right',
    trayRow: 1,
    mobileOrder: 2,
    layer: { xPct: 51, yPct: 49, sizePct: 28, rotateDeg: 8, zIndex: 6 },
  },
  {
    id: 3,
    key: 'nori',
    name: 'Nori',
    price: 6000,
    shortPrice: '+6k',
    image: '/images/toppings/topping-nori.webp',
    traySide: 'left',
    trayRow: 1,
    mobileOrder: 3,
    layer: { xPct: 47, yPct: 20, sizePct: 42, rotateDeg: 5, zIndex: 1 },
  },
  {
    id: 4,
    key: 'kikurage',
    name: 'Kikurage',
    price: 8000,
    shortPrice: '+8k',
    image: '/images/toppings/topping-kikurage.webp',
    traySide: 'left',
    trayRow: 2,
    mobileOrder: 4,
    layer: { xPct: 69, yPct: 34, sizePct: 36, rotateDeg: 18, zIndex: 3 },
  },
  {
    id: 5,
    key: 'corn',
    name: 'Corn',
    price: 6000,
    shortPrice: '+6k',
    image: '/images/toppings/topping-corn.webp',
    traySide: 'right',
    trayRow: 2,
    mobileOrder: 5,
    layer: { xPct: 40, yPct: 76, sizePct: 27, rotateDeg: -12, zIndex: 5 },
  },
];

export const LEFT_TRAY_TOPPINGS = TOPPINGS.filter((t) => t.traySide === 'left').sort(
  (a, b) => a.trayRow - b.trayRow
);

export const RIGHT_TRAY_TOPPINGS = TOPPINGS.filter((t) => t.traySide === 'right').sort(
  (a, b) => a.trayRow - b.trayRow
);

export function getToppingById(id: number): Topping | undefined {
  return TOPPINGS.find((t) => t.id === id);
}

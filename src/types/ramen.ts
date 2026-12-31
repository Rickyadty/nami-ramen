export type SectionId = 'home' | 'builder' | 'menu' | 'visit';

export interface HeroBowl {
  id: string;
  title: string;
  accent: string;
  subtitle: string;
  image: string;
}

export interface ToppingLayer {
  xPct: number;
  yPct: number;
  sizePct: number;
  rotateDeg: number;
  zIndex: number;
}

export interface Topping {
  id: number;
  key: string;
  name: string;
  price: number;
  shortPrice: string;
  image: string;
  traySide: 'left' | 'right';
  trayRow: 0 | 1 | 2;
  mobileOrder: number;
  layer: ToppingLayer;
}

export interface HouseDish {
  id: string;
  eyebrow: string;
  name: string;
  description: string;
  price: number;
  image: string;
  bowlSide: 'left' | 'right';
}

export interface RamenConfiguration {
  base: string;
  toppings: number[];
}

export interface CartLine {
  name: string;
  price: number;
  image: string;
  isRound: boolean;
}

export interface CartItem {
  id: string;
  kind: 'custom' | 'house';
  title: string;
  image?: string;
  unitPrice: number;
  quantity: number;
  lines: CartLine[];
  configuration?: RamenConfiguration;
}

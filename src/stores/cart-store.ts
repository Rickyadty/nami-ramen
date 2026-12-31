'use client';

import { create } from 'zustand';
import { BASE_BOWL, HOUSE_MENU } from '@/data/menu';
import { getToppingById } from '@/data/toppings';
import { formatIDR } from '@/lib/format';
import type { CartItem, SectionId } from '@/types/ramen';

interface CartStore {
  selectedToppingIds: number[];
  bag: CartItem[];
  bagOpen: boolean;
  bagIndex: number;
  activeSection: SectionId;
  announcement: string;
  lastModalTriggerId: string | null;

  toggleTopping: (id: number) => void;
  addTopping: (id: number) => boolean;
  addCustomBowlToBag: (triggerId?: string) => void;
  addHouseDishToBag: (dishIndex: number, triggerId?: string) => void;
  removeCurrentBowl: () => void;
  switchBagIndex: (delta: number) => void;
  openBag: (triggerId?: string) => void;
  closeBag: () => void;
  setActiveSection: (section: SectionId) => void;
  announce: (message: string) => void;
}

export function getBuilderTotal(selectedToppingIds: number[]): number {
  let total = BASE_BOWL.price;
  for (const id of selectedToppingIds) {
    const t = getToppingById(id);
    if (t) total += t.price;
  }
  return total;
}

export function getBagGrandTotal(bag: CartItem[]): number {
  return bag.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

export const useCartStore = create<CartStore>((set, get) => ({
  selectedToppingIds: [],
  bag: [],
  bagOpen: false,
  bagIndex: 0,
  activeSection: 'home',
  announcement: '',
  lastModalTriggerId: null,

  toggleTopping: (id) => {
    const t = getToppingById(id);
    if (!t) return;
    set((state) => {
      const exists = state.selectedToppingIds.includes(id);
      const next = exists
        ? state.selectedToppingIds.filter((tid) => tid !== id)
        : [...state.selectedToppingIds, id];
      const total = getBuilderTotal(next);
      return {
        selectedToppingIds: next,
        announcement: exists
          ? `${t.name} removed. Total ${formatIDR(total)}.`
          : `${t.name} added. Total ${formatIDR(total)}.`,
      };
    });
  },

  addTopping: (id) => {
    const t = getToppingById(id);
    if (!t) return false;
    const state = get();
    if (state.selectedToppingIds.includes(id)) {
      set({ announcement: `${t.name} is already in your bowl.` });
      return false;
    }
    const next = [...state.selectedToppingIds, id];
    const total = getBuilderTotal(next);
    set({
      selectedToppingIds: next,
      announcement: `${t.name} added. Total ${formatIDR(total)}.`,
    });
    return true;
  },

  addCustomBowlToBag: (triggerId = 'custom') => {
    set((state) => {
      const sortedIds = [...state.selectedToppingIds].sort((a, b) => a - b);
      const total = getBuilderTotal(sortedIds);
      const lines = [
        { name: BASE_BOWL.name, price: BASE_BOWL.price, image: BASE_BOWL.image, isRound: true },
        ...sortedIds
          .map((id) => getToppingById(id))
          .filter((t): t is NonNullable<typeof t> => Boolean(t))
          .map((t) => ({ name: t.name, price: t.price, image: t.image, isRound: false })),
      ];
      const item: CartItem = {
        id: `custom-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
        kind: 'custom',
        title: 'Custom Shoyu',
        unitPrice: total,
        quantity: 1,
        lines,
        configuration: { base: BASE_BOWL.id, toppings: sortedIds },
      };
      const nextBag = [...state.bag, item];
      return {
        bag: nextBag,
        bagIndex: nextBag.length - 1,
        bagOpen: true,
        lastModalTriggerId: triggerId,
        announcement: `Added Custom Shoyu ${formatIDR(total)} to bag. Bag has ${nextBag.length} ${
          nextBag.length === 1 ? 'bowl' : 'bowls'
        }.`,
      };
    });
  },

  addHouseDishToBag: (dishIndex, triggerId) => {
    const dish = HOUSE_MENU[dishIndex];
    if (!dish) return;
    set((state) => {
      const item: CartItem = {
        id: `${dish.id}-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
        kind: 'house',
        title: dish.name,
        image: dish.image,
        unitPrice: dish.price,
        quantity: 1,
        lines: [{ name: dish.name, price: dish.price, image: dish.image, isRound: true }],
      };
      const nextBag = [...state.bag, item];
      return {
        bag: nextBag,
        bagIndex: nextBag.length - 1,
        bagOpen: true,
        lastModalTriggerId: triggerId ?? `dish${dishIndex}`,
        announcement: `Added ${dish.name} ${formatIDR(dish.price)} to bag. Bag has ${nextBag.length} ${
          nextBag.length === 1 ? 'bowl' : 'bowls'
        }.`,
      };
    });
  },

  removeCurrentBowl: () => {
    set((state) => {
      if (state.bag.length === 0) return state;
      const removed = state.bag[state.bagIndex];
      const nextBag = state.bag.filter((_, idx) => idx !== state.bagIndex);
      const nextIdx = Math.max(0, Math.min(state.bagIndex, nextBag.length - 1));
      const grand = getBagGrandTotal(nextBag);
      return {
        bag: nextBag,
        bagIndex: nextIdx,
        announcement:
          nextBag.length === 0
            ? `Removed ${removed.title}. Your bag is now empty.`
            : `Removed ${removed.title}. Total ${formatIDR(grand)}.`,
      };
    });
  },

  switchBagIndex: (delta) => {
    set((state) => {
      if (state.bag.length < 2) return state;
      const nextIdx = (state.bagIndex + delta + state.bag.length) % state.bag.length;
      const active = state.bag[nextIdx];
      return {
        bagIndex: nextIdx,
        announcement: `Bowl ${nextIdx + 1} of ${state.bag.length}: ${active.title}, ${formatIDR(
          active.unitPrice
        )}.`,
      };
    });
  },

  openBag: (triggerId = 'bag') => set({ bagOpen: true, lastModalTriggerId: triggerId }),
  closeBag: () => set({ bagOpen: false }),
  setActiveSection: (section) => set({ activeSection: section }),
  announce: (message) => set({ announcement: message }),
}));

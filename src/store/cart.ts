"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/data/products";
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from "@/config/site";

export interface CartItem {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  qty: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  /** Increments on every add — used to bounce the header badge. */
  bump: number;
  add: (product: Product, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      bump: 0,
      add: (product, qty = 1) => {
        const items = get().items;
        const existing = items.find((i) => i.id === product.id);
        set({
          items: existing
            ? items.map((i) =>
                i.id === product.id ? { ...i, qty: Math.min(i.qty + qty, 99) } : i,
              )
            : [
                ...items,
                {
                  id: product.id,
                  slug: product.slug,
                  name: product.name,
                  price: product.price,
                  image: product.image,
                  qty,
                },
              ],
          bump: get().bump + 1,
        });
      },
      remove: (id) => set({ items: get().items.filter((i) => i.id !== id) }),
      setQty: (id, qty) =>
        set({
          items:
            qty <= 0
              ? get().items.filter((i) => i.id !== id)
              : get().items.map((i) => (i.id === id ? { ...i, qty: Math.min(qty, 99) } : i)),
        }),
      clear: () => set({ items: [], bump: get().bump + 1 }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set({ isOpen: !get().isOpen }),
    }),
    {
      name: "jauhar-cart",
      // Rehydrated after mount so server and client markup always match.
      skipHydration: true,
      partialize: (state) => ({ items: state.items }) as CartState,
    },
  ),
);

export const selectCount = (s: CartState) => s.items.reduce((n, i) => n + i.qty, 0);

export function useCartCount() {
  return useCart((s) => s.items.reduce((n, i) => n + i.qty, 0));
}

export function useCartTotals() {
  const items = useCart((s) => s.items);
  const subtotal = items.reduce((n, i) => n + i.price * i.qty, 0);
  const delivery = items.length === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  return { items, subtotal, delivery, total: subtotal + delivery };
}

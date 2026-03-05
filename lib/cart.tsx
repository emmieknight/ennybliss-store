"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import { products } from "./products";

export type CartItem = { productId: string; qty: number };

type CartCtx = {
  items: CartItem[];
  add: (productId: string) => void;
  remove: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clear: () => void;
  totalNgn: number;
  count: number;
};

const CartContext = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const add = (productId: string) => {
    setItems((prev) => {
      const found = prev.find((i) => i.productId === productId);
      if (!found) return [...prev, { productId, qty: 1 }];
      return prev.map((i) =>
        i.productId === productId ? { ...i, qty: i.qty + 1 } : i
      );
    });
  };

  const remove = (productId: string) =>
    setItems((prev) => prev.filter((i) => i.productId !== productId));

  const setQty = (productId: string, qty: number) => {
    const safeQty = Math.max(1, Math.min(99, Number(qty) || 1));
    setItems((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, qty: safeQty } : i))
    );
  };

  const clear = () => setItems([]);

  const totalNgn = useMemo(() => {
    return items.reduce((sum, item) => {
      const p = products.find((x) => String(x.id) === item.productId);
      return sum + (p ? p.priceNgn * item.qty : 0);
    }, 0);
  }, [items]);

  const count = useMemo(() => items.reduce((a, b) => a + b.qty, 0), [items]);

  const value: CartCtx = { items, add, remove, setQty, clear, totalNgn, count };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>.");
  return ctx;
}
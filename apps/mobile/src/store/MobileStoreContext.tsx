import React, { createContext, useContext, useMemo, useState } from 'react';
import type { MobileProduct } from '../services/catalog';

export interface MobileCartItem {
  product: MobileProduct;
  size: string;
  quantity: number;
}

interface StoreContextValue {
  cart: MobileCartItem[];
  wishlistIds: string[];
  addToCart: (product: MobileProduct, size?: string) => void;
  updateQty: (productId: string, size: string, delta: number) => void;
  toggleWishlist: (productId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
}

const StoreContext = createContext<StoreContextValue>({
  cart: [],
  wishlistIds: [],
  addToCart: () => {},
  updateQty: () => {},
  toggleWishlist: () => {},
  clearCart: () => {},
  cartCount: 0,
  cartSubtotal: 0,
});

export function MobileStoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<MobileCartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlistIds,
      addToCart: (product, size) => {
        const chosenSize = size || product.sizes[0] || 'One Size';
        setCart((prev) => {
          const existing = prev.find((i) => i.product.id === product.id && i.size === chosenSize);
          if (existing) {
            return prev.map((i) =>
              i.product.id === product.id && i.size === chosenSize
                ? { ...i, quantity: i.quantity + 1 }
                : i,
            );
          }
          return [...prev, { product, size: chosenSize, quantity: 1 }];
        });
      },
      updateQty: (productId, size, delta) =>
        setCart((prev) =>
          prev
            .map((i) =>
              i.product.id === productId && i.size === size
                ? { ...i, quantity: i.quantity + delta }
                : i,
            )
            .filter((i) => i.quantity > 0),
        ),
      toggleWishlist: (productId) =>
        setWishlistIds((prev) =>
          prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
        ),
      clearCart: () => setCart([]),
      cartCount: cart.reduce((s, i) => s + i.quantity, 0),
      cartSubtotal: cart.reduce((s, i) => s + i.product.price * i.quantity, 0),
    }),
    [cart, wishlistIds],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useMobileStore() {
  return useContext(StoreContext);
}

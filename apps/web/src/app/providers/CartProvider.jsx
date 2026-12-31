import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { computeCartSummary } from '../../services/mockStore';

const CART_KEY = 'shubamasthu_cart_v1';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

const CartContext = createContext({
  items: [],
  summary: {
    subtotal: 0,
    discount: 0,
    shippingFee: 0,
    tax: 0,
    total: 0,
  },
  addItem: () => {},
  updateQuantity: () => {},
  updateItemSize: () => {},
  removeItem: () => {},
  clearCart: () => {},
  itemCount: 0,
});

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => readJson(CART_KEY, []));

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      // ignore quota errors
    }
  }, [items]);

  const summary = useMemo(() => computeCartSummary(items), [items]);

  const value = useMemo(
    () => ({
      items,
      summary,
      addItem: (item) =>
        setItems((prev) => {
          const key = `${item.productId}::${item.size || ''}::${item.color || ''}`;
          const existing = prev.find((i) => i.key === key);
          if (existing) {
            return prev.map((i) =>
              i.key === key
                ? {
                    ...i,
                    quantity: Math.min(i.quantity + (item.quantity ?? 1), item.maxStock || 20),
                  }
                : i,
            );
          }
          return [
            ...prev,
            {
              key,
              productId: item.productId,
              name: item.name,
              brand: item.brand,
              imageUrl: item.imageUrl,
              unitPrice: item.unitPrice,
              compareAtPrice: item.compareAtPrice,
              size: item.size || 'One Size',
              color: item.color || '',
              maxStock: item.maxStock || 20,
              quantity: item.quantity ?? 1,
            },
          ];
        }),
      updateQuantity: (key, quantity) =>
        setItems((prev) =>
          quantity <= 0
            ? prev.filter((i) => i.key !== key)
            : prev.map((i) =>
                i.key === key ? { ...i, quantity: Math.min(quantity, i.maxStock || 20) } : i,
              ),
        ),
      updateItemSize: (key, nextSize) =>
        setItems((prev) => {
          const target = prev.find((i) => i.key === key);
          if (!target || target.size === nextSize) return prev;
          const nextKey = `${target.productId}::${nextSize}::${target.color || ''}`;
          const existing = prev.find((i) => i.key === nextKey);
          if (existing) {
            return prev
              .filter((i) => i.key !== key)
              .map((i) =>
                i.key === nextKey
                  ? {
                      ...i,
                      quantity: Math.min(i.quantity + target.quantity, i.maxStock || 20),
                    }
                  : i,
              );
          }
          return prev.map((i) => (i.key === key ? { ...i, key: nextKey, size: nextSize } : i));
        }),
      removeItem: (key) => setItems((prev) => prev.filter((i) => i.key !== key)),
      clearCart: () => {
        setItems([]);
      },
      itemCount: items.reduce((sum, i) => sum + (i.quantity ?? 1), 0),
    }),
    [items, summary],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}

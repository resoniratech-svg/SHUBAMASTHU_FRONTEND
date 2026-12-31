import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const WISH_KEY = 'shubamasthu_wishlist_v1';

function readIds() {
  try {
    const raw = localStorage.getItem(WISH_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

const WishlistContext = createContext({
  items: [],
  toggleItem: () => false,
  removeItem: () => {},
  isWishlisted: () => false,
});

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(readIds);

  useEffect(() => {
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      toggleItem: (productId) => {
        let added = false;
        setItems((prev) => {
          if (prev.includes(productId)) {
            added = false;
            return prev.filter((id) => id !== productId);
          }
          added = true;
          return [...prev, productId];
        });
        return added;
      },
      removeItem: (productId) => setItems((prev) => prev.filter((id) => id !== productId)),
      isWishlisted: (productId) => items.includes(productId),
    }),
    [items],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  return useContext(WishlistContext);
}

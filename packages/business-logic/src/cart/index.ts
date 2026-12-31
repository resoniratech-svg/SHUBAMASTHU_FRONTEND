import type { CartItem } from '@shubamasthu/types';

export function upsertCartItem(items: CartItem[], nextItem: CartItem): CartItem[] {
  const idx = items.findIndex(
    (item) => item.productId === nextItem.productId && item.variantId === nextItem.variantId,
  );
  if (idx === -1) return [...items, nextItem];
  return items.map((item, i) =>
    i === idx
      ? {
          ...item,
          quantity: item.maxStock
            ? Math.min(item.quantity + nextItem.quantity, item.maxStock)
            : item.quantity + nextItem.quantity,
        }
      : item,
  );
}

export function removeCartItem(items: CartItem[], itemId: string): CartItem[] {
  return items.filter((item) => item.id !== itemId);
}

export function countCartItems(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

import type { CartItem } from '@shubamasthu/types';

export interface PricingOptions {
  discountAmount?: number;
  freeShippingThreshold?: number;
  flatShippingFee?: number;
  taxRate?: number;
}

export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

export function calculateOrderTotals(items: CartItem[], options: PricingOptions = {}) {
  const {
    discountAmount = 0,
    freeShippingThreshold = 999,
    flatShippingFee = 79,
    taxRate = 0.05,
  } = options;

  const subtotal = calculateSubtotal(items);
  const discount = Math.min(Math.max(0, discountAmount), subtotal);
  const taxableAmount = Math.max(0, subtotal - discount);
  const shippingFee =
    subtotal === 0 || taxableAmount >= freeShippingThreshold ? 0 : flatShippingFee;
  const tax = Math.round(taxableAmount * taxRate * 100) / 100;
  const total = Math.round((taxableAmount + shippingFee + tax) * 100) / 100;

  return { subtotal, discount, shippingFee, tax, total };
}

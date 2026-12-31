import { describe, expect, it } from 'vitest';
import {
  calculateCouponDiscount,
  calculateOrderTotals,
  canTransitionOrderStatus,
  countCartItems,
  upsertCartItem,
} from '../../packages/business-logic/src/index.ts';
import { calculateDiscountPercent, formatCurrency, slugify } from '../../packages/utils/src/index.ts';

describe('@shubamasthu/business-logic', () => {
  it('calculates order totals with free shipping above threshold', () => {
    const items = [{ id: '1', productId: 'p1', name: 'Silk Saree', unitPrice: 2000, quantity: 1 }];
    const totals = calculateOrderTotals(items, {
      discountAmount: 200,
      freeShippingThreshold: 1499,
      flatShippingFee: 99,
      taxRate: 0.05,
    });
    expect(totals.subtotal).toBe(2000);
    expect(totals.discount).toBe(200);
    expect(totals.shippingFee).toBe(0);
    expect(totals.tax).toBe(90);
    expect(totals.total).toBe(1890);
  });

  it('applies flat shipping below threshold', () => {
    const items = [{ id: '1', productId: 'p2', name: 'Dupatta', unitPrice: 900, quantity: 1 }];
    const totals = calculateOrderTotals(items, {
      freeShippingThreshold: 1499,
      flatShippingFee: 99,
      taxRate: 0.05,
    });
    expect(totals.shippingFee).toBe(99);
    expect(totals.total).toBe(1044);
  });

  it('caps percentage coupon discount at maxDiscountAmount', () => {
    const coupon = {
      code: 'SHUBH20',
      type: 'percentage',
      value: 20,
      minOrderAmount: 2499,
      maxDiscountAmount: 1200,
    };
    expect(calculateCouponDiscount(1000, coupon)).toBe(0);
    expect(calculateCouponDiscount(3000, coupon)).toBe(600);
    expect(calculateCouponDiscount(10000, coupon)).toBe(1200);
  });

  it('merges duplicate cart items respecting maxStock', () => {
    const next = upsertCartItem(
      [{ id: '1', productId: 'p1', variantId: 'M', name: 'Kurta', unitPrice: 1000, quantity: 2, maxStock: 3 }],
      { id: '2', productId: 'p1', variantId: 'M', name: 'Kurta', unitPrice: 1000, quantity: 5, maxStock: 3 },
    );
    expect(next).toHaveLength(1);
    expect(countCartItems(next)).toBe(3);
  });

  it('enforces valid order status transitions', () => {
    expect(canTransitionOrderStatus('confirmed', 'processing')).toBe(true);
    expect(canTransitionOrderStatus('shipped', 'delivered')).toBe(true);
    expect(canTransitionOrderStatus('refunded', 'processing')).toBe(false);
  });
});

describe('@shubamasthu/utils', () => {
  it('formats INR currency using en-IN locale', () => {
    expect(formatCurrency(5499)).toContain('5,499');
  });

  it('computes discount percentage and slugs safely', () => {
    expect(calculateDiscountPercent(5499, 8999)).toBe(39);
    expect(calculateDiscountPercent(1000, 1000)).toBe(0);
    expect(slugify('Kanchipuram Heritage Zari Silk Saree!')).toBe('kanchipuram-heritage-zari-silk-saree');
  });
});

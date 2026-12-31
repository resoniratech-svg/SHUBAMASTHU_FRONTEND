export interface CouponRule {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrderAmount?: number;
  maxDiscountAmount?: number;
}

export function calculateCouponDiscount(subtotal: number, coupon?: CouponRule | null): number {
  if (!coupon) return 0;
  if (coupon.minOrderAmount && subtotal < coupon.minOrderAmount) return 0;

  const rawDiscount = coupon.type === 'percentage' ? (subtotal * coupon.value) / 100 : coupon.value;
  const capped = coupon.maxDiscountAmount
    ? Math.min(rawDiscount, coupon.maxDiscountAmount)
    : rawDiscount;

  return Math.round(Math.min(capped, subtotal) * 100) / 100;
}

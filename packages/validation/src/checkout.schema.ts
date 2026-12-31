import { z } from 'zod';

export const checkoutSchema = z.object({
  addressId: z.string().min(1, 'Select a shipping address'),
  paymentMethod: z.enum(['card', 'upi', 'net_banking', 'wallet', 'cod']),
  couponCode: z.string().trim().optional(),
  notes: z.string().max(500).optional(),
});

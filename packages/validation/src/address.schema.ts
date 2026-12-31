import { z } from 'zod';

export const addressSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required'),
  phone: z.string().trim().min(10, 'Enter a valid phone number'),
  line1: z.string().trim().min(4, 'Address line 1 is required'),
  line2: z.string().trim().optional(),
  city: z.string().trim().min(2, 'City is required'),
  state: z.string().trim().min(2, 'State is required'),
  postalCode: z.string().trim().min(5, 'Enter a valid postal code'),
  country: z.string().trim().default('India'),
  label: z.enum(['home', 'work', 'other']).default('home'),
  isDefault: z.boolean().default(false),
});

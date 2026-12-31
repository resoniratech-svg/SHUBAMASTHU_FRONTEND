import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().trim().min(2, 'Product name is required'),
  slug: z.string().trim().min(2, 'Slug is required'),
  description: z.string().trim().min(10, 'Description should be at least 10 characters'),
  categoryId: z.string().min(1, 'Category is required'),
  brand: z.string().trim().optional(),
  price: z.number().nonnegative('Price cannot be negative'),
  compareAtPrice: z.number().nonnegative().optional(),
  stock: z.number().int().nonnegative('Stock cannot be negative'),
  images: z.array(z.string().url()).default([]),
  isActive: z.boolean().default(true),
});

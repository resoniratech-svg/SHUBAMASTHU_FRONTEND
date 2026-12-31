export interface ProductVariant {
  id: string;
  sku: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  attributes: Record<string, string>;
  imageUrl?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  categoryId: string;
  brand?: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  images: string[];
  variants?: ProductVariant[];
  stock: number;
  rating?: number;
  reviewCount?: number;
  tags?: string[];
  isActive: boolean;
  isFeatured?: boolean;
  createdAt: string;
  updatedAt?: string;
}

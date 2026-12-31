export interface CartItem {
  id: string;
  productId: string;
  variantId?: string;
  name: string;
  imageUrl?: string;
  unitPrice: number;
  quantity: number;
  maxStock?: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  tax: number;
  total: number;
}

export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    me: '/auth/me',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
    verifyAccount: '/auth/verify',
  },
  products: {
    list: '/products',
    detail: (id: string) => `/products/${id}`,
    reviews: (id: string) => `/products/${id}/reviews`,
  },
  categories: {
    list: '/categories',
    detail: (id: string) => `/categories/${id}`,
  },
  cart: {
    get: '/cart',
    items: '/cart/items',
    item: (itemId: string) => `/cart/items/${itemId}`,
  },
  orders: {
    list: '/orders',
    detail: (id: string) => `/orders/${id}`,
    track: (id: string) => `/orders/${id}/track`,
  },
  payments: {
    list: '/payments',
    detail: (id: string) => `/payments/${id}`,
    refund: (id: string) => `/payments/${id}/refund`,
  },
  delivery: {
    list: '/delivery',
    assign: (orderId: string) => `/delivery/${orderId}/assign`,
    staff: '/delivery/staff',
  },
} as const;

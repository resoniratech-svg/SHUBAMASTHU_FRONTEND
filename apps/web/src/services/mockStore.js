import {
  DEMO_ADDRESSES,
  DEMO_AUDIT_LOGS,
  DEMO_BANNERS,
  DEMO_CATEGORIES,
  DEMO_COUPONS,
  DEMO_DELIVERY_STAFF,
  DEMO_MEGA_MENU,
  DEMO_NOTIFICATIONS,
  DEMO_ORDERS,
  DEMO_PAYMENTS,
  DEMO_PRODUCTS,
  DEMO_REVIEWS,
  DEMO_USERS,
  createApiClient,
} from '@shubamasthu/api-client';
import { calculateCouponDiscount, calculateOrderTotals } from '@shubamasthu/business-logic';

/**
 * Isolated Mock API Adapter for SHUBAMASTHU_FRONTEND.
 * Switch VITE_API_MODE=live and point VITE_API_BASE_URL to SHUBAMASTHU_BACKEND
 * once the Express/PostgreSQL backend is connected.
 */
export const API_MODE = import.meta.env.VITE_API_MODE || 'mock';
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

export const liveApiClient = createApiClient({
  baseUrl: API_BASE_URL,
  getAuthToken: () => sessionStorage.getItem('shubamasthu_token'),
});

const STORE_KEY = 'shubamasthu_mock_db_v4';

function createInitialDb() {
  return {
    products: DEMO_PRODUCTS,
    categories: DEMO_CATEGORIES,
    banners: DEMO_BANNERS,
    coupons: DEMO_COUPONS,
    reviews: DEMO_REVIEWS,
    users: DEMO_USERS,
    addresses: DEMO_ADDRESSES,
    orders: DEMO_ORDERS,
    payments: DEMO_PAYMENTS,
    deliveryStaff: DEMO_DELIVERY_STAFF,
    deliveries: [
      {
        id: 'del-9001',
        orderId: 'ord-9001',
        assignedStaffId: 'drv-1',
        trackingNumber: 'SHBTRK9001IN',
        status: 'in_transit',
        estimatedDeliveryDate: '2027-01-02',
        events: [
          { status: 'assigned', message: 'Assigned to Karthik Nair', location: 'Bengaluru Hub', timestamp: '2026-12-27T09:15:00Z' },
          { status: 'picked_up', message: 'Picked up from SHUBAMASTHU Studio', location: 'Indiranagar, Bengaluru', timestamp: '2026-12-27T14:30:00Z' },
          { status: 'in_transit', message: 'In transit to destination hub', location: 'Bengaluru Sorting Centre', timestamp: '2026-12-28T16:40:00Z' },
        ],
      },
      {
        id: 'del-9003',
        orderId: 'ord-9003',
        assignedStaffId: 'drv-2',
        trackingNumber: 'SHBTRK9003IN',
        status: 'delivered',
        estimatedDeliveryDate: '2026-12-14',
        events: [
          { status: 'assigned', message: 'Assigned to Vikram Deshmukh', location: 'Bengaluru Hub', timestamp: '2026-12-11T10:00:00Z' },
          { status: 'out_for_delivery', message: 'Out for delivery', location: 'Indiranagar, Bengaluru', timestamp: '2026-12-14T09:20:00Z' },
          { status: 'delivered', message: 'Delivered and signed by customer', location: 'Indiranagar, Bengaluru', timestamp: '2026-12-14T15:10:00Z' },
        ],
      },
    ],
    refunds: [
      {
        id: 'ref-1001',
        orderId: 'ord-9003',
        paymentId: 'pay-5003',
        amount: 2833.95,
        reason: 'Demo sample refund request',
        status: 'pending',
        createdAt: '2026-12-16T11:00:00Z',
      },
    ],
    settings: {
      store: {
        storeName: 'SHUBAMASTHU Retail Pvt. Ltd.',
        supportEmail: 'care@shubamasthu.in',
        supportPhone: '+91 80 4123 8900',
        currency: 'INR',
        timezone: 'Asia/Kolkata',
        gstin: '29AABCS1234F1Z5',
        address: '100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038',
      },
      shipping: {
        freeShippingThreshold: 1499,
        flatShippingFee: 99,
        codEnabled: true,
        codFee: 0,
        returnWindowDays: 14,
        metroDeliveryDays: '2–3 business days',
        standardDeliveryDays: '4–6 business days',
      },
      payment: {
        upiEnabled: true,
        cardsEnabled: true,
        netBankingEnabled: true,
        codEnabled: true,
        gatewayMode: 'demo',
      },
    },
    auditLogs: DEMO_AUDIT_LOGS,
    notifications: DEMO_NOTIFICATIONS,
    tickets: [],
  };
}

function readDb() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) {
      const seed = createInitialDb();
      localStorage.setItem(STORE_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = { ...createInitialDb(), ...JSON.parse(raw) };
    // Non-destructive merge: add any newly introduced seed products while preserving user-created products
    const existingIds = new Set((parsed.products || []).map((p) => p.id));
    const missingSeeds = DEMO_PRODUCTS.filter((p) => !existingIds.has(p.id));
    if (missingSeeds.length > 0) {
      parsed.products = [...(parsed.products || []), ...missingSeeds];
      localStorage.setItem(STORE_KEY, JSON.stringify(parsed));
    }
    return parsed;
  } catch {
    return createInitialDb();
  }
}

function writeDb(db) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(db));
  } catch {
    // ignore storage quota errors in restricted modes
  }
}

export function resetMockDatabase() {
  const seed = createInitialDb();
  writeDb(seed);
  return seed;
}

export function getMegaMenu() {
  return DEMO_MEGA_MENU;
}

export function getDbSnapshot() {
  return readDb();
}

export function addAuditLog(actor, action, target) {
  const db = readDb();
  db.auditLogs = [
    {
      id: `log-${Date.now()}`,
      actor,
      action,
      target,
      timestamp: new Date().toISOString(),
    },
    ...db.auditLogs,
  ];
  writeDb(db);
}

// ---------------------------------------------------------------------------
// Catalog & Search
// ---------------------------------------------------------------------------
export const SUBCATEGORIES_BY_CATEGORY = {
  'cat-men': [
    { value: 'kurtas', label: 'Kurtas & Kurta Sets' },
    { value: 'bandhgalas', label: 'Bandhgalas & Nehru Jackets' },
    { value: 'blazers', label: 'Blazers & Suits' },
    { value: 'shirts', label: 'Linen Shirts' },
    { value: 'trousers', label: 'Chinos & Trousers' },
  ],
  'cat-women': [
    { value: 'sarees', label: 'Handloom Sarees' },
    { value: 'kurta-sets', label: 'Kurta Sets & Anarkalis' },
    { value: 'dupattas', label: 'Dupattas & Stoles' },
    { value: 'dresses', label: 'Linen Dresses' },
    { value: 'coords', label: 'Co-ord Sets' },
    { value: 'tops', label: 'Tops & Tunics' },
  ],
  'cat-kids': [
    { value: 'boys-ethnic', label: 'Boys Festive Clothing' },
    { value: 'boys-casual', label: 'Boys Everyday Sets' },
    { value: 'girls-ethnic', label: 'Girls Ethnic & Lehengas' },
    { value: 'girls-casual', label: 'Girls Casual Dresses' },
  ],
  'cat-ethnic': [
    { value: 'sarees', label: 'Sarees' },
    { value: 'kurta-sets', label: 'Kurta Sets & Anarkalis' },
    { value: 'kurtas', label: 'Men’s Kurtas' },
    { value: 'bandhgalas', label: 'Nehru Jackets & Bandhgalas' },
    { value: 'dupattas', label: 'Dupattas' },
  ],
  'cat-western': [
    { value: 'dresses', label: 'Linen Dresses' },
    { value: 'coords', label: 'Co-ord Sets' },
    { value: 'tops', label: 'Tops & Tunics' },
    { value: 'blazers', label: 'Blazers & Suits' },
    { value: 'shirts', label: 'Shirts' },
    { value: 'trousers', label: 'Chinos & Trousers' },
  ],
  'cat-occasion': [
    { value: 'bandhgalas', label: 'Bandhgalas & Suits' },
    { value: 'sarees', label: 'Sarees & Lehengas' },
    { value: 'kurta-sets', label: 'Anarkali & Kurta Sets' },
    { value: 'blazers', label: 'Blazers & Jackets' },
  ],
};

export function getSubcategoryLabel(slug) {
  for (const list of Object.values(SUBCATEGORIES_BY_CATEGORY)) {
    const found = list.find((s) => s.value === slug);
    if (found) return found.label;
  }
  return slug;
}

export async function listProducts(params = {}) {
  const db = readDb();
  let items = db.products.filter((p) => (params.includeInactive ? true : p.isActive));

  if (params.category && params.category !== 'all') {
    const slug = params.category.toLowerCase();
    const cat = db.categories.find((c) => c.slug === slug || c.id === params.category);
    if (slug === 'men' || slug === 'women' || slug === 'kids') {
      items = items.filter((p) => p.categoryId === cat?.id || p.gender === slug);
    } else if (slug === 'ethnic-wear') {
      items = items.filter(
        (p) =>
          p.categoryId === 'cat-ethnic' ||
          ['sarees', 'lehengas', 'kurtas', 'kurta-sets', 'bandhgalas', 'dupattas', 'boys-ethnic', 'girls-ethnic'].includes(
            p.subcategory,
          ),
      );
    } else if (slug === 'western-wear') {
      items = items.filter(
        (p) =>
          p.categoryId === 'cat-western' ||
          ['dresses', 'coords', 'tops', 'blazers', 'shirts', 'trousers'].includes(p.subcategory),
      );
    } else if (slug === 'occasion-wear') {
      items = items.filter(
        (p) =>
          p.categoryId === 'cat-occasion' ||
          String(p.occasion || '').toLowerCase().includes('wedding') ||
          String(p.occasion || '').toLowerCase().includes('reception'),
      );
    } else if (cat) {
      items = items.filter((p) => p.categoryId === cat.id);
    }
  }
  if (params.sub) {
    items = items.filter((p) => p.subcategory === params.sub);
  }
  if (params.brand) {
    items = items.filter(
      (p) => (p.brand || '').toLowerCase() === params.brand.toLowerCase(),
    );
  }
  if (params.brands?.length) {
    items = items.filter((p) => params.brands.includes(p.brand));
  }
  if (params.sizes?.length) {
    items = items.filter((p) => p.sizes?.some((s) => params.sizes.includes(s)));
  }
  if (params.colors?.length) {
    items = items.filter((p) =>
      p.colors?.some((c) => params.colors.includes(c.name)),
    );
  }
  if (params.materials?.length) {
    items = items.filter((p) => params.materials.includes(p.material));
  }
  if (params.occasions?.length) {
    items = items.filter((p) => params.occasions.includes(p.occasion));
  }
  if (params.gender) {
    items = items.filter((p) => p.gender === params.gender);
  }
  if (params.maxPrice) {
    items = items.filter((p) => p.price <= Number(params.maxPrice));
  }
  if (params.minPrice) {
    items = items.filter((p) => p.price >= Number(params.minPrice));
  }
  if (params.minDiscount) {
    items = items.filter((p) => {
      if (!p.compareAtPrice || p.compareAtPrice <= p.price) return false;
      const pct = Math.round(((p.compareAtPrice - p.price) / p.compareAtPrice) * 100);
      return pct >= Number(params.minDiscount);
    });
  }
  if (params.minRating) {
    items = items.filter((p) => (p.rating ?? 0) >= Number(params.minRating));
  }
  if (params.inStockOnly) {
    items = items.filter((p) => p.stock > 0);
  }
  if (params.q) {
    const q = params.q.trim().toLowerCase();
    items = items.filter((p) =>
      [p.name, p.brand, p.slug, p.description, p.material, p.subcategory, ...(p.tags || [])]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q),
    );
  }

  switch (params.sort) {
    case 'newest':
      items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      break;
    case 'price_asc':
      items.sort((a, b) => a.price - b.price);
      break;
    case 'price_desc':
      items.sort((a, b) => b.price - a.price);
      break;
    case 'discount':
      items.sort((a, b) => {
        const da = a.compareAtPrice ? (a.compareAtPrice - a.price) / a.compareAtPrice : 0;
        const dbPct = b.compareAtPrice ? (b.compareAtPrice - b.price) / b.compareAtPrice : 0;
        return dbPct - da;
      });
      break;
    case 'rating':
      items.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
      break;
    case 'popular':
      items.sort((a, b) => (b.reviewCount ?? 0) - (a.reviewCount ?? 0));
      break;
    default:
      items.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
  }

  return items;
}

export async function getProductById(id) {
  const db = readDb();
  return db.products.find((p) => p.id === id || p.slug === id) || null;
}

export async function listCategories() {
  return readDb().categories;
}

export async function listBanners() {
  return readDb()
    .banners.filter((b) => b.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function listCoupons() {
  return readDb().coupons.filter((c) => c.isActive);
}

export async function getReviewsByProduct(productId) {
  return readDb().reviews.filter((r) => r.productId === productId);
}

function recalculateProductRating(db, productId) {
  const productReviews = db.reviews.filter((r) => r.productId === productId);
  if (productReviews.length === 0) return;
  const avg =
    productReviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / productReviews.length;
  db.products = db.products.map((p) =>
    p.id === productId
      ? {
          ...p,
          rating: Math.round(avg * 10) / 10,
          reviewCount: productReviews.length,
        }
      : p,
  );
}

export async function addProductReview(productId, review) {
  const db = readDb();
  const next = {
    id: `rev-${Date.now()}`,
    productId,
    author: review.author?.trim() || 'SHUBAMASTHU Customer',
    rating: Math.min(5, Math.max(1, Number(review.rating) || 5)),
    title: review.title.trim(),
    comment: review.comment.trim(),
    fit: review.fit || 'true_to_size',
    helpfulCount: 0,
    verified: true,
    createdAt: new Date().toISOString().slice(0, 10),
  };
  db.reviews = [next, ...db.reviews];
  recalculateProductRating(db, productId);
  writeDb(db);
  return next;
}

export function markReviewHelpful(reviewId) {
  const db = readDb();
  db.reviews = db.reviews.map((r) =>
    r.id === reviewId ? { ...r, helpfulCount: (r.helpfulCount || 0) + 1 } : r,
  );
  writeDb(db);
  return db.reviews;
}

export function checkPincodeServiceability(pincode) {
  const clean = String(pincode || '').trim();
  if (!/^[1-9][0-9]{5}$/.test(clean)) {
    return { valid: false, message: 'Enter a valid 6-digit Indian PIN code.' };
  }
  const metroPrefixes = ['11', '40', '50', '56', '60', '70', '30', '41'];
  const isMetro = metroPrefixes.some((prefix) => clean.startsWith(prefix));
  const days = isMetro ? 3 : 5;
  const est = new Date();
  est.setDate(est.getDate() + days);
  return {
    valid: true,
    serviceable: true,
    codAvailable: true,
    deliveryCharge: 0,
    estimatedDate: est.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    }),
    message: isMetro
      ? 'Express delivery available to your location.'
      : 'Standard insured pan-India delivery available.',
  };
}

// ---------------------------------------------------------------------------
// Cart Pricing & Coupons
// ---------------------------------------------------------------------------
export function computeCartSummary(items, couponCode) {
  const db = readDb();
  const normalizedCode = (couponCode || '').trim().toUpperCase();
  const coupon = normalizedCode
    ? db.coupons.find((c) => c.code.toUpperCase() === normalizedCode && c.isActive)
    : null;
  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const discount = calculateCouponDiscount(subtotal, coupon);
  const totals = calculateOrderTotals(items, {
    discountAmount: discount,
    freeShippingThreshold: 1499,
    flatShippingFee: 99,
    taxRate: 0.05,
  });
  let couponError = null;
  if (normalizedCode && !coupon) {
    couponError = 'Invalid or expired coupon code.';
  } else if (coupon && subtotal < coupon.minOrderAmount) {
    couponError = `Minimum order of ₹${coupon.minOrderAmount.toLocaleString('en-IN')} required for ${coupon.code}.`;
  }
  return { ...totals, appliedCoupon: coupon && discount > 0 ? coupon : null, couponError };
}

// ---------------------------------------------------------------------------
// Addresses & Orders
// ---------------------------------------------------------------------------
export function listAddresses() {
  return readDb().addresses;
}

export function saveAddress(addr) {
  const db = readDb();
  if (addr.id) {
    if (addr.isDefault) {
      db.addresses = db.addresses.map((a) => ({ ...a, isDefault: a.id === addr.id }));
    }
    db.addresses = db.addresses.map((a) => (a.id === addr.id ? { ...a, ...addr } : a));
  } else {
    const newAddr = { ...addr, id: `addr-${Date.now()}` };
    if (newAddr.isDefault) {
      db.addresses = db.addresses.map((a) => ({ ...a, isDefault: false }));
    }
    db.addresses = [newAddr, ...db.addresses];
  }
  writeDb(db);
  return db.addresses;
}

export function deleteAddress(id) {
  const db = readDb();
  db.addresses = db.addresses.filter((a) => a.id !== id);
  writeDb(db);
  return db.addresses;
}

export function listOrders(userId) {
  const orders = readDb().orders;
  if (!userId) return orders;
  return orders.filter((o) => o.userId === userId);
}

export function hasUserPurchasedProduct(userId, productId) {
  if (!userId || !productId) return false;
  return readDb().orders.some(
    (order) =>
      order.userId === userId &&
      order.status === 'delivered' &&
      (order.items || []).some((item) => item.productId === productId),
  );
}

export function getOrderById(orderId) {
  return readDb().orders.find((o) => o.id === orderId || o.orderNumber === orderId) || null;
}

export function createDemoOrder({ userId, items, shippingAddress, paymentMethod, couponCode }) {
  const db = readDb();
  const summary = computeCartSummary(items, couponCode);
  const now = new Date().toISOString();
  const orderId = `ord-${Date.now()}`;
  const orderNumber = `SHB-2026-${String(Math.floor(1000 + Math.random() * 8999))}`;
  const paymentId = `pay-${Date.now()}`;

  const order = {
    id: orderId,
    orderNumber,
    userId: userId || 'guest',
    items: items.map((i) => ({
      productId: i.productId,
      name: i.name,
      imageUrl: i.imageUrl,
      size: i.size,
      color: i.color,
      unitPrice: i.unitPrice,
      quantity: i.quantity,
      lineTotal: i.unitPrice * i.quantity,
    })),
    shippingAddress,
    status: 'confirmed',
    paymentId,
    paymentMethod,
    couponCode: summary.appliedCoupon?.code || null,
    subtotal: summary.subtotal,
    discount: summary.discount,
    shippingFee: summary.shippingFee,
    tax: summary.tax,
    total: summary.total,
    isDemoOrder: true,
    createdAt: now,
    updatedAt: now,
  };

  const payment = {
    id: paymentId,
    orderId,
    amount: summary.total,
    currency: 'INR',
    method: paymentMethod,
    status: paymentMethod === 'cod' ? 'pending' : 'paid',
    transactionRef: `DEMO-${paymentMethod.toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`,
    paidAt: paymentMethod === 'cod' ? undefined : now,
    createdAt: now,
  };

  // Decrement stock in mock DB
  for (const item of items) {
    db.products = db.products.map((p) =>
      p.id === item.productId ? { ...p, stock: Math.max(0, p.stock - item.quantity) } : p,
    );
  }

  db.orders = [order, ...db.orders];
  db.payments = [payment, ...db.payments];
  db.notifications = [
    {
      id: `notif-${Date.now()}`,
      title: `Order ${orderNumber} placed (Demo)`,
      message: `Thank you for testing checkout. Total: ₹${summary.total.toLocaleString('en-IN')}.`,
      type: 'order',
      read: false,
      createdAt: now,
    },
    ...db.notifications,
  ];
  writeDb(db);
  return order;
}

// ---------------------------------------------------------------------------
// Admin CRUD (persists to localStorage so storefront updates immediately)
// ---------------------------------------------------------------------------
export function upsertAdminProduct(product, actor = 'Admin') {
  const db = readDb();
  const now = new Date().toISOString();
  if (product.id && db.products.some((p) => p.id === product.id)) {
    db.products = db.products.map((p) =>
      p.id === product.id ? { ...p, ...product, updatedAt: now } : p,
    );
    writeDb(db);
    addAuditLog(actor, 'Updated product', `${product.sku || product.id} (${product.name})`);
    return product;
  }
  const newProduct = {
    ...product,
    id: `prod-${Date.now()}`,
    slug: (product.name || 'product').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    currency: 'INR',
    rating: product.rating ?? 4.6,
    reviewCount: product.reviewCount ?? 0,
    images: product.images?.length ? product.images : ['/images/prod-women-saree.jpg'],
    sizes: product.sizes?.length ? product.sizes : ['S', 'M', 'L', 'XL'],
    colors: product.colors?.length ? product.colors : [{ name: 'Garnet', hex: '#8B2635' }],
    badges: product.badges?.length ? product.badges : ['NEW'],
    care: ['Refer to garment label'],
    specifications: { Seller: 'SHUBAMASTHU Official' },
    taxPercent: 12,
    isActive: true,
    isNewArrival: true,
    createdAt: now,
  };
  db.products = [newProduct, ...db.products];
  writeDb(db);
  addAuditLog(actor, 'Created product', `${newProduct.sku || newProduct.id} (${newProduct.name})`);
  return newProduct;
}

export function deleteAdminProduct(id, actor = 'Admin') {
  const db = readDb();
  const target = db.products.find((p) => p.id === id);
  db.products = db.products.filter((p) => p.id !== id);
  writeDb(db);
  addAuditLog(actor, 'Deleted product', target ? target.name : id);
}

export function adjustProductStock(id, delta, actor = 'Admin') {
  const db = readDb();
  db.products = db.products.map((p) =>
    p.id === id ? { ...p, stock: Math.max(0, p.stock + Number(delta)) } : p,
  );
  writeDb(db);
  addAuditLog(actor, 'Adjusted stock', `${id} (${delta >= 0 ? '+' : ''}${delta})`);
}

export function updateOrderStatus(orderId, status, actor = 'Admin') {
  const db = readDb();
  db.orders = db.orders.map((o) =>
    o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o,
  );
  writeDb(db);
  addAuditLog(actor, 'Updated order status', `${orderId} → ${status}`);
}

export function upsertCategory(category, actor = 'Admin') {
  const db = readDb();
  if (category.id && db.categories.some((c) => c.id === category.id)) {
    db.categories = db.categories.map((c) => (c.id === category.id ? { ...c, ...category } : c));
  } else {
    db.categories = [
      ...db.categories,
      {
        ...category,
        id: `cat-${Date.now()}`,
        slug: category.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        isActive: true,
        imageUrl: category.imageUrl || '/images/prod-women-saree.jpg',
      },
    ];
  }
  writeDb(db);
  addAuditLog(actor, 'Saved category', category.name);
  return db.categories;
}

export function upsertCoupon(coupon, actor = 'Admin') {
  const db = readDb();
  const normalized = { ...coupon, code: coupon.code.toUpperCase() };
  if (db.coupons.some((c) => c.code === normalized.code)) {
    db.coupons = db.coupons.map((c) => (c.code === normalized.code ? { ...c, ...normalized } : c));
  } else {
    db.coupons = [{ ...normalized, isActive: true }, ...db.coupons];
  }
  writeDb(db);
  addAuditLog(actor, 'Saved coupon', normalized.code);
  return db.coupons;
}

export function submitSupportTicket(ticket) {
  const db = readDb();
  const created = {
    id: `TKT-${Math.floor(10000 + Math.random() * 89999)}`,
    ...ticket,
    status: 'open',
    createdAt: new Date().toISOString(),
  };
  db.tickets = [created, ...db.tickets];
  writeDb(db);
  return created;
}

// ---------------------------------------------------------------------------
// Extended Admin & Customer Operations (Dispatch, Tracking, Refunds, Settings)
// ---------------------------------------------------------------------------
export function deleteCategory(id, actor = 'Admin') {
  const db = readDb();
  const target = db.categories.find((c) => c.id === id);
  db.categories = db.categories.filter((c) => c.id !== id);
  writeDb(db);
  addAuditLog(actor, 'Deleted category', target ? target.name : id);
  return db.categories;
}

export function toggleCategoryActive(id, actor = 'Admin') {
  const db = readDb();
  db.categories = db.categories.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c));
  writeDb(db);
  addAuditLog(actor, 'Toggled category status', id);
  return db.categories;
}

export function toggleCouponActive(code, actor = 'Admin') {
  const db = readDb();
  db.coupons = db.coupons.map((c) => (c.code === code ? { ...c, isActive: !c.isActive } : c));
  writeDb(db);
  addAuditLog(actor, 'Toggled coupon', code);
  return db.coupons;
}

export function deleteCoupon(code, actor = 'Admin') {
  const db = readDb();
  db.coupons = db.coupons.filter((c) => c.code !== code);
  writeDb(db);
  addAuditLog(actor, 'Deleted coupon', code);
  return db.coupons;
}

export function upsertBanner(banner, actor = 'Admin') {
  const db = readDb();
  if (banner.id && db.banners.some((b) => b.id === banner.id)) {
    db.banners = db.banners.map((b) => (b.id === banner.id ? { ...b, ...banner } : b));
  } else {
    db.banners = [
      ...db.banners,
      {
        ...banner,
        id: `banner-${Date.now()}`,
        displayOrder: Number(banner.displayOrder) || db.banners.length + 1,
        isActive: banner.isActive ?? true,
        desktopImage: banner.desktopImage || '/images/hero-festive.jpg',
        mobileImage: banner.mobileImage || banner.desktopImage || '/images/hero-festive.jpg',
      },
    ];
  }
  writeDb(db);
  addAuditLog(actor, 'Saved banner', banner.title || banner.id);
  return db.banners;
}

export function toggleBannerActive(id, actor = 'Admin') {
  const db = readDb();
  db.banners = db.banners.map((b) => (b.id === id ? { ...b, isActive: !b.isActive } : b));
  writeDb(db);
  addAuditLog(actor, 'Toggled banner', id);
  return db.banners;
}

export function deleteBanner(id, actor = 'Admin') {
  const db = readDb();
  db.banners = db.banners.filter((b) => b.id !== id);
  writeDb(db);
  addAuditLog(actor, 'Deleted banner', id);
  return db.banners;
}

export function deleteReview(id, actor = 'Admin') {
  const db = readDb();
  const target = db.reviews.find((r) => r.id === id);
  db.reviews = db.reviews.filter((r) => r.id !== id);
  if (target) {
    recalculateProductRating(db, target.productId);
  }
  writeDb(db);
  addAuditLog(actor, 'Removed review', id);
  return db.reviews;
}

export function getDeliveryByOrderId(orderId) {
  return (readDb().deliveries || []).find((d) => d.orderId === orderId) || null;
}

export function assignDelivery({ orderId, staffId, trackingNumber, estimatedDeliveryDate, location = 'Bengaluru Hub' }, actor = 'Admin') {
  const db = readDb();
  const staff = db.deliveryStaff.find((s) => s.id === staffId);
  const now = new Date().toISOString();
  const trk = trackingNumber || `SHBTRK${String(orderId).replace(/\D/g, '').slice(-4) || Math.floor(1000 + Math.random() * 8999)}IN`;
  const existing = (db.deliveries || []).find((d) => d.orderId === orderId);
  const event = {
    status: 'assigned',
    message: `Assigned to ${staff ? staff.name : 'delivery partner'}`,
    location,
    timestamp: now,
  };
  if (existing) {
    db.deliveries = db.deliveries.map((d) =>
      d.orderId === orderId
        ? {
            ...d,
            assignedStaffId: staffId,
            trackingNumber: trk,
            estimatedDeliveryDate: estimatedDeliveryDate || d.estimatedDeliveryDate,
            status: 'assigned',
            events: [event, ...(d.events || [])],
          }
        : d,
    );
  } else {
    db.deliveries = [
      {
        id: `del-${Date.now()}`,
        orderId,
        assignedStaffId: staffId,
        trackingNumber: trk,
        status: 'assigned',
        estimatedDeliveryDate: estimatedDeliveryDate || '',
        events: [event],
      },
      ...(db.deliveries || []),
    ];
  }
  db.orders = db.orders.map((o) =>
    o.id === orderId && ['confirmed', 'processing', 'packed'].includes(o.status)
      ? { ...o, status: 'shipped', updatedAt: now }
      : o,
  );
  writeDb(db);
  addAuditLog(actor, 'Assigned delivery', `${orderId} → ${staff?.name || staffId} (${trk})`);
  return db.deliveries;
}

export function addTrackingEvent({ orderId, status, message, location }, actor = 'Admin') {
  const db = readDb();
  const now = new Date().toISOString();
  const event = { status, message, location: location || 'Bengaluru Hub', timestamp: now };
  const exists = (db.deliveries || []).some((d) => d.orderId === orderId);
  if (exists) {
    db.deliveries = db.deliveries.map((d) =>
      d.orderId === orderId ? { ...d, status, events: [event, ...(d.events || [])] } : d,
    );
  } else {
    db.deliveries = [
      {
        id: `del-${Date.now()}`,
        orderId,
        trackingNumber: `SHBTRK${Math.floor(1000 + Math.random() * 8999)}IN`,
        status,
        events: [event],
      },
      ...(db.deliveries || []),
    ];
  }
  const orderStatusMap = {
    picked_up: 'packed',
    in_transit: 'shipped',
    out_for_delivery: 'out_for_delivery',
    delivered: 'delivered',
  };
  if (orderStatusMap[status]) {
    db.orders = db.orders.map((o) =>
      o.id === orderId ? { ...o, status: orderStatusMap[status], updatedAt: now } : o,
    );
  }
  writeDb(db);
  addAuditLog(actor, 'Updated tracking', `${orderId} → ${status}`);
  return db.deliveries;
}

export function addDeliveryStaff(staff, actor = 'Admin') {
  const db = readDb();
  const next = { ...staff, id: `drv-${Date.now()}`, isAvailable: true };
  db.deliveryStaff = [next, ...db.deliveryStaff];
  writeDb(db);
  addAuditLog(actor, 'Added delivery staff', next.name);
  return db.deliveryStaff;
}

export function toggleStaffAvailability(id, actor = 'Admin') {
  const db = readDb();
  db.deliveryStaff = db.deliveryStaff.map((s) =>
    s.id === id ? { ...s, isAvailable: !s.isAvailable } : s,
  );
  writeDb(db);
  addAuditLog(actor, 'Updated staff availability', id);
  return db.deliveryStaff;
}

export function requestOrderRefund({ orderId, reason, amount }, actor = 'Customer') {
  const db = readDb();
  const order = db.orders.find((o) => o.id === orderId);
  if (!order) return null;
  const refund = {
    id: `ref-${Date.now()}`,
    orderId,
    paymentId: order.paymentId,
    amount: Number(amount) || order.total,
    reason: reason || 'Customer requested return/refund',
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  db.refunds = [refund, ...(db.refunds || [])];
  writeDb(db);
  addAuditLog(actor, 'Requested refund', `${order.orderNumber} (${refund.reason})`);
  return refund;
}

export function updateRefundStatus(refundId, status, actor = 'Admin') {
  const db = readDb();
  const target = (db.refunds || []).find((r) => r.id === refundId);
  db.refunds = (db.refunds || []).map((r) => (r.id === refundId ? { ...r, status } : r));
  if (status === 'processed' && target) {
    db.orders = db.orders.map((o) =>
      o.id === target.orderId ? { ...o, status: 'refunded', updatedAt: new Date().toISOString() } : o,
    );
    db.payments = db.payments.map((p) =>
      p.id === target.paymentId ? { ...p, status: 'refunded' } : p,
    );
  }
  writeDb(db);
  addAuditLog(actor, 'Updated refund', `${refundId} → ${status}`);
  return db.refunds;
}

export function customerCancelOrder(orderId, reason = 'Cancelled by customer') {
  const db = readDb();
  const order = db.orders.find((o) => o.id === orderId);
  if (!order || ['delivered', 'cancelled', 'refunded'].includes(order.status)) return null;
  db.orders = db.orders.map((o) =>
    o.id === orderId
      ? { ...o, status: 'cancelled', cancelReason: reason, updatedAt: new Date().toISOString() }
      : o,
  );
  writeDb(db);
  addAuditLog('Customer', 'Cancelled order', `${order.orderNumber}: ${reason}`);
  return db.orders.find((o) => o.id === orderId);
}

export function saveSettings(section, values, actor = 'Admin') {
  const db = readDb();
  db.settings = {
    ...db.settings,
    [section]: { ...(db.settings?.[section] || {}), ...values },
  };
  writeDb(db);
  addAuditLog(actor, 'Updated settings', section);
  return db.settings;
}

export function broadcastNotification(notif, actor = 'Admin') {
  const db = readDb();
  const next = {
    id: `notif-${Date.now()}`,
    title: notif.title,
    message: notif.message,
    type: notif.type || 'promo',
    read: false,
    createdAt: new Date().toISOString(),
  };
  db.notifications = [next, ...db.notifications];
  writeDb(db);
  addAuditLog(actor, 'Broadcast notification', next.title);
  return db.notifications;
}

export function markNotificationRead(id) {
  const db = readDb();
  db.notifications = db.notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
  writeDb(db);
  return db.notifications;
}

export function markAllNotificationsRead() {
  const db = readDb();
  db.notifications = db.notifications.map((n) => ({ ...n, read: true }));
  writeDb(db);
  return db.notifications;
}

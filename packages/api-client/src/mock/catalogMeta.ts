export interface MegaMenuGroup {
  title: string;
  links: Array<{ label: string; to: string }>;
}

export interface MegaMenuCategory {
  id: string;
  label: string;
  slug: string;
  to: string;
  highlightColor?: string;
  groups: MegaMenuGroup[];
  promoImage: string;
  promoTitle: string;
  promoSubtitle: string;
  promoTo: string;
}

export interface HeroBanner {
  id: string;
  title: string;
  subtitle: string;
  eyebrow: string;
  ctaText: string;
  destinationUrl: string;
  desktopImage: string;
  mobileImage: string;
  displayOrder: number;
  isActive: boolean;
  startDate?: string;
  endDate?: string;
}

export interface DemoCoupon {
  code: string;
  title: string;
  description: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrderAmount: number;
  maxDiscountAmount?: number;
  expiresAt: string;
  isActive: boolean;
}

export const DEMO_MEGA_MENU: MegaMenuCategory[] = [
  {
    id: 'men',
    label: 'Men',
    slug: 'men',
    to: '/category/men',
    groups: [
      {
        title: 'Ethnic & Festive',
        links: [
          { label: 'Kurtas & Kurta Sets', to: '/category/men?sub=kurtas' },
          { label: 'Nehru Jackets & Bandhgalas', to: '/category/men?sub=bandhgalas' },
        ],
      },
      {
        title: 'Tailored & Casual',
        links: [
          { label: 'Blazers & Suits', to: '/category/men?sub=blazers' },
          { label: 'Linen Shirts', to: '/category/men?sub=shirts' },
          { label: 'Chinos & Trousers', to: '/category/men?sub=trousers' },
        ],
      },
    ],
    promoImage: '/images/prod-men-kurta.jpg',
    promoTitle: 'Royal Linen Edit',
    promoSubtitle: 'Tailored kurtas & jackets starting at ₹1,899',
    promoTo: '/category/men',
  },
  {
    id: 'women',
    label: 'Women',
    slug: 'women',
    to: '/category/women',
    groups: [
      {
        title: 'Indian & Ethnic Wear',
        links: [
          { label: 'Handloom Sarees', to: '/category/women?sub=sarees' },
          { label: 'Kurta Sets & Anarkalis', to: '/category/women?sub=kurta-sets' },
          { label: 'Dupattas & Stoles', to: '/category/women?sub=dupattas' },
        ],
      },
      {
        title: 'Western Wear',
        links: [
          { label: 'Linen Dresses', to: '/category/women?sub=dresses' },
          { label: 'Co-ord Sets', to: '/category/women?sub=coords' },
          { label: 'Tops & Tunics', to: '/category/women?sub=tops' },
        ],
      },
    ],
    promoImage: '/images/prod-women-saree.jpg',
    promoTitle: 'Heritage Silk Studio',
    promoSubtitle: 'Artisan weaves crafted for timeless occasions',
    promoTo: '/category/women',
  },
  {
    id: 'kids',
    label: 'Kids',
    slug: 'kids',
    to: '/category/kids',
    groups: [
      {
        title: 'Boys Clothing',
        links: [
          { label: 'Festive Kurta Sets', to: '/category/kids?sub=boys-ethnic' },
          { label: 'Everyday Cotton Sets', to: '/category/kids?sub=boys-casual' },
        ],
      },
      {
        title: 'Girls Clothing',
        links: [
          { label: 'Ethnic Frocks & Lehengas', to: '/category/kids?sub=girls-ethnic' },
          { label: 'Casual Cotton Dresses', to: '/category/kids?sub=girls-casual' },
        ],
      },
    ],
    promoImage: '/images/prod-kids-festive.jpg',
    promoTitle: 'Little Celebrations',
    promoSubtitle: 'Breathable organic cotton festive clothing',
    promoTo: '/category/kids',
  },
  {
    id: 'ethnic',
    label: 'Ethnic Wear',
    slug: 'ethnic-wear',
    to: '/category/ethnic-wear',
    groups: [
      {
        title: 'Signature Indian Wear',
        links: [
          { label: 'Silk & Handloom Sarees', to: '/category/women?sub=sarees' },
          { label: 'Anarkali & Kurta Sets', to: '/category/women?sub=kurta-sets' },
          { label: 'Men’s Festive Kurtas', to: '/category/men?sub=kurtas' },
          { label: 'Nehru Jackets', to: '/category/men?sub=bandhgalas' },
        ],
      },
    ],
    promoImage: '/images/hero-festive.jpg',
    promoTitle: 'Wedding & Festive Edit',
    promoSubtitle: 'Handwoven sarees, kurtas & layered jackets',
    promoTo: '/category/ethnic-wear',
  },
  {
    id: 'western',
    label: 'Western Wear',
    slug: 'western-wear',
    to: '/category/western-wear',
    groups: [
      {
        title: 'Modern Silhouettes',
        links: [
          { label: 'Linen Midi Dresses', to: '/category/women?sub=dresses' },
          { label: 'Co-ord Sets', to: '/category/women?sub=coords' },
          { label: 'Tailored Blazers', to: '/category/men?sub=blazers' },
          { label: 'Shirts & Chinos', to: '/category/men?sub=shirts' },
        ],
      },
    ],
    promoImage: '/images/prod-women-western.jpg',
    promoTitle: 'Everyday Tailoring',
    promoSubtitle: 'Breathable pure linen essentials',
    promoTo: '/category/western-wear',
  },
  {
    id: 'new',
    label: 'New Arrivals',
    slug: 'new-arrivals',
    to: '/shop?sort=newest',
    groups: [],
    promoImage: '/images/hero-festive.jpg',
    promoTitle: 'Just Dropped',
    promoSubtitle: 'Fresh silhouettes across every wardrobe',
    promoTo: '/shop?sort=newest',
  },
  {
    id: 'offers',
    label: 'Offers',
    slug: 'offers',
    to: '/offers',
    highlightColor: '#8B2635',
    groups: [],
    promoImage: '/images/hero-festive.jpg',
    promoTitle: 'Season Edit',
    promoSubtitle: 'Up to 45% off selected clothing',
    promoTo: '/offers',
  },
];

export const DEMO_BANNERS: HeroBanner[] = [
  {
    id: 'banner-1',
    eyebrow: 'NEW SEASON EDIT 2026',
    title: 'Timeless Craft, Modern Silhouette',
    subtitle:
      'Discover SHUBAMASTHU’s signature festive sarees, tailored linen kurtas, and contemporary clothing designed in India.',
    ctaText: 'Shop the Collection',
    destinationUrl: '/shop',
    desktopImage: '/images/hero-festive.jpg',
    mobileImage: '/images/hero-festive.jpg',
    displayOrder: 1,
    isActive: true,
  },
  {
    id: 'banner-2',
    eyebrow: 'EVERYDAY WARDROBE',
    title: 'Breathable Linen. Effortless Polish.',
    subtitle:
      'Tailored shirts, structured blazers, and versatile dresses crafted for Indian weather — from desk to dinner.',
    ctaText: 'Explore Western Wear',
    destinationUrl: '/category/western-wear',
    desktopImage: '/images/prod-men-blazer.jpg',
    mobileImage: '/images/prod-men-blazer.jpg',
    displayOrder: 2,
    isActive: true,
  },
  {
    id: 'banner-3',
    eyebrow: 'ETHNIC & FESTIVE',
    title: 'Handwoven Silk & Organic Cotton',
    subtitle:
      'Celebrate every gathering in pure Kanchipuram zari sarees, Anarkalis, Nehru jackets, and kids festive kurtas.',
    ctaText: 'Shop Ethnic Wear',
    destinationUrl: '/category/ethnic-wear',
    desktopImage: '/images/prod-women-saree.jpg',
    mobileImage: '/images/prod-women-saree.jpg',
    displayOrder: 3,
    isActive: true,
  },
];

export const DEMO_COUPONS: DemoCoupon[] = [
  {
    code: 'SHUBH20',
    title: 'Flat 20% Off',
    description: 'Save 20% up to ₹1,200 on clothing orders above ₹2,499.',
    type: 'percentage',
    value: 20,
    minOrderAmount: 2499,
    maxDiscountAmount: 1200,
    expiresAt: '2027-03-31',
    isActive: true,
  },
  {
    code: 'FESTIVE500',
    title: '₹500 Off Festive Edit',
    description: 'Flat ₹500 off on orders above ₹3,999 across ethnic wear.',
    type: 'fixed',
    value: 500,
    minOrderAmount: 3999,
    expiresAt: '2027-02-28',
    isActive: true,
  },
  {
    code: 'WELCOME10',
    title: '10% Off First Order',
    description: 'Welcome benefit: 10% off up to ₹600 on orders above ₹999.',
    type: 'percentage',
    value: 10,
    minOrderAmount: 999,
    maxDiscountAmount: 600,
    expiresAt: '2027-12-31',
    isActive: true,
  },
];

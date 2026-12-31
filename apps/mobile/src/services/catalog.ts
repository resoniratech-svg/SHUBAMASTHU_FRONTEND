import { ImageSourcePropType } from 'react-native';

export interface MobileProduct {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  mrp: number;
  rating: number;
  sizes: string[];
  badge?: string;
  description: string;
  image: ImageSourcePropType;
}

export const HERO_IMAGE = require('../../assets/images/hero-festive.jpg');

export const MOBILE_CATEGORIES = [
  { slug: 'men', label: 'Men', image: require('../../assets/images/prod-men-kurta.jpg') },
  { slug: 'women', label: 'Women', image: require('../../assets/images/prod-women-saree.jpg') },
  { slug: 'kids', label: 'Kids', image: require('../../assets/images/prod-kids-festive.jpg') },
  { slug: 'ethnic', label: 'Ethnic', image: require('../../assets/images/hero-festive.jpg') },
  { slug: 'western', label: 'Western', image: require('../../assets/images/prod-women-western.jpg') },
  { slug: 'occasion', label: 'Occasion', image: require('../../assets/images/prod-men-blazer.jpg') },
];

export const MOBILE_PRODUCTS: MobileProduct[] = [
  {
    id: 'prod-101',
    name: 'Kanchipuram Heritage Zari Silk Saree',
    brand: 'SHUBAMASTHU Looms',
    category: 'women',
    price: 5499,
    mrp: 8999,
    rating: 4.8,
    sizes: ['One Size'],
    badge: 'BESTSELLER',
    description: 'Handwoven deep garnet mulberry silk saree finished with an antique gold zari border.',
    image: require('../../assets/images/prod-women-saree.jpg'),
  },
  {
    id: 'prod-102',
    name: 'Terracotta Pure Linen Midi Dress',
    brand: 'SHUBAMASTHU Studio',
    category: 'women',
    price: 2699,
    mrp: 3999,
    rating: 4.6,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'NEW',
    description: 'Breathable pure linen midi dress in warm terracotta with relaxed belted silhouette.',
    image: require('../../assets/images/prod-women-western.jpg'),
  },
  {
    id: 'prod-103',
    name: 'Ivory Woven Linen Bandhgala Kurta Set',
    brand: 'SHUBAMASTHU Looms',
    category: 'men',
    price: 3299,
    mrp: 4999,
    rating: 4.7,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'BESTSELLER',
    description: 'Refined ivory linen-blend kurta paired with tailored churidar trousers.',
    image: require('../../assets/images/prod-men-kurta.jpg'),
  },
  {
    id: 'prod-104',
    name: 'Charcoal Slim-Fit Casual Blazer',
    brand: 'SHUBAMASTHU Tailored',
    category: 'men',
    price: 4599,
    mrp: 6999,
    rating: 4.5,
    sizes: ['38', '40', '42', '44'],
    badge: 'TRENDING',
    description: 'Unstructured single-breasted charcoal blazer in breathable cotton twill.',
    image: require('../../assets/images/prod-men-blazer.jpg'),
  },
  {
    id: 'prod-105',
    name: 'Handblock Ivory Cotton Relaxed Tunic',
    brand: 'SHUBAMASTHU Studio',
    category: 'western',
    price: 1599,
    mrp: 2499,
    rating: 4.8,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'HANDLOOM',
    description: 'Airy longline cotton tunic with subtle handblock accents and roll-tab sleeves.',
    image: require('../../assets/images/prod-women-western.jpg'),
  },
  {
    id: 'prod-109',
    name: 'Saffron Organic Cotton Kids Kurta Set',
    brand: 'SHUBAMASTHU Junior',
    category: 'kids',
    price: 1299,
    mrp: 1999,
    rating: 4.8,
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
    badge: 'ORGANIC',
    description: 'Soft organic cotton kurta set designed for joyful festive comfort.',
    image: require('../../assets/images/prod-kids-festive.jpg'),
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

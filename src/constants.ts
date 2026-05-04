/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from './types';

export const CATEGORIES = [
  { id: 'dresses', name: 'Dresses', image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800' },
  { id: 'tops', name: 'Tops', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800' },
  { id: 'accessories', name: 'Accessories', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800' },
  { id: 'bags', name: 'Bags', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Silk Slip Dress',
    price: 189,
    originalPrice: 240,
    category: 'dresses',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'A timeless silhouette crafted from 100% heavy-weight mulberry silk. Perfectly draped to flatter every curve.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Champagne', 'Black', 'Emerald'],
    details: [
      '100% Mulberry Silk',
      'Adjustable straps',
      'Bias cut for natural stretch',
      'Made in Italy'
    ],
    inStock: 5,
    isNew: true,
    isBestSeller: true,
    reviews: [
      { id: 'r1', userName: 'Eleanor R.', rating: 5, comment: 'Absolutely stunning. The quality is unmatched.', date: '2024-03-15' }
    ]
  },
  {
    id: '2',
    name: 'Cashmere Blend Knit',
    price: 145,
    category: 'tops',
    images: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'The ultimate staple for your transitional wardrobe. Soft, breathable, and incredibly versatile.',
    sizes: ['S', 'M', 'L'],
    colors: ['Oatmeal', 'Soft Grey'],
    details: [
      '70% Wool, 30% Cashmere',
      'Ribbed cuffs and hem',
      'Relaxed fit'
    ],
    inStock: 12,
    isBestSeller: true,
    reviews: []
  },
  {
    id: '3',
    name: 'Structured Leather Tote',
    price: 320,
    category: 'bags',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1548033511-424962b8173d?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Spacious enough for all your essentials, elegant enough for any occasion.',
    sizes: ['One Size'],
    colors: ['Tan', 'Black'],
    details: [
      'Genuine Italian Leather',
      'Gold-toned hardware',
      'Internal zip pocket'
    ],
    inStock: 3,
    reviews: []
  },
  {
    id: '4',
    name: 'Classic Linen Blazer',
    price: 210,
    category: 'tops',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Master the art of effortless layering with our tailored linen blazer.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Ivory', 'Sage'],
    details: [
      '100% European Linen',
      'Fully lined with organic cotton',
      'Double-breasted'
    ],
    inStock: 8,
    isNew: true,
    reviews: []
  },
  {
    id: '5',
    name: 'Gold Link Bracelet',
    price: 85,
    category: 'accessories',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1535633302704-b02f4f1227ec?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'A bold yet minimal statement piece for your daily rotation.',
    sizes: ['One Size'],
    colors: ['Gold'],
    details: [
      '18k Gold Plated Brass',
      'Polished finish',
      'Nickel-free'
    ],
    inStock: 25,
    reviews: []
  },
  {
    id: '6',
    name: 'Pleated Midi Skirt',
    price: 120,
    category: 'dresses',
    images: [
      'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Elegant movement meets sophisticated style.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Blush', 'Navy'],
    details: [
      'Satin finish',
      'Elasticated waistband',
      'Midi length'
    ],
    inStock: 15,
    reviews: []
  }
];

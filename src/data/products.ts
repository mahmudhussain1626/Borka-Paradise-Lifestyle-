import { Product, Category } from '../types';

export const categories: Category[] = [
  {
    id: 'cat-1',
    name: 'Premium Burkas',
    slug: 'burkas',
    description: 'Elegant and modest burkas for everyday wear',
    image: 'https://images.unsplash.com/photo-1583391733981-3df85f9c4c65?w=600&h=800&fit=crop',
    productCount: 24
  },
  {
    id: 'cat-2',
    name: 'Luxury Abayas',
    slug: 'abayas',
    description: 'Sophisticated abayas with modern designs',
    image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&h=800&fit=crop',
    productCount: 32
  },
  {
    id: 'cat-3',
    name: 'Premium Hijabs',
    slug: 'hijabs',
    description: 'Luxurious hijabs in premium fabrics',
    image: 'https://images.unsplash.com/photo-1601924357840-3c88a4d69a6c?w=600&h=800&fit=crop',
    productCount: 45
  },
  {
    id: 'cat-4',
    name: 'Elegant Khimars',
    slug: 'khimars',
    description: 'Beautiful khimars for complete coverage',
    image: 'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=600&h=800&fit=crop',
    productCount: 18
  },
  {
    id: 'cat-5',
    name: 'Prayer Wear',
    slug: 'prayer-wear',
    description: 'Dedicated prayer sets and accessories',
    image: 'https://images.unsplash.com/photo-1604537466608-109fa2f16c3b?w=600&h=800&fit=crop',
    productCount: 15
  }
];

export const products: Product[] = [
  {
    id: 'prod-1',
    name: 'Emerald Elegance Burka',
    slug: 'emerald-elegance-burka',
    category: 'burkas',
    price: 3500,
    originalPrice: 4500,
    discount: 22,
    images: [
      'https://images.unsplash.com/photo-1583391733981-3df85f9c4c65?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1601924357840-3c88a4d69a6c?w=800&h=1000&fit=crop'
    ],
    description: 'Premium quality burka with elegant emerald embroidery. Made from breathable georgette fabric for all-day comfort.',
    fabric: 'Premium Georgette with Chiffon lining',
    colors: [
      { name: 'Emerald Green', hex: '#0F4C3A' },
      { name: 'Midnight Black', hex: '#111111' },
      { name: 'Royal Navy', hex: '#1a3a52' }
    ],
    sizes: [
      { name: 'S', inStock: true },
      { name: 'M', inStock: true },
      { name: 'L', inStock: true },
      { name: 'XL', inStock: true }
    ],
    inStock: true,
    stockCount: 45,
    rating: 4.8,
    reviewCount: 127,
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
    tags: ['trending', 'premium', 'bestseller'],
    careInstructions: ['Hand wash only', 'Do not bleach', 'Iron on low heat', 'Dry in shade'],
    deliveryDays: 3,
    codAvailable: true
  },
  {
    id: 'prod-2',
    name: 'Midnight Grace Abaya',
    slug: 'midnight-grace-abaya',
    category: 'abayas',
    price: 4200,
    originalPrice: 5500,
    discount: 24,
    images: [
      'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1583391733981-3df85f9c4c65?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=800&h=1000&fit=crop'
    ],
    description: 'Luxurious black abaya with gold detailing. Perfect for special occasions and everyday elegance.',
    fabric: 'Premium Nida with Gold Embroidery',
    colors: [
      { name: 'Midnight Black', hex: '#111111' },
      { name: 'Deep Maroon', hex: '#5c1a1a' },
      { name: 'Royal Blue', hex: '#1e3a8a' }
    ],
    sizes: [
      { name: 'S', inStock: true },
      { name: 'M', inStock: true },
      { name: 'L', inStock: true },
      { name: 'XL', inStock: false }
    ],
    inStock: true,
    stockCount: 28,
    rating: 4.9,
    reviewCount: 89,
    isNew: false,
    isBestSeller: true,
    isFeatured: true,
    tags: ['luxury', 'bestseller', 'trending'],
    careInstructions: ['Dry clean recommended', 'Or hand wash gently', 'Iron on low heat', 'Store in garment bag'],
    deliveryDays: 2,
    codAvailable: true
  },
  {
    id: 'prod-3',
    name: 'Silk Touch Premium Hijab',
    slug: 'silk-touch-premium-hijab',
    category: 'hijabs',
    price: 850,
    originalPrice: 1200,
    discount: 29,
    images: [
      'https://images.unsplash.com/photo-1601924357840-3c88a4d69a6c?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1604537466608-109fa2f16c3b?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800&h=1000&fit=crop'
    ],
    description: 'Ultra-soft premium hijab with silk-like finish. Non-slip material stays in place all day.',
    fabric: 'Premium Silk Modal Blend',
    colors: [
      { name: 'Pearl White', hex: '#F8F5F0' },
      { name: 'Soft Beige', hex: '#E8DFD1' },
      { name: 'Rose Pink', hex: '#d4a5a5' },
      { name: 'Emerald', hex: '#0F4C3A' },
      { name: 'Black', hex: '#111111' }
    ],
    sizes: [
      { name: 'Standard', inStock: true },
      { name: 'Large', inStock: true }
    ],
    inStock: true,
    stockCount: 156,
    rating: 4.7,
    reviewCount: 234,
    isNew: true,
    isBestSeller: true,
    isFeatured: false,
    tags: ['hijab', 'premium', 'popular'],
    careInstructions: ['Hand wash with mild detergent', 'Do not wring', 'Hang dry', 'Iron on silk setting'],
    deliveryDays: 2,
    codAvailable: true
  },
  {
    id: 'prod-4',
    name: 'Royal Khimar Set',
    slug: 'royal-khimar-set',
    category: 'khimars',
    price: 2800,
    originalPrice: 3500,
    discount: 20,
    images: [
      'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1583391733981-3df85f9c4c65?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1604537466608-109fa2f16c3b?w=800&h=1000&fit=crop'
    ],
    description: 'Flowing khimar with two-layer design for complete coverage and comfort.',
    fabric: 'Soft Jersey with Premium Lining',
    colors: [
      { name: 'Charcoal Grey', hex: '#36454F' },
      { name: 'Navy Blue', hex: '#1e3a8a' },
      { name: 'Forest Green', hex: '#0F4C3A' }
    ],
    sizes: [
      { name: 'M', inStock: true },
      { name: 'L', inStock: true },
      { name: 'XL', inStock: true }
    ],
    inStock: true,
    stockCount: 34,
    rating: 4.6,
    reviewCount: 67,
    isNew: false,
    isBestSeller: false,
    isFeatured: true,
    tags: ['khimar', 'modest'],
    careInstructions: ['Machine wash cold', 'Gentle cycle', 'Tumble dry low', 'Do not bleach'],
    deliveryDays: 3,
    codAvailable: true
  },
  {
    id: 'prod-5',
    name: 'Serene Prayer Set',
    slug: 'serene-prayer-set',
    category: 'prayer-wear',
    price: 1850,
    originalPrice: 2400,
    discount: 23,
    images: [
      'https://images.unsplash.com/photo-1604537466608-109fa2f16c3b?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1601924357840-3c88a4d69a6c?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=800&h=1000&fit=crop'
    ],
    description: 'Complete prayer set with hijab and prayer mat. Lightweight and travel-friendly.',
    fabric: 'Soft Cotton Blend',
    colors: [
      { name: 'Ivory', hex: '#F8F5F0' },
      { name: 'Mint Green', hex: '#98d8c8' },
      { name: 'Lavender', hex: '#c8b6d4' }
    ],
    sizes: [
      { name: 'One Size', inStock: true }
    ],
    inStock: true,
    stockCount: 67,
    rating: 4.9,
    reviewCount: 156,
    isNew: true,
    isBestSeller: true,
    isFeatured: false,
    tags: ['prayer', 'essential', 'popular'],
    careInstructions: ['Machine washable', 'Gentle cycle', 'Air dry recommended', 'Iron if needed'],
    deliveryDays: 2,
    codAvailable: true
  },
  {
    id: 'prod-6',
    name: 'Regal Gold Embroidered Burka',
    slug: 'regal-gold-embroidered-burka',
    category: 'burkas',
    price: 5200,
    originalPrice: 6800,
    discount: 24,
    images: [
      'https://images.unsplash.com/photo-1583391733981-3df85f9c4c65?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=800&h=1000&fit=crop'
    ],
    description: 'Exquisite burka with hand-embroidered gold threadwork. A statement piece for special occasions.',
    fabric: 'Luxury Georgette with Gold Embroidery',
    colors: [
      { name: 'Black & Gold', hex: '#111111' },
      { name: 'Emerald & Gold', hex: '#0F4C3A' },
      { name: 'Maroon & Gold', hex: '#5c1a1a' }
    ],
    sizes: [
      { name: 'M', inStock: true },
      { name: 'L', inStock: true },
      { name: 'XL', inStock: true }
    ],
    inStock: true,
    stockCount: 12,
    rating: 5.0,
    reviewCount: 45,
    isNew: true,
    isBestSeller: false,
    isFeatured: true,
    tags: ['luxury', 'premium', 'special-occasion'],
    careInstructions: ['Dry clean only', 'Store in garment bag', 'Handle with care', 'Avoid direct sunlight'],
    deliveryDays: 4,
    codAvailable: true
  }
];

// Helper functions
export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(p => p.category === category);
};

export const getBestSellers = (): Product[] => {
  return products.filter(p => p.isBestSeller);
};

export const getNewArrivals = (): Product[] => {
  return products.filter(p => p.isNew);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.isFeatured);
};

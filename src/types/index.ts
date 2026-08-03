// Product Types
export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  images: string[];
  description: string;
  fabric: string;
  colors: ProductColor[];
  sizes: ProductSize[];
  inStock: boolean;
  stockCount?: number;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  tags?: string[];
  careInstructions?: string[];
  deliveryDays?: number;
  codAvailable: boolean;
}

export interface ProductColor {
  name: string;
  hex: string;
  image?: string;
}

export interface ProductSize {
  name: string;
  inStock: boolean;
}

// Cart Types
export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: ProductColor;
  selectedSize: ProductSize;
}

// Wishlist
export interface WishlistItem {
  productId: string;
  addedAt: Date;
}

// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  addresses: Address[];
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  area: string;
  postalCode?: string;
  isDefault: boolean;
  type: 'home' | 'office' | 'other';
}

// Order Types
export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  shippingAddress: Address;
  createdAt: Date;
  estimatedDelivery?: Date;
}

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export type PaymentMethod = 'cod' | 'bkash' | 'nagad' | 'rocket' | 'card';

// Category Types
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image: string;
  productCount: number;
}

// Review Types
export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  images?: string[];
  createdAt: Date;
  helpful: number;
}

// Filter Types
export interface FilterOptions {
  categories: string[];
  priceRange: [number, number];
  colors: string[];
  sizes: string[];
  inStock: boolean;
  sortBy: SortOption;
}

export type SortOption = 
  | 'newest'
  | 'price-low-high'
  | 'price-high-low'
  | 'popular'
  | 'rating';

export type CategorySlug =
  | 'accessories'
  | 'electronics'
  | 'fashion'
  | 'home-appliances'
  | 'laptops'
  | 'mobile-phones';

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  description: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductGalleryImage {
  url: string;
  label: string;
  cropClass?: string;
}

export interface ProductReview {
  id: string;
  productId: number;
  author: string;
  city: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: string;
  verified: boolean;
  helpfulCount: number;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryName: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  specs: ProductSpec[];
  featured?: boolean;
}

export interface CartItem {
  productId: number;
  quantity: number;
}

export type OrderStatus = 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export type PaymentMethod =
  | 'UPI'
  | 'Cash on Delivery'
  | 'Credit / Debit Card'
  | 'Express Digital Pay';

export interface OrderItemSnapshot {
  productId: number;
  slug: string;
  name: string;
  imageUrl: string;
  unitPrice: number;
  quantity: number;
}

export interface ShippingDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
}

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  upiId?: string;
  upiApp?: string;
  shipping: ShippingDetails;
  items: OrderItemSnapshot[];
  subtotal: number;
  shippingFee: number;
  tax: number;
  total: number;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  memberSince: string;
}

export type RouteView =
  | { page: 'product'; slug: string }
  | { page: 'home' }
  | { page: 'products'; category?: CategorySlug; query?: string; offersOnly?: boolean }
  | { page: 'cart' }
  | { page: 'checkout' }
  | { page: 'orders' }
  | { page: 'login' }
  | { page: 'register' }
  | { page: 'about' }
  | { page: 'contact' };

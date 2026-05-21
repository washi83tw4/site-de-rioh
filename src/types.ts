export interface Product {
  id: string;
  name: string;
  description: string;
  detailedDescription: string;
  price: number;
  originalPrice?: number;
  category: Category;
  images: string[];
  specs: Record<string, string>;
  rating: number;
  reviewsCount: number;
  featured: boolean;
  stock: number;
  colors?: string[];
  sizes?: string[];
}

export type Category = 
  | 'capinhas'
  | 'peliculas'
  | 'carregadores'
  | 'fones'
  | 'smartwatches'
  | 'gadgets'
  | 'premium';

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  isAdmin: boolean;
  avatarUrl?: string;
  createdAt?: string;
  address?: ShippingAddress;
}

export interface ShippingAddress {
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
  status: 'pending' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: 'credit_card' | 'pix' | 'boleto';
  address: ShippingAddress;
  date: string;
  invoiceNumber?: string;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  minSubtotal?: number;
}

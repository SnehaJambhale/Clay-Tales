/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  images: string[];
  materials: string[];
  size: string;
  processingTime: string;
  availability: boolean;
  stock: number;
  rating: number;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
}

export type OrderStatus =
  | 'Order Received'
  | 'Designing'
  | 'Sculpting'
  | 'Painting'
  | 'UV Resin Coating'
  | 'Quality Check'
  | 'Packing'
  | 'Shipped'
  | 'Delivered';

export interface TrackingUpdate {
  status: OrderStatus;
  date: string;
  description: string;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  title: string;
  price: number;
  image: string;
  giftWrap: boolean;
  wrapMessage?: string;
}

export interface Order {
  id: string; // e.g. "CT-1024"
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  totalPrice: number;
  status: OrderStatus;
  trackingUpdates: TrackingUpdate[];
  paymentStatus: 'Pending' | 'Paid';
  paymentMethod?: string;
  shippingAddress: string;
  orderDate: string;
  estimatedDelivery: string;
  isCustomOrder: boolean;
  customDetailsId?: string;
}

export interface CustomRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  description: string;
  quantity: number;
  preferredDate: string;
  inspirationImage?: string;
  status: 'Pending Review' | 'Approved' | 'In Production' | 'Completed';
  aiAnalysis?: string; // Creative sculpting and color suggestions from Gemini AI
  orderId?: string;
}

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
  isApproved: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface User {
  id: string;
  email: string;
  password?: string;
  name: string;
  role: 'admin' | 'customer';
}


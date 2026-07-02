export interface Product {
  id: string;
  name: string;
  category: "fashion" | "interior";
  subcategory: string;
  price: number;
  description: string;
  images: string[];
  inStock: boolean;
  designer: string;
  details: string[];
  sizes?: string[]; // clothing sizes
  dimensions?: string; // furniture sizes
  rating: number;
  reviewsCount: number;
}

export interface CollectionItem {
  id: string;
  title: string;
  season?: string;
  category: "fashion" | "interior";
  year: string;
  image: string;
  description: string;
  galleryImages: string[];
  beforeImage?: string; // interior before
  afterImage?: string; // interior after
  specs?: string[];
}

export interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: "Fashion Trends" | "Interior Design" | "Luxury Lifestyle";
  author: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
  comments: BlogComment[];
}

export interface BlogComment {
  id: string;
  author: string;
  content: string;
  date: string;
}

export interface Booking {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  serviceType: string;
  consultationType: "video" | "in-person";
  date: string;
  time: string;
  notes?: string;
  status: "pending" | "confirmed" | "completed";
  createdAt: string;
}

export interface ServicePackage {
  id: string;
  title: string;
  category: "fashion" | "interior" | "vip";
  price: string;
  deliveryTime: string;
  description: string;
  features: string[];
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  items: Array<{
    product: Product;
    quantity: number;
    selectedSize?: string;
  }>;
  totalAmount: number;
  shippingAddress: string;
  status: "processing" | "shipped" | "delivered";
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  createdAt: string;
}

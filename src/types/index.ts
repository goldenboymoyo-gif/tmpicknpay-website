export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description?: string;
  nutrition?: NutritionInfo;
  ingredients?: string[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount?: number;
  isFavorite: boolean;
  isNew?: boolean;
  isSpecial?: boolean;
  unit?: string;
  weight?: string;
}

export interface NutritionInfo {
  calories: number;
  fat: number;
  carbs: number;
  protein: number;
  fiber: number;
  sugar: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
  productCount: number;
  description?: string;
  subcategories?: Subcategory[];
}

export interface Subcategory {
  id: string;
  name: string;
  productCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Store {
  id: string;
  name: string;
  region: string;
  address: string;
  phone: string;
  hours: string;
  lat?: number;
  lng?: number;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  ctaText: string;
  ctaLink: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  items: CartItem[];
}

export interface Recipe {
  id: string;
  title: string;
  image: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
}

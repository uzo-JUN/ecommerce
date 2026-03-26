export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  badge?: string;
  colors?: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
}

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'newest';
export type CategoryFilter = 'All' | 'Wireless' | 'Noise Cancelling' | 'Gaming' | 'Kids';
export type PriceRangeOption = '' | 'under-50k' | '50k-100k' | '100k-500k' | 'over-500k';

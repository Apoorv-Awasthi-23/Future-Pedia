export interface Tool {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  category: Category;
  pricing: PricingType;
  features: string[];
  rating: number;
  expertRated: boolean;
  logo: string;
  website: string;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  toolCount: number;
}

export type PricingType = 'free' | 'freemium' | 'paid' | 'enterprise';

export interface FilterState {
  searchQuery: string;
  selectedCategories: string[];
  selectedPricing: PricingType[];
  expertRated: boolean;
  selectedFeatures: string[];
}
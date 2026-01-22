export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: string;
  image: string;
  isNew?: boolean;
  region: 'Global' | 'Africa' | 'Europe' | 'Asia';
}

export interface StyleStory {
  id: string;
  title: string;
  influencer: string;
  category: 'Ankara Fusion' | 'Corporate Chic' | 'Alternative Edge' | 'Streetwear';
  image: string;
  excerpt: string;
  linkedProducts: string[]; // IDs of products
  isVideo?: boolean;
  videoUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  text: string;
}

export interface FilterState {
  region: string[];
  style: string[];
  priceRange: [number, number];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}
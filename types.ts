export interface Product {
  id: string;
  name: string;
  designer: string;
  price: number;
  category: string;
  image: string;
  hoverImage: string;
  material: string; // e.g., 'Kente', 'Ankara', 'Adire'
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export type FilterState = {
  category: string | null;
  material: string | null;
  minPrice: number;
  maxPrice: number;
};

export interface Design {
  id: string;
  imageUrl: string;
  prompt: string;
  createdAt: number;
}

export interface DesignerProfile {
  id: string;
  name: string;
  location: string;
  trend: string;
  description: string;
  image: string;
}
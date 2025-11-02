export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  image: string;
  address: string;
  isOpen: boolean;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  price: number; // in KD
  description: string;
  category: string;
  image: string;
  isAvailable: boolean;
  preparationTime: number; // in minutes
}

export interface OrderItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  specialInstructions?: string;
}

export interface Order {
  id: string;
  restaurant: Restaurant;
  items: OrderItem[];
  total: number; // in KD
  status:
    | "pending"
    | "confirmed"
    | "preparing"
    | "ready"
    | "delivered"
    | "cancelled";
  date: string;
  deliveryAddress: string;
  estimatedDeliveryTime: string;
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  specialInstructions?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  avatar?: string;
}

export interface SearchFilters {
  cuisine?: string;
  rating?: number;
  deliveryTime?: string;
  priceRange?: {
    min: number;
    max: number;
  };
}

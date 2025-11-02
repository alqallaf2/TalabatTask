import { Order, OrderItem } from '../types';
import { restaurants } from './restaurants';
import { menuItems } from './menuItems';

// Helper function to create order items
const createOrderItems = (itemIds: string[], quantities: number[]): OrderItem[] => {
  return itemIds.map((itemId, index) => {
    const menuItem = menuItems.find(item => item.id === itemId);
    if (!menuItem) throw new Error(`Menu item with id ${itemId} not found`);
    
    return {
      id: `${itemId}-${Date.now()}-${index}`,
      menuItem,
      quantity: quantities[index],
    };
  });
};

export const pastOrders: Order[] = [
  {
    id: 'ORD-001',
    restaurant: restaurants[0], // Pizza Palace
    items: createOrderItems(['1', '3'], [2, 1]), // 2x Margherita Pizza, 1x Caesar Salad
    total: 23.000,
    status: 'delivered',
    date: '2024-01-15T18:30:00Z',
    deliveryAddress: '123 Main Street, Kuwait City',
    estimatedDeliveryTime: '7:00 PM',
  },
  {
    id: 'ORD-002',
    restaurant: restaurants[2], // Sushi Master
    items: createOrderItems(['7', '8'], [1, 2]), // 1x Salmon Sashimi, 2x California Roll
    total: 28.000,
    status: 'preparing',
    date: '2024-01-16T19:15:00Z',
    deliveryAddress: '456 Salmiya Road, Salmiya',
    estimatedDeliveryTime: '8:00 PM',
  },
  {
    id: 'ORD-003',
    restaurant: restaurants[1], // Burger King
    items: createOrderItems(['4', '6'], [1, 2]), // 1x Whopper, 2x French Fries
    total: 13.500,
    status: 'confirmed',
    date: '2024-01-16T20:00:00Z',
    deliveryAddress: '789 Hawalli Avenue, Hawalli',
    estimatedDeliveryTime: '8:30 PM',
  },
  {
    id: 'ORD-004',
    restaurant: restaurants[4], // Thai Garden
    items: createOrderItems(['12', '13'], [1, 1]), // 1x Pad Thai, 1x Green Curry
    total: 20.500,
    status: 'ready',
    date: '2024-01-17T12:30:00Z',
    deliveryAddress: '321 Kuwait Towers Road, Kuwait City',
    estimatedDeliveryTime: '1:00 PM',
  },
  {
    id: 'ORD-005',
    restaurant: restaurants[5], // McDonald's
    items: createOrderItems(['14', '15'], [2, 1]), // 2x Big Mac, 1x Chicken McNuggets
    total: 15.500,
    status: 'cancelled',
    date: '2024-01-17T14:45:00Z',
    deliveryAddress: '654 Fahaheel Street, Fahaheel',
    estimatedDeliveryTime: '3:15 PM',
  },
  {
    id: 'ORD-006',
    restaurant: restaurants[3], // Al-Mandi House
    items: createOrderItems(['10'], [1]), // 1x Chicken Mandi
    total: 15.000,
    status: 'delivered',
    date: '2024-01-18T13:20:00Z',
    deliveryAddress: '987 Salmiya Mall, Salmiya',
    estimatedDeliveryTime: '2:00 PM',
  },
];


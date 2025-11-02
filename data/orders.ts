export interface Order {
  id: string;
  restaurant: string;
  total: number; // in KD
  status: "pending" | "preparing" | "on the way" | "delivered" | "cancelled";
  date: string;
}

export const pastOrders: Order[] = [
  {
    id: "ORD001",
    restaurant: "Burger Palace",
    total: 8.500,
    status: "delivered",
    date: "2024-01-15",
  },
  {
    id: "ORD002",
    restaurant: "Pizza Express",
    total: 12.750,
    status: "delivered",
    date: "2024-01-20",
  },
  {
    id: "ORD003",
    restaurant: "Sushi Master",
    total: 15.250,
    status: "on the way",
    date: "2024-01-25",
  },
  {
    id: "ORD004",
    restaurant: "Thai Garden",
    total: 10.000,
    status: "preparing",
    date: "2024-01-26",
  },
];


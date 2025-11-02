export interface MenuItem {
  id: string;
  name: string;
  price: number; // in KD
  description: string;
}

export const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "Classic Burger",
    price: 3.500,
    description: "Juicy beef patty with lettuce, tomato, onion, and special sauce",
  },
  {
    id: "2",
    name: "Margherita Pizza",
    price: 4.750,
    description: "Fresh mozzarella, tomato sauce, and basil on thin crust",
  },
  {
    id: "3",
    name: "Salmon Sashimi",
    price: 6.250,
    description: "Fresh salmon slices served with soy sauce and wasabi",
  },
  {
    id: "4",
    name: "Pad Thai",
    price: 5.000,
    description: "Stir-fried rice noodles with shrimp, tofu, and peanuts",
  },
  {
    id: "5",
    name: "Machboos",
    price: 4.500,
    description: "Traditional Kuwaiti spiced rice with chicken and aromatic spices",
  },
  {
    id: "6",
    name: "Caesar Salad",
    price: 3.000,
    description: "Crisp romaine lettuce with Caesar dressing, croutons, and parmesan",
  },
];


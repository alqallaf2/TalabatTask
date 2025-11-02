export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: number; // in minutes
}

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Burger Palace",
    cuisine: "American",
    rating: 4.5,
    deliveryTime: 30,
  },
  {
    id: "2",
    name: "Pizza Express",
    cuisine: "Italian",
    rating: 4.7,
    deliveryTime: 25,
  },
  {
    id: "3",
    name: "Sushi Master",
    cuisine: "Japanese",
    rating: 4.8,
    deliveryTime: 35,
  },
  {
    id: "4",
    name: "Thai Garden",
    cuisine: "Thai",
    rating: 4.6,
    deliveryTime: 40,
  },
  {
    id: "5",
    name: "Kuwaiti Kitchen",
    cuisine: "Middle Eastern",
    rating: 4.9,
    deliveryTime: 30,
  },
];


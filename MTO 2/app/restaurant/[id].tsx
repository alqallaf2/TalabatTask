import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { restaurants } from "../../data/restaurants";
import { menuItems } from "../../data/menuItems";

export default function RestaurantDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // Find restaurant inf
  const restaurant = restaurants.find((r) => r.id === id);

  // Get this restaurant’s menu items
  const restaurantMenuItems = menuItems.filter(
    (item) => item.restaurantId === id
  );

  // Handle menu item tap
  const handleItemPress = (itemId: string) => {
    router.push(`/items/${itemId}`);
  };

  if (!restaurant) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Restaurant not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{restaurant.name}</Text>
      <Text style={styles.subtitle}>{restaurant.cuisine}</Text>
      <Text style={styles.detail}>⭐ {restaurant.rating}</Text>
      <Text style={styles.detail}>{restaurant.deliveryTime}</Text>

      <Text style={styles.menuTitle}>Menu</Text>

      {restaurantMenuItems.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.menuCard}
          onPress={() => handleItemPress(item.id)}
        >
          <Text style={styles.menuName}>{item.name}</Text>
          <Text style={styles.menuPrice}>${item.price}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  errorText: { fontSize: 18, color: "red" },
  title: { fontSize: 28, fontWeight: "bold", color: "#FF6B35" },
  subtitle: { fontSize: 18, color: "#777", marginBottom: 4 },
  detail: { fontSize: 16, color: "#555", marginBottom: 4 },
  menuTitle: {
    fontSize: 22,
    fontWeight: "600",
    marginTop: 20,
    marginBottom: 12,
  },
  menuCard: {
    backgroundColor: "#F8F9FA",
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#eee",
  },
  menuName: { fontSize: 18, fontWeight: "600", color: "#333" },
  menuPrice: { fontSize: 16, color: "#666" },
});

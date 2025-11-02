import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { menuItems } from "../../../data/menuItems";
import { restaurants } from "../../../data/restaurants";
import Button from "../../../components/Button";

export default function MenuItemDetailScreen() {
  const { id, restaurantId } = useLocalSearchParams<{
    id: string;
    restaurantId: string;
  }>();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);

  // Find item and restaurant by IDs
  const item = menuItems.find((i) => i.id === id);
  const restaurant = restaurants.find((r) => r.id === restaurantId);

  const handleDecreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleIncreaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  const handleAddToCart = () => {
    router.push(`/cart/${id}/${quantity}/${restaurantId}`);
  };

  if (!item || !restaurant) {
    return (
      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.errorText}>Item or restaurant not found</Text>
        </View>
      </View>
    );
  }

  const totalPrice = (item.price * quantity).toFixed(3);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.restaurantName}>{restaurant.name}</Text>
        </View>

        <View style={styles.itemSection}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemPrice}>{item.price.toFixed(3)} KD</Text>
        </View>

        <Text style={styles.itemDescription}>{item.description}</Text>

        <View style={styles.quantitySection}>
          <Text style={styles.quantityLabel}>Quantity</Text>
          <View style={styles.quantityControls}>
            <TouchableOpacity
              style={[styles.quantityButton, quantity === 1 && styles.disabledButton]}
              onPress={handleDecreaseQuantity}
              disabled={quantity === 1}
            >
              <Text style={[styles.quantityButtonText, quantity === 1 && styles.disabledButtonText]}>
                −
              </Text>
            </TouchableOpacity>
            <Text style={styles.quantityValue}>{quantity}</Text>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={handleIncreaseQuantity}
            >
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.totalSection}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalPrice}>{totalPrice} KD</Text>
        </View>

        <Button
          title="Add to Cart 🛒"
          onPress={handleAddToCart}
          variant="primary"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  content: {
    padding: 24,
    paddingBottom: 40,
  },
  errorText: {
    fontSize: 18,
    color: "#DC3545",
    fontWeight: "600",
    textAlign: "center",
  },
  header: {
    marginBottom: 24,
  },
  restaurantName: {
    fontSize: 16,
    color: "#666666",
    fontWeight: "500",
  },
  itemSection: {
    marginBottom: 16,
  },
  itemName: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 8,
  },
  itemPrice: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FF6B35",
  },
  itemDescription: {
    fontSize: 16,
    color: "#666666",
    lineHeight: 24,
    marginBottom: 32,
  },
  quantitySection: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quantityLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 16,
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  quantityButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FF6B35",
    justifyContent: "center",
    alignItems: "center",
  },
  disabledButton: {
    backgroundColor: "#CCCCCC",
  },
  quantityButtonText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  disabledButtonText: {
    color: "#666666",
  },
  quantityValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333333",
    marginHorizontal: 24,
    minWidth: 40,
    textAlign: "center",
  },
  totalSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333333",
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FF6B35",
  },
});


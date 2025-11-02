import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import {
  Link,
  useLocalSearchParams,
  useNavigation,
  useRouter,
} from "expo-router";
import CartHeaderButton from "../../components/CartHeaderButton";
import { menuItems } from "../../data/menuItems";
import { useCart } from "../../contexts/CartContext";
import { MenuItem } from "../../types";

export default function ItemDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const navigation = useNavigation();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const router = useRouter();
  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <CartHeaderButton />,
    });
  }, [navigation]);

  // Find the menu item by id
  const menuItem = menuItems.find((item: any) => item.id === id);

  const handleIncreaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleDecreaseQuantity = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleAddToCart = () => {
    if (menuItem) {
      addToCart(menuItem, quantity);
    }
  };

  if (!menuItem) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Menu item not found</Text>
        </View>
      </View>
    );
  }

  const totalPrice = menuItem.price * quantity;

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.title}>Menu Item Details</Text>

          <View style={styles.itemInfo}>
            <Text style={styles.itemName}>{menuItem.name}</Text>
            <Text style={styles.itemPrice}>{menuItem.price.toFixed(3)} KD</Text>
            <Text style={styles.itemDescription}>{menuItem.description}</Text>
            <Text style={styles.itemCategory}>
              Category: {menuItem.category}
            </Text>
            <Text style={styles.itemPrepTime}>
              Prep Time: {menuItem.preparationTime} minutes
            </Text>
            <View style={styles.availabilityContainer}>
              <View
                style={[
                  styles.availabilityDot,
                  {
                    backgroundColor: menuItem.isAvailable
                      ? "#06D6A0"
                      : "#E63946",
                  },
                ]}
              />
              <Text style={styles.availabilityText}>
                {menuItem.isAvailable ? "Available" : "Not Available"}
              </Text>
            </View>
          </View>

          <View style={styles.customizationSection}>
            <Text style={styles.sectionTitle}>Customize Your Order</Text>
            <View style={styles.placeholder}>
              <Text style={styles.placeholderText}>
                Customization options will be displayed here
              </Text>
              <Text style={styles.placeholderSubtext}>
                Size, toppings, special instructions, etc.
              </Text>
            </View>
          </View>

          <View style={styles.quantitySection}>
            <Text style={styles.sectionTitle}>Quantity</Text>
            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={handleDecreaseQuantity}
              >
                <Text style={styles.quantityButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantity}</Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={handleIncreaseQuantity}
              >
                <Text style={styles.quantityButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={styles.addToCartButton}
            // menuItem.isAvailable && styles.addToCartButtonDisabled,

            onPress={handleAddToCart}
            disabled={menuItem.isAvailable}
          >
            <Link
              href="/(tabs)/cart"
              onPress={() => router.push("/(tabs)/cart")}
            >
              <Text style={styles.addToCartText}>Add to Cart</Text>
            </Link>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FF6B35",
    marginBottom: 10,
  },
  itemId: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
    fontStyle: "italic",
  },
  description: {
    fontSize: 16,
    color: "#666",
    lineHeight: 24,
    marginBottom: 30,
  },
  itemInfo: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  itemName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  itemPrice: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FF6B35",
    marginBottom: 15,
  },
  itemDescription: {
    fontSize: 16,
    color: "#666",
    lineHeight: 24,
    marginBottom: 15,
  },
  itemCategory: {
    fontSize: 14,
    color: "#999",
    marginBottom: 5,
  },
  itemPrepTime: {
    fontSize: 14,
    color: "#999",
  },
  customizationSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  placeholder: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 15,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#06D6A0",
    borderStyle: "dashed",
  },
  placeholderText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#06D6A0",
    textAlign: "center",
    marginBottom: 10,
  },
  placeholderSubtext: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
  },
  quantitySection: {
    marginBottom: 30,
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  quantityButton: {
    backgroundColor: "#FF6B35",
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityButtonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  quantityText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginHorizontal: 20,
  },
  addToCartButton: {
    backgroundColor: "#E63946",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: "center",
  },
  addToCartButtonDisabled: {
    backgroundColor: "#ccc",
    opacity: 0.6,
  },
  addToCartText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    fontSize: 18,
    color: "#E63946",
  },
  availabilityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  availabilityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 5,
  },
  availabilityText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
});

import { StyleSheet, Text, View, ScrollView } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { menuItems } from "../../../../data/menuItems";
import { restaurants } from "../../../../data/restaurants";
import Button from "../../../../components/Button";

export default function CartScreen() {
  const { itemId, quantity, restaurantId } = useLocalSearchParams<{
    itemId: string;
    quantity: string;
    restaurantId: string;
  }>();
  const router = useRouter();

  // Find item and restaurant by IDs
  const item = menuItems.find((i) => i.id === itemId);
  const restaurant = restaurants.find((r) => r.id === restaurantId);

  // Convert quantity to number
  const quantityNum = parseInt(quantity, 10);

  // Calculate prices
  const subtotal = item ? item.price * quantityNum : 0;
  const deliveryFee = 0.5;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = () => {
    // Generate random order number
    const orderId = Math.floor(Math.random() * 10000).toString();
    router.push(`/tracking/${orderId}/${restaurantId}`);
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

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Shopping Cart</Text>
          <Text style={styles.subtitle}>Review your order</Text>
        </View>

        <View style={styles.orderCard}>
          <View style={styles.restaurantInfo}>
            <Text style={styles.restaurantName}>{restaurant.name}</Text>
            <Text style={styles.cuisine}>{restaurant.cuisine}</Text>
          </View>

          <View style={styles.itemInfo}>
            <View style={styles.itemRow}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>
                {item.price.toFixed(3)} KD × {quantityNum}
              </Text>
            </View>
            <Text style={styles.itemDescription}>{item.description}</Text>
          </View>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>{subtotal.toFixed(3)} KD</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <Text style={styles.summaryValue}>{deliveryFee.toFixed(3)} KD</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{total.toFixed(3)} KD</Text>
          </View>
        </View>

        <Button
          title="Place Order ✅"
          onPress={handlePlaceOrder}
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
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FF6B35",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#666666",
    fontWeight: "500",
  },
  orderCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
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
  restaurantInfo: {
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  restaurantName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 4,
  },
  cuisine: {
    fontSize: 14,
    color: "#666666",
    fontWeight: "500",
  },
  itemInfo: {
    marginTop: 12,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  itemName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333333",
    flex: 1,
    marginRight: 12,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FF6B35",
  },
  itemDescription: {
    fontSize: 14,
    color: "#666666",
    lineHeight: 20,
  },
  summaryCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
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
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 16,
    color: "#666666",
    fontWeight: "500",
  },
  summaryValue: {
    fontSize: 16,
    color: "#333333",
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: "#E0E0E0",
    marginVertical: 12,
  },
  totalLabel: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333333",
  },
  totalValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FF6B35",
  },
});


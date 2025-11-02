import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useCart } from "../contexts/CartContext";
import { CartItem as CartItemComponent } from "../components";

export default function CartScreen() {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();

  const subtotal = getCartTotal();
  const deliveryFee = 2.0;
  const total = subtotal + deliveryFee;

  const handleIncreaseQuantity = (itemId: string, currentQuantity: number) => {
    updateQuantity(itemId, currentQuantity + 1);
  };

  const handleDecreaseQuantity = (itemId: string, currentQuantity: number) => {
    updateQuantity(itemId, currentQuantity - 1);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.title}>Shopping Cart</Text>
          <Text style={styles.description}>
            Review your order before checkout.
          </Text>

          {cartItems.length === 0 ? (
            <View style={styles.placeholder}>
              <Text style={styles.placeholderText}>Your cart is empty</Text>
              <Text style={styles.placeholderSubtext}>
                Add items from restaurants to get started
              </Text>
            </View>
          ) : (
            <>
              <View style={styles.itemsContainer}>
                {cartItems.map((item) => (
                  <CartItemComponent
                    key={item.id}
                    item={item}
                    onIncreaseQuantity={() =>
                      handleIncreaseQuantity(item.id, item.quantity)
                    }
                    onDecreaseQuantity={() =>
                      handleDecreaseQuantity(item.id, item.quantity)
                    }
                    onRemove={() => removeFromCart(item.id)}
                  />
                ))}
              </View>

              <View style={styles.summaryContainer}>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Subtotal:</Text>
                  <Text style={styles.summaryValue}>
                    {subtotal.toFixed(3)} KD
                  </Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Delivery Fee:</Text>
                  <Text style={styles.summaryValue}>
                    {deliveryFee.toFixed(3)} KD
                  </Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryTotal}>Total:</Text>
                  <Text style={styles.summaryTotalValue}>
                    {total.toFixed(3)} KD
                  </Text>
                </View>
                <TouchableOpacity style={styles.checkoutButton}>
                  <Text style={styles.checkoutButtonText}>
                    Proceed to Checkout
                  </Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgba(248, 249, 250, 0.85)",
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
  description: {
    fontSize: 16,
    color: "#666",
    lineHeight: 24,
    marginBottom: 30,
  },
  itemsContainer: {
    marginBottom: 20,
  },
  placeholder: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 15,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#E63946",
    borderStyle: "dashed",
    marginBottom: 30,
  },
  placeholderText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#E63946",
    textAlign: "center",
    marginBottom: 10,
  },
  placeholderSubtext: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
  },
  summaryContainer: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 16,
    color: "#666",
  },
  summaryValue: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  summaryTotal: {
    fontSize: 18,
    color: "#FF6B35",
    fontWeight: "bold",
  },
  summaryTotalValue: {
    fontSize: 18,
    color: "#FF6B35",
    fontWeight: "bold",
  },
  checkoutButton: {
    backgroundColor: "#FF6B35",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 20,
  },
  checkoutButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

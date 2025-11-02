import { Stack } from "expo-router";
import { TouchableOpacity, Text, Alert, StyleSheet } from "react-native";

export default function RootLayout() {
  const handleClearCart = () => {
    Alert.alert("Cart cleared!", "");
  };

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="restaurant/[id]"
        options={{
          title: "Restaurant Details",
        }}
      />
      <Stack.Screen
        name="item/[id]/[restaurantId]"
        options={{
          title: "Menu Item",
        }}
      />
      <Stack.Screen
        name="cart/[itemId]/[quantity]/[restaurantId]"
        options={{
          title: "Your Cart 🛒",
          headerStyle: {
            backgroundColor: "#E63946",
          },
          headerTintColor: "#FFFFFF",
          headerRight: () => (
            <TouchableOpacity
              onPress={handleClearCart}
              style={styles.clearButton}
              activeOpacity={0.7}
            >
              <Text style={styles.clearButtonText}>Clear</Text>
            </TouchableOpacity>
          ),
        }}
      />
      <Stack.Screen
        name="tracking/[orderId]/[restaurantId]"
        options={{
          title: "Order Tracking",
        }}
      />
      <Stack.Screen
        name="settings"
        options={{
          title: "Settings",
        }}
      />
    </Stack>
  );
}

const styles = StyleSheet.create({
  clearButton: {
    marginRight: 16,
  },
  clearButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});


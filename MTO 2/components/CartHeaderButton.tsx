import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";

export default function CartHeaderButton() {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.cartButton}
      onPress={() => router.push("/cart")}
    >
      <Text style={styles.cartIcon}>🛒</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cartButton: {
    marginRight: 20,
    marginBottom: 5,
    padding: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  cartIcon: {
    fontSize: 26,
    color: "#fff",
    opacity: 1,
    fontWeight: "bold",
  },
});

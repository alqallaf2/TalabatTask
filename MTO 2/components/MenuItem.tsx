import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { MenuItem as MenuItemType } from "../types";

interface MenuItemProps {
  item: MenuItemType;
  onPress?: () => void;
  onAddToCart?: () => void;
}

export default function MenuItem({
  item,
  onPress,
  onAddToCart,
}: MenuItemProps) {
  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart();
    }
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>{item.price.toFixed(3)} KD</Text>
        </View>
        <Text style={styles.description}>{item.description}</Text>
        <View style={styles.footer}>
          <Text style={styles.category}>{item.category}</Text>
          <Text style={styles.prepTime}>{item.preparationTime} min</Text>
        </View>
        <View style={styles.availabilityContainer}>
          <View
            style={[
              styles.availabilityDot,
              { backgroundColor: item.isAvailable ? "#06D6A0" : "#E63946" },
            ]}
          />
          <Text style={styles.availabilityText}>
            {item.isAvailable ? "Available" : "Not Available"}
          </Text>
        </View>
        {item.isAvailable && (
          <View
            style={styles.addButtonContainer}
            onStartShouldSetResponder={() => true}
            onStartShouldSetResponderCapture={() => true}
          >
            <TouchableOpacity
              style={styles.addButton}
              onPress={handleAddToCart}
              activeOpacity={0.7}
            >
              <Text style={styles.addButtonText}>Add to Cart</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(255, 255, 255, 0.6)",
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  content: {
    padding: 15,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    flex: 1,
    marginRight: 10,
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FF6B35",
  },
  description: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
    marginBottom: 10,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  category: {
    fontSize: 12,
    color: "#999",
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  prepTime: {
    fontSize: 12,
    color: "#666",
  },
  availabilityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  availabilityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 5,
  },
  availabilityText: {
    fontSize: 12,
    color: "#666",
    fontWeight: "500",
  },
  addButtonContainer: {
    alignSelf: "flex-start",
  },
  addButton: {
    backgroundColor: "#E63946",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
});

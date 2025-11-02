import { StyleSheet, Text, View, TouchableOpacity, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useNavigation } from "@react-navigation/native";
import { useLayoutEffect } from "react";
import { restaurants } from "../../../data/restaurants";
import Button from "../../../components/Button";

export default function OrderTrackingScreen() {
  const { orderId, restaurantId } = useLocalSearchParams<{
    orderId: string;
    restaurantId: string;
  }>();
  const router = useRouter();
  const navigation = useNavigation();

  const handleCallSupport = () => {
    Alert.alert("Calling support...", "");
  };

  // Set dynamic header options
  useLayoutEffect(() => {
    navigation.setOptions({
      title: `Order #${orderId}`,
      headerRight: () => (
        <TouchableOpacity
          onPress={handleCallSupport}
          style={styles.callButton}
          activeOpacity={0.7}
        >
          <Text style={styles.callButtonText}>📞 Call</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, orderId]);

  // Find restaurant by ID
  const restaurant = restaurants.find((r) => r.id === restaurantId);

  const handleViewAllOrders = () => {
    router.push("/orders");
  };

  if (!restaurant) {
    return (
      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.errorText}>Restaurant not found</Text>
        </View>
      </View>
    );
  }

  // Estimated delivery time (using restaurant's delivery time)
  const estimatedTime = restaurant.deliveryTime;

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Order Tracking</Text>
          <Text style={styles.orderNumber}>Order #{orderId}</Text>
        </View>

        <View style={styles.statusCard}>
          <Text style={styles.statusEmoji}>🍳</Text>
          <Text style={styles.statusMessage}>Preparing your food 🍳</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.restaurantLabel}>Restaurant</Text>
          <Text style={styles.restaurantName}>{restaurant.name}</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.timeLabel}>Estimated Delivery Time</Text>
          <Text style={styles.timeValue}>{estimatedTime} minutes</Text>
        </View>

        <Button
          title="View All Orders"
          onPress={handleViewAllOrders}
          variant="secondary"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  content: {
    flex: 1,
    padding: 24,
    paddingTop: 60,
  },
  errorText: {
    fontSize: 18,
    color: "#DC3545",
    fontWeight: "600",
    textAlign: "center",
  },
  header: {
    marginBottom: 32,
    alignItems: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FF6B35",
    marginBottom: 12,
    textAlign: "center",
  },
  orderNumber: {
    fontSize: 18,
    color: "#666666",
    fontWeight: "600",
  },
  statusCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 32,
    marginBottom: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  statusMessage: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333333",
    textAlign: "center",
  },
  infoCard: {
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
  restaurantLabel: {
    fontSize: 14,
    color: "#666666",
    fontWeight: "500",
    marginBottom: 8,
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333333",
  },
  timeLabel: {
    fontSize: 14,
    color: "#666666",
    fontWeight: "500",
    marginBottom: 8,
  },
  timeValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#28A745",
  },
  callButton: {
    marginRight: 16,
  },
  callButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});


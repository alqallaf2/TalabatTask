import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { CartHeaderButton } from "../../components";
import { pastOrders } from "../../data/orders";
import { OrderItem } from "../../types";

export default function OrderTrackingScreen() {
  const { orderId } = useLocalSearchParams<{ orderId: string }>();
  const navigation = useNavigation();

  // Find order from past orders
  const order = pastOrders.find((o) => o.id === orderId);

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <CartHeaderButton />,
    });
  }, [navigation]);

  if (!order) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Order not found</Text>
        </View>
      </View>
    );
  }

  const getStatusSteps = () => {
    const statuses = ['pending', 'confirmed', 'preparing', 'ready', 'delivered'];
    const currentStatusIndex = statuses.indexOf(order.status);
    
    return statuses.map((status, index) => {
      const isCompleted = index <= currentStatusIndex;
      const isCancelled = order.status === 'cancelled';
      
      let statusLabel = status.charAt(0).toUpperCase() + status.slice(1);
      if (status === 'ready') statusLabel = 'Ready for Pickup';
      if (status === 'delivered') statusLabel = 'Delivered';
      
      return {
        status: statusLabel,
        isCompleted: isCompleted && !isCancelled,
        isCurrent: index === currentStatusIndex && !isCancelled,
      };
    });
  };

  const statusSteps = getStatusSteps();
  const itemsText = order.items.map((item: OrderItem) => `${item.quantity}x ${item.menuItem.name}`).join(', ');

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.title}>Order Tracking</Text>
          <Text style={styles.orderId}>Order ID: {order.id}</Text>
          <Text style={styles.description}>
            Track your order in real-time from preparation to delivery.
          </Text>

          <View style={styles.statusContainer}>
            <Text style={styles.statusTitle}>Order Status</Text>
            {statusSteps.map((step, index) => (
              <View key={index} style={styles.statusItem}>
                <View
                  style={[
                    styles.statusDot,
                    {
                      backgroundColor: step.isCompleted
                        ? step.isCurrent
                          ? "#FF6B35"
                          : "#06D6A0"
                        : "#ddd",
                    },
                  ]}
                />
                <Text
                  style={[
                    styles.statusText,
                    !step.isCompleted && { color: "#999" },
                  ]}
                >
                  {step.status}
                </Text>
              </View>
            ))}
            {order.status === 'cancelled' && (
              <View style={styles.statusItem}>
                <View
                  style={[styles.statusDot, { backgroundColor: "#E63946" }]}
                />
                <Text style={[styles.statusText, { color: "#E63946" }]}>
                  Cancelled
                </Text>
              </View>
            )}
          </View>

          <View style={styles.orderInfo}>
            <Text style={styles.infoTitle}>Order Details</Text>
            <Text style={styles.infoText}>
              Restaurant: {order.restaurant.name}
            </Text>
            <Text style={styles.infoText}>Items: {itemsText}</Text>
            <Text style={styles.infoText}>
              Total: {order.total.toFixed(3)} KD
            </Text>
            <Text style={styles.infoText}>
              Delivery Address: {order.deliveryAddress}
            </Text>
            <Text style={styles.infoText}>
              Estimated Delivery: {order.estimatedDeliveryTime}
            </Text>
          </View>

          <View style={styles.driverInfo}>
            <Text style={styles.infoTitle}>Delivery Driver</Text>
            <Text style={styles.infoText}>Name: Ahmed Al-Rashid</Text>
            <Text style={styles.infoText}>Phone: +965 1234 5678</Text>
            <Text style={styles.infoText}>Vehicle: Motorcycle - Red Honda</Text>
          </View>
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
  orderId: {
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
  statusContainer: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
  },
  statusItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 15,
  },
  statusText: {
    fontSize: 16,
    color: "#333",
    flex: 1,
  },
  statusTime: {
    fontSize: 14,
    color: "#666",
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
  orderInfo: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  infoText: {
    fontSize: 16,
    color: "#666",
    marginBottom: 8,
  },
  driverInfo: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },
});

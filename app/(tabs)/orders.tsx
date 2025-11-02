import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from "react-native";
import { Link } from "expo-router";
import { pastOrders } from "../../data/orders";

export default function OrdersScreen() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "#28A745";
      case "cancelled":
        return "#DC3545";
      case "on the way":
        return "#FF6B35";
      case "preparing":
        return "#FF8C42";
      default:
        return "#666666";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Order History</Text>
        <Text style={styles.subtitle}>Your past orders</Text>
      </View>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {pastOrders.map((order) => {
          const isCancelled = order.status === "cancelled";
          const statusColor = getStatusColor(order.status);

          return (
            <Link
              key={order.id}
              href={`/tracking/${order.id}/1`}
              asChild
            >
              <TouchableOpacity
                style={[
                  styles.orderCard,
                  isCancelled && styles.cancelledCard,
                ]}
                activeOpacity={0.7}
              >
                <View style={styles.orderHeader}>
                  <Text style={[styles.orderId, isCancelled && styles.cancelledText]}>
                    {order.id}
                  </Text>
                  <Text
                    style={[styles.statusBadge, { color: statusColor }]}
                  >
                    {order.status.toUpperCase()}
                  </Text>
                </View>
                <Text style={[styles.restaurantName, isCancelled && styles.cancelledText]}>
                  {order.restaurant}
                </Text>
                <View style={styles.orderFooter}>
                  <Text style={[styles.totalPrice, isCancelled && styles.cancelledText]}>
                    {order.total.toFixed(3)} KD
                  </Text>
                  <Text style={[styles.date, isCancelled && styles.cancelledText]}>
                    {formatDate(order.date)}
                  </Text>
                </View>
              </TouchableOpacity>
            </Link>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  header: {
    backgroundColor: "#FFFFFF",
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  orderCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cancelledCard: {
    backgroundColor: "#F8F8F8",
    opacity: 0.7,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  orderId: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333333",
  },
  cancelledText: {
    color: "#999999",
    textDecorationLine: "line-through",
  },
  statusBadge: {
    fontSize: 12,
    fontWeight: "600",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    backgroundColor: "transparent",
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 12,
  },
  orderFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FF6B35",
  },
  date: {
    fontSize: 14,
    color: "#666666",
    fontWeight: "500",
  },
});


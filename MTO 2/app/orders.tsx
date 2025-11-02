import React from "react";
import { View, Text, StyleSheet, ScrollView, FlatList } from "react-native";
import { useNavigation, useRouter } from "expo-router";
import { CartHeaderButton, OrderCard } from "../components";
import { pastOrders } from "../data/orders";

export default function OrdersScreen() {
  const navigation = useNavigation();
  const router = useRouter();

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <CartHeaderButton />,
    });
  }, [navigation]);

  // Sort orders by date (newest first)
  const allOrders = [...pastOrders].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const handleOrderPress = (orderId: string) => {
    router.push(`/tracking/${orderId}`);
  };

  const renderOrder = ({ item }: { item: typeof allOrders[0] }) => (
    <OrderCard
      order={item}
      onPress={() => handleOrderPress(item.id)}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Orders</Text>
        <Text style={styles.description}>
          View your order history and track current orders.
        </Text>
      </View>
      {allOrders.length === 0 ? (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>No orders yet</Text>
          <Text style={styles.placeholderSubtext}>
            Start ordering to see your orders here
          </Text>
        </View>
      ) : (
        <FlatList
          data={allOrders}
          renderItem={renderOrder}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgba(248, 249, 250, 0.85)",
  },
  header: {
    padding: 20,
    paddingBottom: 10,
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
    marginBottom: 20,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  placeholder: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 15,
    alignItems: "center",
    marginHorizontal: 20,
    marginTop: 20,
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
});


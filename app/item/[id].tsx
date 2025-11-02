import { StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function MenuItemDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Menu Item Detail</Text>
        <Text style={styles.subtitle}>Item Information</Text>
        <Text style={styles.idText}>Item ID: {id}</Text>
        <Text style={styles.description}>
          View detailed information about the menu item including ingredients, price, and customization options.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FF6B35",
    marginBottom: 12,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 18,
    color: "#FF8C42",
    marginBottom: 24,
    textAlign: "center",
    fontWeight: "600",
  },
  description: {
    fontSize: 16,
    color: "#666666",
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 16,
  },
  idText: {
    fontSize: 18,
    color: "#28A745",
    fontWeight: "600",
    marginBottom: 16,
    textAlign: "center",
  },
});


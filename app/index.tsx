import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import Button from "../components/Button";

export default function WelcomeScreen() {
  const router = useRouter();

  const handleStartOrdering = () => {
    router.push("/home");
  };

  const handleSearch = () => {
    router.push("/search");
  };

  const handleProfile = () => {
    router.push("/profile");
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Welcome</Text>
        <Text style={styles.subtitle}>Your favorite food, delivered fast</Text>
        <Text style={styles.description}>
          Browse restaurants, order your favorite meals, and track your delivery
          in real-time.
        </Text>
        <View style={styles.buttonContainer}>
          <View style={styles.buttonWrapper}>
            <Button
              title="Start Ordering 🍔"
              onPress={handleStartOrdering}
              variant="primary"
            />
          </View>
          <View style={styles.buttonWrapper}>
            <Button
              title="Search 🔍"
              onPress={handleSearch}
              variant="primary"
            />
          </View>
          <View style={styles.buttonWrapper}>
            <Button
              title="Profile 👤"
              onPress={handleProfile}
              variant="primary"
            />
          </View>
        </View>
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
    fontSize: 42,
    fontWeight: "bold",
    color: "#FF6B35",
    marginBottom: 12,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 24,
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
    marginBottom: 32,
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
  },
  buttonWrapper: {
    width: "100%",
    marginBottom: 12,
  },
});

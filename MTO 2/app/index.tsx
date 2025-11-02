import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { Link } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const backgroundImageUrl =
  "https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNjkwNDVmM2NmMjM4ODE5MWE1YWVhMDQ5YTVlNDA1NTg6ZmlsZV8wMDAwMDAwMDE1ZDQ2MjJmYTU5ZDNlNzFhMjM0MmVmOCIsInRzIjoiMjAzOTIiLCJwIjoicHlpIiwiY2lkIjoiMSIsInNpZyI6ImUzMWNmYTQ3MzVlMjNiYzU5ZGE5YzIxMDg5MGU4OGVhY2EyNDY5N2ZlNWYyYjllYzEwNzE0YmY2ODE5ZGNhNDUiLCJ2IjoiMCIsImdpem1vX2lkIjpudWxsLCJjcCI6bnVsbCwibWEiOm51bGx9";

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <ImageBackground
        source={{ uri: backgroundImageUrl }}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          <View style={styles.content}>
            <View style={styles.spacer} />
            <Text style={styles.title}>MTO</Text>
            <Text style={styles.subtitle}>Food Delivery</Text>
            <Text style={styles.description}>
              Welcome to MTO! Your favorite restaurants, delivered fast.
            </Text>
            <Text style={styles.description}>
              Browse restaurants, order your favorite meals, and track your
              delivery in real-time.
            </Text>
            <TouchableOpacity style={styles.button}>
              <Link href="/(tabs)/home">
                <Text style={styles.buttonText}>Get Started</Text>
              </Link>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button}>
              <Link href="/(tabs)/search">
                <Text style={styles.buttonText}>What are you looking for?</Text>
              </Link>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  spacer: {
    height: 100,
  },
  title: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#FF6B35",
    marginBottom: 10,
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 24,
    fontWeight: "600",
    color: "#E63946",
    marginBottom: 30,
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  description: {
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 15,
    textShadowColor: "rgba(0, 0, 0, 0.7)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  button: {
    backgroundColor: "#FF6B35",
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 30,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

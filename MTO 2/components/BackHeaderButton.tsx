import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function BackHeaderButton() {
  const router = useRouter();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  return (
    <TouchableOpacity
      style={styles.backButton}
      onPress={handleBack}
    >
      <Text style={styles.backText}>{"< Back"}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  backButton: {
    marginLeft: 20,
    marginBottom: 5,
    padding: 5,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  backText: {
    fontSize: 16,
    color: "#fff",
    opacity: 1,
    fontWeight: "600",
  },
});


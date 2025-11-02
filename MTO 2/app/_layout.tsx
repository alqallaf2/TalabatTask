import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ImageBackground, StyleSheet } from "react-native";
import { CartProvider } from "../contexts/CartContext";

const backgroundImageUrl =
  "https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNjkwNDVmM2NmMjM4ODE5MWE1YWVhMDQ5YTVlNDA1NTg6ZmlsZV8wMDAwMDAwMDE1ZDQ2MjJmYTU5ZDNlNzFhMjM0MmVmOCIsInRzIjoiMjAzOTIiLCJwIjoicHlpIiwiY2lkIjoiMSIsInNpZyI6ImUzMWNmYTQ3MzVlMjNiYzU5ZGE5YzIxMDg5MGU4OGVhY2EyNDY5N2ZlNWYyYjllYzEwNzE0YmY2ODE5ZGNhNDUiLCJ2IjoiMCIsImdpem1vX2lkIjpudWxsLCJjcCI6bnVsbCwibWEiOm51bGx9";

export default function RootLayout() {
  return (
    <CartProvider>
      <ImageBackground
        source={{ uri: backgroundImageUrl }}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <SafeAreaProvider>
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerStyle: {
                backgroundColor: "#FF6B35",
                borderBottomLeftRadius: 35,
                borderBottomRightRadius: 35,
                overflow: "hidden",
              } as any,
              headerTintColor: "#fff",
              headerTitleStyle: {
                fontWeight: "bold",
              },
              headerTransparent: true,
              headerBlurEffect: "dark",
              headerBackVisible: true,
              contentStyle: {
                backgroundColor: "transparent",
              },
            }}
          >
            <Stack.Screen
              name="index"
              options={{ title: "Welcome", headerShown: true }}
            />
            <Stack.Screen
              name="(tabs)/[resturant.id]"
              options={{
                title: "{resturant.name}",
                headerShown: true,
                headerBackVisible: true,
                headerBackTitle: "Back",
                headerBackTitleStyle: { fontFamily: "Poppins-Bold" },
              }}
            />
            <Stack.Screen
              name="cart"
              options={{
                title: "Cart",
                headerShown: true,
                headerBackVisible: true,
                headerBackTitle: "Back",
                headerBackTitleStyle: { fontFamily: "Poppins-Bold" },
              }}
            />
            <Stack.Screen
              name="orders"
              options={{
                title: "Orders",
                headerShown: true,
                headerBackVisible: true,
                headerBackTitle: "Back",
                headerBackTitleStyle: { fontFamily: "Poppins-Bold" },
              }}
            />
            <Stack.Screen
              name="profile"
              options={{
                title: "Profile",
                headerShown: true,
                headerBackVisible: true,
                headerBackTitle: "Back",
                headerBackTitleStyle: { fontFamily: "Poppins-Bold" },
              }}
            />
            <Stack.Screen
              name="search"
              options={{
                title: "search",
                headerShown: true,
                headerBackVisible: true,
                headerBackTitle: "Back",
                headerBackTitleStyle: { fontFamily: "Poppins-Bold" },
              }}
            />
            <Stack.Screen
              name="restaurant/[id]"
              options={{
                title: "Restaurant",
                headerShown: true,
                headerBackVisible: true,
                headerBackTitle: "Back",
                headerBackTitleStyle: { fontFamily: "Poppins-Bold" },
              }}
            />
            <Stack.Screen
              name="items/[id]"
              options={{
                title: "Item",
                headerShown: true,
                headerBackVisible: true,
                headerBackTitle: "Back",
                headerBackTitleStyle: { fontFamily: "Poppins-Bold" },
              }}
            />
            <Stack.Screen
              name="tracking/[orderId]"
              options={{
                title: "Track Order",
                headerShown: true,
                headerBackVisible: true,
                headerBackTitle: "Back",
                headerBackTitleStyle: { fontFamily: "Poppins-Bold" },
              }}
            />
          </Stack>
        </SafeAreaProvider>
      </ImageBackground>
    </CartProvider>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
});

import { Tabs } from "expo-router";
import { Text, TouchableOpacity, Alert, StyleSheet } from "react-native";

export default function TabsLayout() {
  const handleLocationPress = () => {
    Alert.alert("Location", "Location: Kuwait City");
  };

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#FF6B35",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopWidth: 1,
          borderTopColor: "#E0E0E0",
        },
        headerStyle: {
          backgroundColor: "#FF6B35",
        },
        headerTintColor: "#FFFFFF",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>🏠</Text>,
          headerRight: () => (
            <TouchableOpacity
              onPress={handleLocationPress}
              style={styles.locationButton}
              activeOpacity={0.7}
            >
              <Text style={styles.locationText}>📍 Location</Text>
            </TouchableOpacity>
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>🔍</Text>,
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: "Orders",
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>📋</Text>,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>👤</Text>,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  locationButton: {
    marginRight: 16,
  },
  locationText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});


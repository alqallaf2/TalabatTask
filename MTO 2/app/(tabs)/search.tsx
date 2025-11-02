import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  FlatList,
} from "react-native";
import { useNavigation, useRouter } from "expo-router";
import { CartHeaderButton, RestaurantCard, MenuItem } from "../../components";
import { restaurants } from "../../data/restaurants";
import { menuItems } from "../../data/menuItems";
import { useCart } from "../../contexts/CartContext";

export default function SearchScreen() {
  const navigation = useNavigation();
  const router = useRouter();
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState("");

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <CartHeaderButton />,
    });
  }, [navigation]);

  // Filter restaurants and menu items based on search query
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) {
      return { restaurants: [], menuItems: [] };
    }

    const query = searchQuery.toLowerCase().trim();

    // Filter restaurants by name, cuisine, or address
    const filteredRestaurants = restaurants.filter(
      (restaurant) =>
        restaurant.name.toLowerCase().includes(query) ||
        restaurant.cuisine.toLowerCase().includes(query) ||
        restaurant.address.toLowerCase().includes(query)
    );

    // Filter menu items by name, description, or category
    const filteredMenuItems = menuItems.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
    );

    return {
      restaurants: filteredRestaurants,
      menuItems: filteredMenuItems,
    };
  }, [searchQuery]);

  const handleRestaurantPress = (restaurantId: string) => {
    router.push(`/restaurant/${restaurantId}`);
  };

  const handleMenuItemPress = (itemId: string) => {
    router.push(`/items/${itemId}`);
  };

  const handleAddToCart = (itemId: string) => {
    const menuItem = menuItems.find((item) => item.id === itemId);
    if (menuItem) {
      addToCart(menuItem, 1);
    }
  };

  const renderRestaurant = ({ item }: { item: (typeof restaurants)[0] }) => (
    <RestaurantCard
      restaurant={item}
      onPress={() => handleRestaurantPress(item.id)}
    />
  );

  const renderMenuItem = ({ item }: { item: (typeof menuItems)[0] }) => (
    <MenuItem
      item={item}
      onPress={() => handleMenuItemPress(item.id)}
      onAddToCart={() => handleAddToCart(item.id)}
    />
  );

  const hasResults =
    searchResults.restaurants.length > 0 || searchResults.menuItems.length > 0;
  const hasQuery = searchQuery.trim().length > 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Search</Text>
        <Text style={styles.description}>
          Find your favorite restaurants and dishes quickly.
        </Text>

        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search restaurants or dishes..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {!hasQuery ? (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>
              Start typing to search...
            </Text>
            <Text style={styles.placeholderSubtext}>
              Search for restaurants, dishes, cuisine types, or menu items
            </Text>
          </View>
        ) : !hasResults ? (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>No results found</Text>
            <Text style={styles.placeholderSubtext}>
              Try searching with different keywords
            </Text>
          </View>
        ) : (
          <View style={styles.resultsContainer}>
            {searchResults.restaurants.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>
                  Restaurants ({searchResults.restaurants.length})
                </Text>
                <FlatList
                  data={searchResults.restaurants}
                  renderItem={renderRestaurant}
                  keyExtractor={(item) => item.id}
                  scrollEnabled={false}
                  showsVerticalScrollIndicator={false}
                />
              </View>
            )}

            {searchResults.menuItems.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>
                  Menu Items ({searchResults.menuItems.length})
                </Text>
                <FlatList
                  data={searchResults.menuItems}
                  renderItem={renderMenuItem}
                  keyExtractor={(item) => item.id}
                  scrollEnabled={false}
                  showsVerticalScrollIndicator={false}
                />
              </View>
            )}
          </View>
        )}
      </ScrollView>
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
  searchContainer: {
    marginBottom: 20,
  },
  searchInput: {
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 25,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  scrollView: {
    flex: 1,
  },
  resultsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FF6B35",
    marginBottom: 15,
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

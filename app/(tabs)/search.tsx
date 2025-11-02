import { StyleSheet, Text, View, TextInput, ScrollView, TouchableOpacity } from "react-native";
import { useState, useMemo } from "react";
import { useRouter } from "expo-router";
import { restaurants } from "../../data/restaurants";
import { menuItems } from "../../data/menuItems";
import Button from "../../components/Button";

export default function SearchScreen() {
  const [searchText, setSearchText] = useState("");
  const router = useRouter();

  const cuisines = ["Burgers 🍔", "Pizza 🍕", "Sushi 🍣", "Arabic 🥙"];

  // Filter restaurants and menu items based on search text
  const filteredResults = useMemo(() => {
    if (!searchText.trim()) {
      return { restaurants: [], menuItems: [] };
    }

    const searchLower = searchText.toLowerCase().trim();

    const filteredRestaurants = restaurants.filter(
      (restaurant) =>
        restaurant.name.toLowerCase().includes(searchLower) ||
        restaurant.cuisine.toLowerCase().includes(searchLower)
    );

    const filteredMenuItems = menuItems.filter(
      (item) =>
        item.name.toLowerCase().includes(searchLower) ||
        item.description.toLowerCase().includes(searchLower)
    );

    return { restaurants: filteredRestaurants, menuItems: filteredMenuItems };
  }, [searchText]);

  const handleCuisinePress = () => {
    router.push("/home");
  };

  const handleRestaurantPress = (restaurantId: string) => {
    router.push(`/restaurant/${restaurantId}`);
  };

  const handleMenuItemPress = (itemId: string) => {
    // Navigate to item detail, using restaurant ID 1 as default
    router.push(`/item/${itemId}/1`);
  };

  const handleSearch = () => {
    // Trigger search by setting focus or just ensuring search is active
    // The search already works in real-time, but this button provides explicit action
    if (searchText.trim()) {
      // Search is already active via useMemo, this is just for UX
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Search</Text>
          <Text style={styles.subtitle}>Find restaurants & dishes</Text>
        </View>

        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search restaurants, cuisines, or dishes..."
              placeholderTextColor="#999999"
              value={searchText}
              onChangeText={setSearchText}
              onSubmitEditing={handleSearch}
            />
            <TouchableOpacity
              style={styles.searchButton}
              onPress={handleSearch}
              activeOpacity={0.7}
            >
              <Text style={styles.searchButtonText}>🔍</Text>
            </TouchableOpacity>
          </View>
        </View>

        {searchText.trim() ? (
          <View style={styles.resultsSection}>
            {filteredResults.restaurants.length > 0 && (
              <View style={styles.resultCategory}>
                <Text style={styles.categoryTitle}>Restaurants</Text>
                {filteredResults.restaurants.map((restaurant) => (
                  <TouchableOpacity
                    key={restaurant.id}
                    style={styles.resultItem}
                    onPress={() => handleRestaurantPress(restaurant.id)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.resultItemContent}>
                      <Text style={styles.resultItemName}>{restaurant.name}</Text>
                      <Text style={styles.resultItemDetail}>{restaurant.cuisine}</Text>
                      <View style={styles.resultItemFooter}>
                        <Text style={styles.rating}>⭐ {restaurant.rating}</Text>
                        <Text style={[styles.deliveryTime, styles.deliveryTimeSpacing]}>
                          🛵 {restaurant.deliveryTime} min
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {filteredResults.menuItems.length > 0 && (
              <View style={styles.resultCategory}>
                <Text style={styles.categoryTitle}>Menu Items</Text>
                {filteredResults.menuItems.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.resultItem}
                    onPress={() => handleMenuItemPress(item.id)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.resultItemContent}>
                      <Text style={styles.resultItemName}>{item.name}</Text>
                      <Text style={styles.resultItemDetail}>{item.description}</Text>
                      <Text style={styles.resultItemPrice}>{item.price.toFixed(3)} KD</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {filteredResults.restaurants.length === 0 &&
              filteredResults.menuItems.length === 0 && (
                <View style={styles.noResults}>
                  <Text style={styles.noResultsText}>No results found</Text>
                  <Text style={styles.noResultsSubtext}>
                    Try searching for restaurants, cuisines, or dishes
                  </Text>
                </View>
              )}
          </View>
        ) : (
          <View style={styles.cuisinesSection}>
            <Text style={styles.sectionTitle}>Popular Cuisines</Text>
            <View style={styles.cuisinesGrid}>
              {cuisines.map((cuisine, index) => (
                <View key={index} style={styles.cuisineButtonWrapper}>
                  <Button
                    title={cuisine}
                    onPress={handleCuisinePress}
                    variant="outline"
                  />
                </View>
              ))}
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  content: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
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
  searchSection: {
    marginBottom: 32,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    overflow: "hidden",
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#333333",
  },
  searchButton: {
    backgroundColor: "#FF6B35",
    paddingHorizontal: 20,
    paddingVertical: 14,
    justifyContent: "center",
    alignItems: "center",
    minWidth: 60,
  },
  searchButtonText: {
    fontSize: 20,
    color: "#FFFFFF",
  },
  cuisinesSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 16,
  },
  cuisinesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -6,
  },
  cuisineButtonWrapper: {
    marginHorizontal: 6,
    marginBottom: 12,
    flex: 1,
    minWidth: "45%",
  },
  resultsSection: {
    marginBottom: 24,
  },
  resultCategory: {
    marginBottom: 24,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 12,
  },
  resultItem: {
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
  resultItemContent: {
    flex: 1,
  },
  resultItemName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 4,
  },
  resultItemDetail: {
    fontSize: 14,
    color: "#666666",
    marginBottom: 8,
  },
  resultItemFooter: {
    flexDirection: "row",
    alignItems: "center",
  },
  rating: {
    fontSize: 14,
    color: "#FF6B35",
    fontWeight: "600",
  },
  deliveryTime: {
    fontSize: 14,
    color: "#28A745",
    fontWeight: "600",
  },
  deliveryTimeSpacing: {
    marginLeft: 12,
  },
  resultItemPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FF6B35",
    marginTop: 4,
  },
  noResults: {
    alignItems: "center",
    padding: 40,
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#666666",
    marginBottom: 8,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: "#999999",
    textAlign: "center",
  },
});


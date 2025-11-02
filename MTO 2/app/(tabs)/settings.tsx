import React from "react";
import { View, Text, StyleSheet, ScrollView, Switch } from "react-native";
import { useNavigation } from "expo-router";
import { CartHeaderButton } from "../../components";

export default function SettingsScreen() {
  const navigation = useNavigation();

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <CartHeaderButton />,
    });
  }, [navigation]);
  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.description}>
            Customize your app experience and preferences.
          </Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Notifications</Text>
            <View style={styles.settingItem}>
              <Text style={styles.settingText}>Push Notifications</Text>
              <Switch
                value={true}
                trackColor={{ false: "#ddd", true: "#FF6B35" }}
              />
            </View>
            <View style={styles.settingItem}>
              <Text style={styles.settingText}>Order Updates</Text>
              <Switch
                value={true}
                trackColor={{ false: "#ddd", true: "#FF6B35" }}
              />
            </View>
            <View style={styles.settingItem}>
              <Text style={styles.settingText}>Promotional Offers</Text>
              <Switch
                value={false}
                trackColor={{ false: "#ddd", true: "#FF6B35" }}
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Appearance</Text>
            <View style={styles.settingItem}>
              <Text style={styles.settingText}>Dark Mode</Text>
              <Switch
                value={false}
                trackColor={{ false: "#ddd", true: "#FF6B35" }}
              />
            </View>
            <View style={styles.settingItem}>
              <Text style={styles.settingText}>Language</Text>
              <Text style={styles.settingValue}>English</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Privacy & Security</Text>
            <View style={styles.settingItem}>
              <Text style={styles.settingText}>Location Services</Text>
              <Switch
                value={true}
                trackColor={{ false: "#ddd", true: "#FF6B35" }}
              />
            </View>
            <View style={styles.settingItem}>
              <Text style={styles.settingText}>Data Usage</Text>
              <Text style={styles.settingValue}>WiFi Only</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <View style={styles.settingItem}>
              <Text style={styles.settingText}>App Version</Text>
              <Text style={styles.settingValue}>1.0.0</Text>
            </View>
            <View style={styles.settingItem}>
              <Text style={styles.settingText}>Terms of Service</Text>
              <Text style={styles.settingArrow}>›</Text>
            </View>
            <View style={styles.settingItem}>
              <Text style={styles.settingText}>Privacy Policy</Text>
              <Text style={styles.settingArrow}>›</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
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
    marginBottom: 30,
  },
  section: {
    backgroundColor: "#fff",
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  settingText: {
    fontSize: 16,
    color: "#333",
  },
  settingValue: {
    fontSize: 16,
    color: "#666",
  },
  settingArrow: {
    fontSize: 20,
    color: "#999",
  },
});


import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";

export default function SettingsScreen() {
  const router = useRouter();

  const settings = [
    { id: 1, title: "Notifications", icon: "🔔", description: "Manage push notifications" },
    { id: 2, title: "Language", icon: "🌐", description: "Change app language" },
    { id: 3, title: "Delivery Address", icon: "📍", description: "Manage delivery locations" },
    { id: 4, title: "Payment Methods", icon: "💳", description: "Add or remove payment cards" },
    { id: 5, title: "Orders History", icon: "📋", description: "View past orders" },
    { id: 6, title: "About", icon: "ℹ️", description: "App version and information" },
    { id: 7, title: "Terms & Conditions", icon: "📄", description: "Read terms and conditions" },
    { id: 8, title: "Privacy Policy", icon: "🔒", description: "View privacy policy" },
  ];

  const handleBack = () => {
    router.back();
  };

  const handleSettingPress = (setting: typeof settings[0]) => {
    // For now, just log. Can be extended to navigate to specific settings screens
    console.log(`Pressed: ${setting.title}`);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBack}
            activeOpacity={0.7}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>App preferences</Text>
        </View>

        <View style={styles.settingsList}>
          {settings.map((setting) => (
            <TouchableOpacity
              key={setting.id}
              style={styles.settingItem}
              onPress={() => handleSettingPress(setting)}
              activeOpacity={0.7}
            >
              <Text style={styles.settingIcon}>{setting.icon}</Text>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>{setting.title}</Text>
                <Text style={styles.settingDescription}>{setting.description}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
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
    marginBottom: 32,
  },
  backButton: {
    alignSelf: "flex-start",
    paddingVertical: 8,
    paddingHorizontal: 4,
    marginBottom: 16,
  },
  backButtonText: {
    fontSize: 16,
    color: "#FF6B35",
    fontWeight: "600",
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
  settingsList: {
    marginTop: 8,
  },
  settingItem: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  settingIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 14,
    color: "#666666",
  },
  chevron: {
    fontSize: 24,
    color: "#CCCCCC",
    marginLeft: 8,
  },
});


"use client"

import { useRouter } from "expo-router"
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const { width, height } = Dimensions.get("window")

export default function MenuScreen() {
  const router = useRouter()

  const allScreens = [
    { id: 1, name: "Onboarding", route: "onboarding", color: "#ff6b35" },
    { id: 2, name: "Recipe Detail", route: "recipe-detail", color: "#4ade80" },
    { id: 3, name: "Profile", route: "profile", color: "#3b82f6" },
    { id: 4, name: "Search Filter", route: "search", color: "#8b5cf6" },
    { id: 5, name: "Splash", route: "index", color: "#ff6b35" },
    { id: 6, name: "Profile Variant", route: "profile", color: "#3b82f6" },
    { id: 7, name: "Search", route: "search", color: "#8b5cf6" },
    { id: 8, name: "Share", route: "share", color: "#06b6d4" },
    { id: 9, name: "QR Code", route: "qr-code", color: "#6366f1" },
    { id: 10, name: "Saved Recipes", route: "saved-recipes", color: "#ef4444" },
    { id: 11, name: "Food Manager", route: "food-manager", color: "#10b981" },
    { id: 12, name: "Upload Recipe", route: "upload", color: "#f97316" },
    { id: 13, name: "Profile Reviews", route: "profile", color: "#3b82f6" },
    { id: 14, name: "Cooking Timer", route: "cooking-timer", color: "#f59e0b" },
    { id: 15, name: "Recipe Detail 2", route: "recipe-detail", color: "#4ade80" },
    { id: 16, name: "Profile Posts", route: "profile-posts", color: "#3b82f6" },
    { id: 17, name: "Search Results", route: "search", color: "#8b5cf6" },
    { id: 18, name: "Add Food", route: "add-food", color: "#f43f5e" },
    { id: 19, name: "Recipe List", route: "recipe-list", color: "#ec4899" },
    { id: 20, name: "Food Manager 2", route: "food-manager", color: "#10b981" },
  ]

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.title}>All Screens</Text>
          <Text style={styles.subtitle}>JhotPot App - 20 Screens</Text>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.grid}>
            {allScreens.map((screen) => (
              <TouchableOpacity
                key={screen.id}
                style={[styles.screenButton, { backgroundColor: screen.color }]}
                onPress={() => router.push(screen.route as any)}
              >
                <Text style={styles.screenNumber}>{screen.id}</Text>
                <Text style={styles.screenName}>{screen.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  safeArea: {
    flex: 1,
  },
  header: {
    alignItems: "center",
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "space-between",
    paddingBottom: 40,
  },
  screenButton: {
    width: (width - 60) / 2,
    height: 100,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  screenNumber: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  screenName: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
})

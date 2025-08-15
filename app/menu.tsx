"use client"

import { useRouter } from "expo-router"
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const { width, height } = Dimensions.get("window")

export default function MenuScreen() {
  const router = useRouter()

  const allScreens = [
    { id: 1, name: "Onboarding", route: "onboarding", color: "#ee7513ff" },
    { id: 2, name: "Recipe Detail", route: "recipe-detail", color: "#ee7513ff" },
    { id: 3, name: "Profile", route: "profile", color: "#ee7513ff" },
    { id: 4, name: "Search Filter", route: "search", color: "#ee7513ff" },
    { id: 5, name: "Splash", route: "index", color: "#ee7513ff" },
    { id: 6, name: "Profile Variant", route: "profile", color: "#ee7513ff" },
    { id: 7, name: "Search", route: "search", color: "#ee7513ff" },
    { id: 8, name: "Share", route: "share", color: "#ee7513ff" },
    { id: 9, name: "QR Code", route: "qr-code", color: "#ee7513ff" },
    { id: 10, name: "Saved Recipes", route: "saved-recipes", color: "#ee7513ff" },
    { id: 11, name: "Food Manager", route: "food-manager", color: "#ee7513ff" },
    { id: 12, name: "Upload Recipe", route: "upload", color: "#ee7513ff" },
    { id: 13, name: "Profile Reviews", route: "profile", color: "#ee7513ff" },
    { id: 14, name: "Cooking Timer", route: "cooking-timer", color: "#ee7513ff" },
    { id: 15, name: "Recipe Detail 2", route: "recipe-detail", color: "#ee7513ff" },
    { id: 16, name: "Profile Posts", route: "profile-posts", color: "#ee7513ff" },
    { id: 17, name: "Search Results", route: "search", color: "#ee7513ff" },
    { id: 18, name: "Add Food", route: "add-food", color: "#ee7513ff" },
    { id: 19, name: "Recipe List", route: "recipe-list", color: "#ee7513ff" },
    { id: 20, name: "Food Manager 2", route: "food-manager", color: "#ee7513ff" },
    { id: 21, name: "Profile follow", route: "profileUser", color: "#ee7513ff" },
  ]

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.title}>All Screens</Text>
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
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
   backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  headerContent: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 5,
    justifyContent: "space-between",
    paddingBottom: 20,
  },
  screenButton: {
    width: 110,
    height: 100,
    borderRadius: 0,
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

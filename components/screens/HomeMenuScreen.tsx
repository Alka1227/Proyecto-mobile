import type React from "react"
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const { width } = Dimensions.get("window")

interface HomeMenuScreenProps {
  navigation: any
}

const HomeMenuScreen: React.FC<HomeMenuScreenProps> = ({ navigation }) => {
  const screens = [
    { name: "Splash", title: "Splash Screen", color: "#ff6b35" },
    { name: "Onboarding", title: "Onboarding", color: "#ff6b35" },
    { name: "RecipeDetail", title: "Recipe Detail", color: "#4ade80" },
    { name: "Profile", title: "Profile", color: "#3b82f6" },
    { name: "Search", title: "Search", color: "#8b5cf6" },
    { name: "Share", title: "Share", color: "#06b6d4" },
    { name: "Calculator", title: "Calculator", color: "#f59e0b" },
    { name: "Cart", title: "Cart", color: "#ef4444" },
    { name: "FoodManager", title: "Food Manager", color: "#10b981" },
    { name: "Upload", title: "Upload", color: "#f97316" },
    { name: "QRCode", title: "QR Code", color: "#6366f1" },
    { name: "RecipeList", title: "Recipe List", color: "#ec4899" },
    { name: "Category", title: "Category", color: "#84cc16" },
    { name: "AddFood", title: "Add Food", color: "#f43f5e" },
  ]

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>JhotPot App</Text>
        <Text style={styles.subtitle}>Selecciona una pantalla para navegar</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          {screens.map((screen, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.screenButton, { backgroundColor: screen.color }]}
              onPress={() => navigation.navigate(screen.name)}
            >
              <Text style={styles.screenButtonText}>{screen.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  header: {
    alignItems: "center",
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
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
    gap: 16,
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
  screenButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
})

export default HomeMenuScreen

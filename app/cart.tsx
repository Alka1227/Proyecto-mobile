"use client"

import { useRouter } from "expo-router"
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const { width, height } = Dimensions.get("window")

export default function CartScreen() {
  const router = useRouter()

  const items = [
    { name: "Sweetened French Dessert", time: "15 min", image: "🧁" },
    { name: "Chicken with Spicy Noodles", time: "25 min", image: "🍜" },
    { name: "Crispy Buffalo Chicken Wings", time: "30 min", image: "🍗" },
    { name: "Spiced Chai Cafe", time: "10 min", image: "☕" },
  ]

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Saved Recipes</Text>
          <TouchableOpacity style={styles.searchButton} onPress={() => router.push("/search")}>
            <Text style={styles.searchIcon}>🔍</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.itemsList}>
            {items.map((item, index) => (
              <TouchableOpacity key={index} style={styles.item} onPress={() => router.push("/recipe-detail")}>
                <View style={styles.itemImageContainer}>
                  <Text style={styles.itemEmoji}>{item.image}</Text>
                </View>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemTime}>{item.time}</Text>
                </View>
                <TouchableOpacity style={styles.viewButton} onPress={() => router.push("/recipe-detail")}>
                  <Text style={styles.viewButtonText}>View Recipe</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.addButton} onPress={() => router.push("/upload")}>
            <Text style={styles.addButtonText}>+ Add New Recipe</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  backIcon: {
    fontSize: 20,
    fontWeight: "600",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
  searchButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  searchIcon: {
    fontSize: 18,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  itemsList: {
    gap: 16,
    paddingBottom: 100,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  itemImageContainer: {
    width: 60,
    height: 60,
    backgroundColor: "#fff7ed",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  itemEmoji: {
    fontSize: 24,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
    color: "#333",
  },
  itemTime: {
    fontSize: 14,
    color: "#6b7280",
  },
  viewButton: {
    backgroundColor: "#ff6b35",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  viewButtonText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "white",
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingBottom: 40,
  },
  addButton: {
    backgroundColor: "#ff6b35",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  addButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
})

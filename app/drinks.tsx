"use client"

import { Ionicons } from "@expo/vector-icons"
import { useRouter } from "expo-router"
import { useState } from "react"
import { Dimensions, Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import MainBottomNavigation from "../components/MainBottomNavigation"

const { width, height } = Dimensions.get("window")

export default function DrinksScreen() {
  const router = useRouter()
  const [sidebarVisible, setSidebarVisible] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("All")

  const categories = [
    { name: "All", icon: "🍹", color: "#E3F2FD" },
    { name: "Juice", icon: "🧃", color: "#FFF3E0" },
    { name: "Coffee", icon: "☕", color: "#FFEBEE" },
    { name: "Chocolate", icon: "🍫", color: "#E8F5E8" },
  ]

  return (
    <SafeAreaView style={styles.container}>
      {/* Sidebar */}
      {sidebarVisible && (
        <>
          <TouchableOpacity style={styles.overlay} onPress={() => setSidebarVisible(false)} />
          <View style={styles.sidebar}>
            <View style={styles.sidebarHeader}>
              <TouchableOpacity style={styles.sidebarMenuButton} onPress={() => setSidebarVisible(false)}>
                <Ionicons name="menu" size={24} color="#666" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.sidebarSearchButton} onPress={() => router.push("/search")}>
                <Ionicons name="search" size={24} color="#666" />
              </TouchableOpacity>
            </View>
            <View style={styles.sidebarContent}>
              <View style={styles.verticalTextContainer}>
                <Text style={styles.verticalText}>What's New Refrigerator</Text>
              </View>
              <View style={styles.sidebarItems}>
                <TouchableOpacity style={styles.sidebarItem} onPress={() => router.push("/search")}>
                  <View style={styles.verticalTextContainer}>
                    <Text style={styles.verticalText}> Search </Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity style={styles.sidebarItem} onPress={() => router.push("/drinks")}>
                  <View style={styles.verticalTextContainer}>
                    <Text style={styles.verticalText}> Drink </Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity style={styles.sidebarItem} onPress={() => router.push("/food-manager")}>
                  <View style={styles.verticalTextContainer}>
                    <Text style={styles.verticalText}> Food </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </>
      )}

      {/* Main Content */}
      <View style={styles.mainContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.menuButton} onPress={() => setSidebarVisible(true)}>
            <Ionicons name="menu" size={24} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.searchButton} onPress={() => router.push("/search")}>
            <Ionicons name="search" size={24} color="#666" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Title */}
          <View style={styles.titleContainer}>
            <Text style={styles.title}>
              Simple recipe for <Text style={styles.titleHighlight}>Drinks</Text>
            </Text>
          </View>

          {/* Categories */}
          <View style={styles.categoriesContainer}>
            {categories.map((category, index) => (
              <TouchableOpacity
                key={index}
                style={styles.categoryItem}
                onPress={() => setSelectedCategory(category.name)}
              >
                <View
                  style={[
                    styles.categoryIcon,
                    { backgroundColor: category.color },
                    selectedCategory === category.name && styles.selectedCategoryIcon,
                  ]}
                >
                  <Text style={styles.categoryEmoji}>{category.icon}</Text>
                </View>
                <Text style={[styles.categoryName, selectedCategory === category.name && styles.selectedCategoryName]}>
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Featured Recipe Card */}
          <View style={styles.recipeCard}>
            <View style={styles.recipeImageContainer}>
              <View style={styles.recipeImageCircle}>
                <Image
                  source={{
                    uri: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=120&h=120&fit=crop",
                  }}
                  style={styles.recipeImage}
                />
                {/* Coffee beans decoration */}
                <View style={styles.coffeeBeansContainer}>
                  <Text style={styles.coffeeBeans}>☕</Text>
                  <Text style={styles.coffeeBeans}>☕</Text>
                  <Text style={styles.coffeeBeans}>☕</Text>
                </View>
              </View>
            </View>
            <View style={styles.recipeContent}>
              <Text style={styles.servingLabel}>1 Drink</Text>
              <Text style={styles.recipeTitle}>Spiced{"\n"}Chai Cafe</Text>
              <Text style={styles.recipeDescription}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua.
              </Text>
              <View style={styles.recipeStats}>
                <View style={styles.statItem}>
                  <Ionicons name="time-outline" size={16} color="#8B4513" />
                  <Text style={styles.statText}>10 min</Text>
                </View>
                <View style={styles.statItem}>
                  <Ionicons name="scale-outline" size={16} color="#8B4513" />
                  <Text style={styles.statText}>2 kg</Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.viewRecipeButton}
                onPress={() => router.push("/recipe-detail?id=2&name=Spiced Chai Cafe")}
              >
                <Text style={styles.viewRecipeText}>View Recipe</Text>
              </TouchableOpacity>
            </View>
            {/* Green accent */}
            <View style={styles.recipeAccent} />
          </View>

          <View style={styles.bottomSpace} />
        </ScrollView>

        <MainBottomNavigation activeTab="home" />
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    zIndex: 1,
  },
  sidebar: {
    position: "absolute",
    top: 0,
    left: 0,
    width: 80,
    height: height,
    backgroundColor: "#F8F8F8",
    zIndex: 2,
    paddingTop: 60,
  },
  sidebarHeader: {
    alignItems: "center",
    paddingVertical: 20,
  },
  sidebarMenuButton: {
    padding: 8,
  },
  sidebarSearchButton: {
    padding: 8,
  },
  sidebarContent: {
    flex: 1,
    alignItems: "center",
    paddingTop: 40,
  },
  verticalTextContainer: {
    transform: [{ rotate: "90deg" }],
    marginBottom: 20,
  },
  verticalText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
    letterSpacing: 1,
  },
  sidebarItems: {
    flex: 1,
    alignItems: "center",
    paddingTop: 20,
  },
  sidebarItem: {
    padding: 8,
    marginBottom: 20,
  },
  mainContent: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  menuButton: {
    padding: 5,
  },
  searchButton: {
    padding: 5,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  titleContainer: {
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "#333",
    lineHeight: 32,
  },
  titleHighlight: {
    color: "#FF6B35",
  },
  categoriesContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  categoryItem: {
    alignItems: "center",
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  selectedCategoryIcon: {
    borderWidth: 2,
    borderColor: "#FF6B35",
  },
  categoryEmoji: {
    fontSize: 24,
  },
  categoryName: {
    fontSize: 12,
    color: "#666",
    fontWeight: "500",
  },
  selectedCategoryName: {
    color: "#FF6B35",
    fontWeight: "600",
  },
  recipeCard: {
    backgroundColor: "#D2B48C",
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
    position: "relative",
    overflow: "hidden",
  },
  recipeImageContainer: {
    alignItems: "center",
    marginBottom: 20,
    position: "relative",
  },
  recipeImageCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  recipeImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  coffeeBeansContainer: {
    position: "absolute",
    top: -10,
    right: -10,
    flexDirection: "row",
    gap: 5,
  },
  coffeeBeans: {
    fontSize: 12,
    transform: [{ rotate: "15deg" }],
  },
  recipeContent: {
    alignItems: "center",
  },
  servingLabel: {
    fontSize: 14,
    color: "#8B4513",
    marginBottom: 8,
    fontWeight: "500",
  },
  recipeTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#8B4513",
    marginBottom: 12,
    textAlign: "center",
    lineHeight: 32,
  },
  recipeDescription: {
    fontSize: 14,
    color: "#8B4513",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 20,
    opacity: 0.8,
  },
  recipeStats: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    marginBottom: 20,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  statText: {
    color: "#8B4513",
    fontSize: 14,
  },
  viewRecipeButton: {
    backgroundColor: "#FF5722",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
  },
  viewRecipeText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  recipeAccent: {
    position: "absolute",
    right: 0,
    top: 0,
    bottom: 0,
    width: 8,
    backgroundColor: "#4CAF50",
  },
  bottomSpace: {
    height: 100,
  },
})

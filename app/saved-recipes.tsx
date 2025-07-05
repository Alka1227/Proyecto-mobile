"use client"

import { useRouter } from "expo-router"
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const { width, height } = Dimensions.get("window")

export default function SavedRecipesScreen() {
  const router = useRouter()

  const savedRecipes = [
    {
      name: "Sweetened French Dessert",
      time: "15 min",
      rating: 4.5,
      image: "https://via.placeholder.com/80x80/FFB6C1/FFFFFF?text=🧁",
    },
    {
      name: "Chicken with Spicy Noodles",
      time: "25 min",
      rating: 4.8,
      image: "https://via.placeholder.com/80x80/FFA500/FFFFFF?text=🍜",
    },
    {
      name: "Crispy Buffalo Chicken Wings",
      time: "30 min",
      rating: 4.7,
      image: "https://via.placeholder.com/80x80/FF6347/FFFFFF?text=🍗",
    },
    {
      name: "Spiced Chai Cafe",
      time: "10 min",
      rating: 4.6,
      image: "https://via.placeholder.com/80x80/8B4513/FFFFFF?text=☕",
    },
  ]

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Saved</Text>
          <TouchableOpacity style={styles.searchButton} onPress={() => router.push("/search")}>
            <Text style={styles.searchIcon}>🔍</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.recipesList}>
            {savedRecipes.map((recipe, index) => (
              <TouchableOpacity key={index} style={styles.recipeCard} onPress={() => router.push("/recipe-detail")}>
                <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
                <View style={styles.recipeInfo}>
                  <Text style={styles.recipeName}>{recipe.name}</Text>
                  <View style={styles.recipeDetails}>
                    <View style={styles.rating}>
                      <Text style={styles.star}>⭐</Text>
                      <Text style={styles.ratingText}>{recipe.rating}</Text>
                    </View>
                    <Text style={styles.separator}>•</Text>
                    <Text style={styles.time}>{recipe.time}</Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.viewButton} onPress={() => router.push("/recipe-detail")}>
                  <Text style={styles.viewButtonText}>View Recipe</Text>
                </TouchableOpacity>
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
  recipesList: {
    gap: 16,
    paddingBottom: 40,
  },
  recipeCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  recipeImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  recipeInfo: {
    flex: 1,
  },
  recipeName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
    color: "#333",
  },
  recipeDetails: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  star: {
    fontSize: 12,
  },
  ratingText: {
    fontSize: 12,
    color: "#6b7280",
  },
  separator: {
    fontSize: 12,
    color: "#6b7280",
  },
  time: {
    fontSize: 12,
    color: "#6b7280",
  },
  viewButton: {
    backgroundColor: "#ff6b35",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  viewButtonText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
})

"use client"

import { Ionicons } from "@expo/vector-icons"
import { useRouter } from "expo-router"
import { useMemo, useState } from "react"
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import MainBottomNavigation from "../components/MainBottomNavigation"
import { useSavedRecipes } from "../contexts/SavedRecipesContext"

const { width, height } = Dimensions.get("window")

export default function SavedRecipesScreen() {
  const router = useRouter()
  const { savedRecipes, removeRecipe } = useSavedRecipes()
  const [selectedCategory, setSelectedCategory] = useState("All")

  // Dynamically generate categories from saved recipes
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(new Set(savedRecipes.map((recipe) => recipe.category)))
    return ["All", ...uniqueCategories.sort()]
  }, [savedRecipes])

  // Use actual saved recipes from context
  const enhancedSavedRecipes = savedRecipes.map((recipe) => ({
    ...recipe,
    weight: "2 kg", // Default weight since context doesn't have this
  }))

  const filteredRecipes = useMemo(() => {
    if (selectedCategory === "All") {
      return enhancedSavedRecipes
    }
    return enhancedSavedRecipes.filter((recipe) => recipe.category === selectedCategory)
  }, [enhancedSavedRecipes, selectedCategory])

  const handleRemoveRecipe = (recipeId: string) => {
    removeRecipe(recipeId)
  }

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Saved</Text>
          <Text style={styles.recipeCount}>{savedRecipes.length} recipes</Text>
        </View>

        {/* Category Filter */}
        {categories.length > 1 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesScroll}
            contentContainerStyle={styles.categoriesContainer}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[styles.categoryButton, selectedCategory === category && styles.activeCategoryButton]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text style={[styles.categoryText, selectedCategory === category && styles.activeCategoryText]}>
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* Recipes List */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {filteredRecipes.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="heart-outline" size={64} color="#ccc" />
              <Text style={styles.emptyTitle}>
                {selectedCategory === "All" ? "No saved recipes yet" : `No saved recipes in ${selectedCategory}`}
              </Text>
              <Text style={styles.emptyDescription}>
                {selectedCategory === "All"
                  ? "Save your favorite recipes by tapping the heart icon"
                  : `Try selecting a different category or save some ${selectedCategory} recipes`}
              </Text>
            </View>
          ) : (
            <View style={styles.recipesList}>
              {filteredRecipes.map((recipe) => (
                <TouchableOpacity
                  key={recipe.id}
                  style={styles.recipeCard}
                  onPress={() =>
                    router.push({
                      pathname: "/recipe-detail",
                      params: { id: recipe.id, name: recipe.name },
                    })
                  }
                >
                  {/* Recipe Image */}
                  <View style={styles.imageContainer}>
                    <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
                  </View>

                  {/* Recipe Info */}
                  <View style={styles.recipeInfo}>
                    <View style={styles.categoryTag}>
                      <Text style={styles.categoryTagText}>{recipe.category}</Text>
                    </View>
                    <Text style={styles.recipeName}>{recipe.name}</Text>
                    <View style={styles.recipeDetails}>
                      <View style={styles.detailItem}>
                        <Ionicons name="time-outline" size={12} color="#666" />
                        <Text style={styles.detailText}>{recipe.time}</Text>
                      </View>
                      <View style={styles.detailItem}>
                        <Ionicons name="scale-outline" size={12} color="#666" />
                        <Text style={styles.detailText}>{recipe.weight}</Text>
                      </View>
                      <View style={styles.detailItem}>
                        <Ionicons name="star" size={12} color="#FFD700" />
                        <Text style={styles.detailText}>{recipe.rating}</Text>
                      </View>
                    </View>
                  </View>

                  {/* Action Buttons */}
                  <View style={styles.actionButtons}>
                    <TouchableOpacity style={styles.actionButton} onPress={() => router.push("/share")}>
                      <Ionicons name="share-outline" size={16} color="#666" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton} onPress={() => handleRemoveRecipe(recipe.id)}>
                      <Ionicons name="heart" size={16} color="#ff6b35" />
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Extra space for bottom navigation */}
          <View style={styles.bottomSpace} />
        </ScrollView>

        <MainBottomNavigation activeTab="saved" />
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
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  /*backIcon: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
  },*/
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
    flex: 1,
    marginLeft: 10,
  },
  recipeCount: {
    fontSize: 14,
    color: "#999",
  },
  categoriesScroll: {
    maxHeight: 50,
    marginBottom: 20,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    alignItems: "center",
  },
  categoryButton: {
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 12,
    minHeight: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  activeCategoryButton: {
    backgroundColor: "#333",
  },
  categoryText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  activeCategoryText: {
    color: "white",
    fontWeight: "600",
  },
  content: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 80,
  },/*
  emptyIcon: {
    fontSize: 64,
    marginBottom: 20,
  },*/
  emptyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
    textAlign: "center",
    marginTop: 8,
  },
  emptyDescription: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    paddingHorizontal: 40,
  },
  recipesList: {
    paddingHorizontal: 20,
    gap: 16,
  },
  recipeCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 16,
    borderRadius: 16,
    gap: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  imageContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: "hidden",
  },
  recipeImage: {
    width: "100%",
    height: "100%",
  },
  recipeInfo: {
    flex: 1,
  },
  categoryTag: {
    alignSelf: "flex-start",
    backgroundColor: "#fff7ed",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  categoryTagText: {
    fontSize: 12,
    color: "#ff6b35",
    fontWeight: "500",
  },
  recipeName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
    lineHeight: 20,
  },
  recipeDetails: {
    flexDirection: "row",
    gap: 16,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },/*
  detailIcon: {
    fontSize: 12,
  },*/
  detailText: {
    fontSize: 12,
    color: "#666",
  },
  actionButtons: {
    gap: 8,
  },
  actionButton: {
    width: 32,
    height: 32,
    backgroundColor: "#f5f5f5",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },/*
  shareIcon: {
    fontSize: 14,
    color: "#666",
  },
  heartIcon: {
    fontSize: 14,
    color: "#ff6b35",
  },*/
  bottomSpace: {
    height: 100,
  },
})

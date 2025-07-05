"use client"

import { useLocalSearchParams, useRouter } from "expo-router"
import { useEffect, useState } from "react"
import {
    ActivityIndicator,
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { recipeApi, type Recipe } from "../services/recipeApi"

const { width, height } = Dimensions.get("window")

export default function RecipeDetailScreen() {
  const router = useRouter()
  const { id, name } = useLocalSearchParams()
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadRecipe()
  }, [id])

  const loadRecipe = async () => {
    try {
      setLoading(true)
      if (id) {
        const recipeData = await recipeApi.getRecipeById(id as string)
        setRecipe(recipeData)
      } else {
        // Load a random recipe if no ID provided
        const randomRecipes = await recipeApi.getRandomRecipes(1)
        setRecipe(randomRecipes[0] || null)
      }
    } catch (error) {
      console.error("Error loading recipe:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#ff6b35" />
        <Text style={styles.loadingText}>Loading recipe...</Text>
      </View>
    )
  }

  if (!recipe) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Recipe not found</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    )
  }

  const ingredients = recipeApi.getIngredients(recipe)

  return (
    <View style={styles.container}>
      {/* Hero Image Section */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: recipe.strMealThumb }} style={styles.heroImage} resizeMode="cover" />
        <SafeAreaView style={styles.headerOverlay}>
          <View style={styles.headerContent}>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <Text style={styles.backIcon}>←</Text>
            </TouchableOpacity>
            <View style={styles.headerActions}>
              <TouchableOpacity style={styles.actionButton} onPress={() => router.push("/share")}>
                <Text style={styles.actionIcon}>↗</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton} onPress={() => router.push("/cart")}>
                <Text style={styles.actionIcon}>♡</Text>
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </View>

      {/* Content Section */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.recipeInfo}>
          <Text style={styles.category}>{recipe.strCategory}</Text>
          <Text style={styles.title}>{recipe.strMeal}</Text>

          {/* Stats */}
          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={styles.statIcon}>⏱</Text>
              <Text style={styles.statText}>30 min</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statIcon}>👥</Text>
              <Text style={styles.statText}>4 serves</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statIcon}>🔥</Text>
              <Text style={styles.statText}>456 cal</Text>
            </View>
          </View>

          {/* Tags */}
          <View style={styles.tags}>
            <TouchableOpacity style={styles.tag}>
              <Text style={styles.tagText}>{recipe.strArea}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tag}>
              <Text style={styles.tagText}>{recipe.strCategory}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tag}>
              <Text style={styles.tagText}>{ingredients.length} Ingredients</Text>
            </TouchableOpacity>
            {recipe.strTags && (
              <TouchableOpacity style={styles.tag}>
                <Text style={styles.tagText}>{recipe.strTags.split(",")[0]}</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Description */}
          <Text style={styles.description}>{recipe.strInstructions.substring(0, 150)}...</Text>

          {/* Ingredients */}
          <View style={styles.ingredientsSection}>
            <Text style={styles.sectionTitle}>Ingredients ({ingredients.length})</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.ingredientsScroll}>
              <View style={styles.ingredientsList}>
                {ingredients.slice(0, 8).map((ingredient, index) => (
                  <TouchableOpacity key={index} style={styles.ingredient} onPress={() => router.push("/food-manager")}>
                    <View style={styles.ingredientIcon}>
                      <Text style={styles.ingredientEmoji}>{getIngredientEmoji(ingredient.ingredient)}</Text>
                    </View>
                    <Text style={styles.ingredientName} numberOfLines={2}>
                      {ingredient.ingredient}
                    </Text>
                    <Text style={styles.ingredientMeasure} numberOfLines={1}>
                      {ingredient.measure}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>

          {/* Instructions */}
          <View style={styles.instructionsSection}>
            <Text style={styles.sectionTitle}>Let's make it step by step</Text>

            {/* Video Thumbnail */}
            {recipe.strYoutube && (
              <TouchableOpacity style={styles.videoThumbnail}>
                <Image source={{ uri: recipe.strMealThumb }} style={styles.videoImage} />
                <View style={styles.playButton}>
                  <Text style={styles.playIcon}>▶</Text>
                </View>
                <Text style={styles.videoLabel}>Watch Video Tutorial</Text>
              </TouchableOpacity>
            )}

            <Text style={styles.instructionText}>{recipe.strInstructions}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Button */}
      <View style={styles.bottomAction}>
        <TouchableOpacity style={styles.startButton} onPress={() => router.push("/cooking-timer")}>
          <Text style={styles.startButtonText}>Start Cooking</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

// Helper function to get emoji for ingredients
function getIngredientEmoji(ingredient: string): string {
  const ingredientLower = ingredient.toLowerCase()

  if (ingredientLower.includes("chicken")) return "🍗"
  if (ingredientLower.includes("beef") || ingredientLower.includes("meat")) return "🥩"
  if (ingredientLower.includes("pork")) return "🥓"
  if (ingredientLower.includes("fish") || ingredientLower.includes("salmon")) return "🐟"
  if (ingredientLower.includes("prawn") || ingredientLower.includes("shrimp")) return "🍤"
  if (ingredientLower.includes("egg")) return "🥚"
  if (ingredientLower.includes("milk") || ingredientLower.includes("cream")) return "🥛"
  if (ingredientLower.includes("cheese")) return "🧀"
  if (ingredientLower.includes("tomato")) return "🍅"
  if (ingredientLower.includes("onion")) return "🧅"
  if (ingredientLower.includes("garlic")) return "🧄"
  if (ingredientLower.includes("carrot")) return "🥕"
  if (ingredientLower.includes("potato")) return "🥔"
  if (ingredientLower.includes("pepper") || ingredientLower.includes("bell")) return "🫑"
  if (ingredientLower.includes("mushroom")) return "🍄"
  if (ingredientLower.includes("corn")) return "🌽"
  if (ingredientLower.includes("rice")) return "🍚"
  if (ingredientLower.includes("noodle") || ingredientLower.includes("pasta")) return "🍜"
  if (ingredientLower.includes("bread")) return "🍞"
  if (ingredientLower.includes("flour")) return "🌾"
  if (ingredientLower.includes("oil") || ingredientLower.includes("olive")) return "🫒"
  if (ingredientLower.includes("butter")) return "🧈"
  if (ingredientLower.includes("salt")) return "🧂"
  if (ingredientLower.includes("sugar")) return "🍯"
  if (ingredientLower.includes("lemon") || ingredientLower.includes("lime")) return "🍋"
  if (ingredientLower.includes("apple")) return "🍎"
  if (ingredientLower.includes("banana")) return "🍌"
  if (ingredientLower.includes("orange")) return "🍊"
  if (ingredientLower.includes("coconut")) return "🥥"
  if (ingredientLower.includes("wine") || ingredientLower.includes("alcohol")) return "🍷"
  if (ingredientLower.includes("water")) return "💧"

  return "🥄" // Default utensil emoji
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#666",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    paddingHorizontal: 20,
  },
  errorText: {
    fontSize: 18,
    color: "#666",
    marginBottom: 20,
  },
  imageContainer: {
    height: height * 0.35,
    position: "relative",
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  headerOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  backIcon: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  backButtonText: {
    color: "#ff6b35",
    fontSize: 16,
    fontWeight: "600",
  },
  headerActions: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    width: 40,
    height: 40,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  actionIcon: {
    fontSize: 16,
    color: "#333",
  },
  content: {
    flex: 1,
  },
  recipeInfo: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 100,
  },
  category: {
    fontSize: 14,
    color: "#ff6b35",
    fontWeight: "600",
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
    lineHeight: 34,
  },
  stats: {
    flexDirection: "row",
    gap: 24,
    marginBottom: 20,
  },
  stat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statIcon: {
    fontSize: 16,
  },
  statText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 20,
  },
  tag: {
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tagText: {
    fontSize: 12,
    color: "#666",
  },
  description: {
    fontSize: 14,
    color: "#666",
    lineHeight: 22,
    marginBottom: 24,
  },
  ingredientsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  ingredientsScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  ingredientsList: {
    flexDirection: "row",
    gap: 12,
    paddingRight: 20,
  },
  ingredient: {
    alignItems: "center",
    width: 70,
  },
  ingredientIcon: {
    width: 50,
    height: 50,
    backgroundColor: "#fff7ed",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  ingredientEmoji: {
    fontSize: 20,
  },
  ingredientName: {
    fontSize: 10,
    color: "#333",
    textAlign: "center",
    fontWeight: "500",
    marginBottom: 2,
  },
  ingredientMeasure: {
    fontSize: 8,
    color: "#999",
    textAlign: "center",
  },
  instructionsSection: {
    marginBottom: 24,
  },
  videoThumbnail: {
    position: "relative",
    marginBottom: 16,
    borderRadius: 12,
    overflow: "hidden",
  },
  videoImage: {
    width: "100%",
    height: 180,
  },
  playButton: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [{ translateX: -25 }, { translateY: -25 }],
    width: 50,
    height: 50,
    backgroundColor: "rgba(0,0,0,0.7)",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  playIcon: {
    fontSize: 18,
    color: "white",
    marginLeft: 3,
  },
  videoLabel: {
    position: "absolute",
    bottom: 12,
    left: 12,
    color: "white",
    fontSize: 14,
    fontWeight: "600",
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  instructionText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 22,
  },
  bottomAction: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "white",
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: 30,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  startButton: {
    backgroundColor: "#ff6b35",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  startButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
})

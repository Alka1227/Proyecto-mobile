"use client"

import { useRouter } from "expo-router"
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

const { width } = Dimensions.get("window")

export default function RecipeListScreen() {
  const router = useRouter()
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadRecipes()
  }, [])

  const loadRecipes = async () => {
    try {
      setLoading(true)
      const randomRecipes = await recipeApi.getRandomRecipes(10)
      setRecipes(randomRecipes)
    } catch (error) {
      console.error("Error loading recipes:", error)
    } finally {
      setLoading(false)
    }
  }

  const navigateToDetail = (recipe: Recipe) => {
    router.push({
      pathname: "/recipe-detail",
      params: {
        id: recipe.idMeal,
        name: recipe.strMeal,
      },
    })
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#ff6b35" />
          <Text style={styles.loadingText}>Loading recipes...</Text>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Popular Recipes</Text>
        <TouchableOpacity style={styles.refreshButton} onPress={loadRecipes}>
          <Text style={styles.refreshIcon}>🔄</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.recipesList}>
          {recipes.map((recipe) => (
            <TouchableOpacity key={recipe.idMeal} style={styles.recipe} onPress={() => navigateToDetail(recipe)}>
              <Image source={{ uri: recipe.strMealThumb }} style={styles.recipeImage} />
              <View style={styles.recipeInfo}>
                <Text style={styles.recipeName} numberOfLines={2}>
                  {recipe.strMeal}
                </Text>
                <View style={styles.recipeDetails}>
                  <Text style={styles.category}>{recipe.strCategory}</Text>
                  <Text style={styles.separator}>•</Text>
                  <Text style={styles.area}>{recipe.strArea}</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.viewButton} onPress={() => navigateToDetail(recipe)}>
                <Text style={styles.viewButtonText}>View Recipe</Text>
              </TouchableOpacity>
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
    backgroundColor: "white",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#666",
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
  refreshButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  refreshIcon: {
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
  recipe: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    padding: 12,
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
  category: {
    fontSize: 12,
    color: "#ff6b35",
    fontWeight: "500",
  },
  separator: {
    fontSize: 12,
    color: "#6b7280",
  },
  area: {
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

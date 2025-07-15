"use client"

import { useLocalSearchParams, useRouter } from "expo-router"
import { useEffect, useState } from "react"
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import MainBottomNavigation from "../components/MainBottomNavigation"
import { useSavedRecipes } from "../contexts/SavedRecipesContext"

const { width, height } = Dimensions.get("window")

interface Recipe {
  id: string
  name: string
  image: string
  time: string
  servings: number
  rating: number
  category: string
  ingredients: string[]
  instructions: string[]
  description: string
}

export default function RecipeDetailScreen() {
  const router = useRouter()
  const { id, name } = useLocalSearchParams()
  const { savedRecipes, addRecipe, removeRecipe, isRecipeSaved } = useSavedRecipes()
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [loading, setLoading] = useState(true)

  const recipeId = Array.isArray(id) ? id[0] : id || ""
  const recipeName = Array.isArray(name) ? name[0] : name || ""

  // Function to get ingredients based on category
  const getIngredientForCategory = (category: string): string[] => {
    const categoryIngredients: { [key: string]: string[] } = {
      Italian: [
        "2 cups pasta",
        "1 cup tomato sauce",
        "1/2 cup parmesan cheese",
        "2 cloves garlic",
        "2 tbsp olive oil",
        "Fresh basil leaves",
        "Salt and pepper",
      ],
      Mexican: [
        "2 cups rice",
        "1 can black beans",
        "1 bell pepper",
        "1 onion",
        "2 tsp cumin",
        "1 tsp chili powder",
        "Cilantro",
        "Lime juice",
      ],
      Asian: [
        "2 cups jasmine rice",
        "1 lb chicken breast",
        "2 tbsp soy sauce",
        "1 tbsp sesame oil",
        "2 cloves garlic",
        "1 inch ginger",
        "Green onions",
        "Sesame seeds",
      ],
      Dessert: [
        "2 cups flour",
        "1 cup sugar",
        "1/2 cup butter",
        "2 eggs",
        "1 tsp vanilla extract",
        "1 tsp baking powder",
        "1/2 cup milk",
        "Chocolate chips",
      ],
      American: [
        "1 lb ground beef",
        "4 burger buns",
        "2 tomatoes",
        "1 onion",
        "Lettuce leaves",
        "Cheese slices",
        "Pickles",
        "Ketchup and mustard",
      ],
      Indian: [
        "2 cups basmati rice",
        "1 lb chicken",
        "1 cup yogurt",
        "2 tsp garam masala",
        "1 tsp turmeric",
        "2 onions",
        "Ginger-garlic paste",
        "Cilantro",
      ],
      Chinese: [
        "2 cups jasmine rice",
        "1 lb pork",
        "2 tbsp soy sauce",
        "1 tbsp oyster sauce",
        "2 cloves garlic",
        "1 inch ginger",
        "Green onions",
        "Sesame oil",
      ],
      Thai: [
        "2 cups jasmine rice",
        "1 can coconut milk",
        "2 tbsp red curry paste",
        "1 lb chicken",
        "Thai basil",
        "Fish sauce",
        "Lime leaves",
        "Chili peppers",
      ],
      French: [
        "1 lb beef",
        "2 cups red wine",
        "2 onions",
        "3 carrots",
        "2 tbsp butter",
        "Fresh thyme",
        "Bay leaves",
        "Mushrooms",
      ],
      Mediterranean: [
        "2 cups couscous",
        "1/2 cup olive oil",
        "2 tomatoes",
        "1 cucumber",
        "Feta cheese",
        "Olives",
        "Fresh herbs",
        "Lemon juice",
      ],
    }
    return (
      categoryIngredients[category] || ["2 cups main ingredient", "1 cup sauce", "Seasonings to taste", "Fresh herbs"]
    )
  }

  // Function to get instructions based on category
  const getInstructionsForCategory = (category: string): string[] => {
    const categoryInstructions: { [key: string]: string[] } = {
      Italian: [
        "Bring a large pot of salted water to boil",
        "Cook pasta according to package directions",
        "Heat olive oil in a large pan and sauté garlic",
        "Add tomato sauce and simmer for 10 minutes",
        "Drain pasta and toss with sauce",
        "Serve with parmesan cheese and fresh basil",
      ],
      Mexican: [
        "Cook rice according to package directions",
        "Heat oil in a large pan",
        "Sauté onion and bell pepper until soft",
        "Add beans, cumin, and chili powder",
        "Simmer for 15 minutes",
        "Serve over rice with cilantro and lime",
      ],
      Asian: [
        "Cook rice according to package directions",
        "Marinate chicken in soy sauce and sesame oil",
        "Heat oil in a wok or large pan",
        "Stir-fry chicken until cooked through",
        "Add garlic and ginger, cook for 1 minute",
        "Serve over rice with green onions and sesame seeds",
      ],
      Dessert: [
        "Preheat oven to 350°F (175°C)",
        "Cream butter and sugar until light and fluffy",
        "Beat in eggs and vanilla extract",
        "Mix in flour and baking powder alternately with milk",
        "Fold in chocolate chips if using",
        "Bake for 25-30 minutes until golden brown",
      ],
    }
    return (
      categoryInstructions[category] || [
        "Prepare all ingredients",
        "Follow cooking method for this type of dish",
        "Season to taste",
        "Cook until done",
        "Serve hot and enjoy",
      ]
    )
  }

  // Function to create recipe from saved recipe
  const createRecipeFromSaved = (savedRecipe: any): Recipe => {
    return {
      id: savedRecipe.id,
      name: savedRecipe.name,
      image: savedRecipe.image,
      time: savedRecipe.time,
      servings: 4,
      rating: savedRecipe.rating,
      category: savedRecipe.category,
      ingredients: getIngredientForCategory(savedRecipe.category),
      instructions: getInstructionsForCategory(savedRecipe.category),
      description: `Delicious ${savedRecipe.category.toLowerCase()} recipe that's perfect for any occasion. This ${savedRecipe.name.toLowerCase()} is easy to make and full of flavor.`,
    }
  }

  useEffect(() => {
    const loadRecipe = async () => {
      try {
        setLoading(true)

        // First check if this is a saved recipe
        const savedRecipe = savedRecipes.find((r) => r.id === recipeId)
        if (savedRecipe) {
          setRecipe(createRecipeFromSaved(savedRecipe))
          setLoading(false)
          return
        }

        // Try to fetch from API (this would be your actual API call)
        // For now, we'll create a mock recipe based on the ID and name
        const mockRecipe: Recipe = {
          id: recipeId,
          name: recipeName || "Delicious Recipe",
          image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
          time: "30 min",
          servings: 4,
          rating: 4.5,
          category: "International",
          ingredients: [
            "2 cups main ingredient",
            "1 cup sauce or broth",
            "1 onion, diced",
            "2 cloves garlic, minced",
            "2 tbsp cooking oil",
            "Salt and pepper to taste",
            "Fresh herbs for garnish",
          ],
          instructions: [
            "Prepare all ingredients by washing and chopping as needed",
            "Heat oil in a large pan over medium heat",
            "Add onion and garlic, cook until fragrant",
            "Add main ingredients and cook according to recipe",
            "Season with salt and pepper",
            "Serve hot with fresh herbs",
          ],
          description: "A delicious and easy-to-make recipe that's perfect for any occasion.",
        }

        setRecipe(mockRecipe)
      } catch (error) {
        console.error("Error loading recipe:", error)
      } finally {
        setLoading(false)
      }
    }

    if (recipeId) {
      loadRecipe()
    }
  }, [recipeId, recipeName, savedRecipes])

  const handleSaveRecipe = () => {
    if (!recipe) return

    if (isRecipeSaved(recipe.id)) {
      removeRecipe(recipe.id)
    } else {
      addRecipe({
        id: recipe.id,
        name: recipe.name,
        category: recipe.category,
        image: recipe.image,
        time: recipe.time,
        rating: recipe.rating,
      })
    }
  }

  if (loading) {
    return (
      <View style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading recipe...</Text>
          </View>
        </SafeAreaView>
      </View>
    )
  }

  if (!recipe) {
    return (
      <View style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>Recipe not found</Text>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <Text style={styles.backButtonText}>Go Back</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerButton} onPress={() => router.back()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton} onPress={() => router.push("/food-manager")}>
            <Text style={styles.shareIcon}>↗</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Recipe Image */}
          <View style={styles.imageContainer}>
            <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
            <View style={styles.imageOverlay}>
              <TouchableOpacity style={styles.favoriteButton} onPress={handleSaveRecipe}>
                <Text style={[styles.heartIcon, isRecipeSaved(recipe.id) && styles.heartIconSaved]}>
                  {isRecipeSaved(recipe.id) ? "♥" : "♡"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Recipe Info */}
          <View style={styles.recipeInfo}>
            <View style={styles.categoryTag}>
              <Text style={styles.categoryTagText}>{recipe.category}</Text>
            </View>
            <Text style={styles.recipeName}>{recipe.name}</Text>
            <Text style={styles.recipeDescription}>{recipe.description}</Text>

            {/* Recipe Stats */}
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statIcon}>🕐</Text>
                <Text style={styles.statText}>{recipe.time}</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statIcon}>👥</Text>
                <Text style={styles.statText}>{recipe.servings} servings</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statIcon}>⭐</Text>
                <Text style={styles.statText}>{recipe.rating}</Text>
              </View>
            </View>

            {/* Ingredients */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Ingredients</Text>
              {recipe.ingredients.map((ingredient, index) => (
                <View key={index} style={styles.ingredientItem}>
                  <Text style={styles.ingredientBullet}>•</Text>
                  <Text style={styles.ingredientText}>{ingredient}</Text>
                </View>
              ))}
            </View>

            {/* Instructions */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Instructions</Text>
              {recipe.instructions.map((instruction, index) => (
                <View key={index} style={styles.instructionItem}>
                  <View style={styles.instructionNumber}>
                    <Text style={styles.instructionNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.instructionText}>{instruction}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Extra space for bottom navigation */}
          <View style={styles.bottomSpace} />
        </ScrollView>

        <MainBottomNavigation activeTab="home" />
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
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    fontSize: 16,
    color: "#666",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  errorText: {
    fontSize: 18,
    color: "#333",
    fontWeight: "600",
  },
  backButton: {
    backgroundColor: "#ff6b35",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  backButtonText: {
    color: "white",
    fontWeight: "600",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 10,
  },
  headerButton: {
    width: 40,
    height: 40,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  backIcon: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  shareIcon: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  content: {
    flex: 1,
  },
  imageContainer: {
    position: "relative",
    height: 300,
    marginBottom: 20,
  },
  recipeImage: {
    width: "100%",
    height: "100%",
  },
  imageOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    padding: 20,
  },
  favoriteButton: {
    width: 50,
    height: 50,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  heartIcon: {
    fontSize: 24,
    color: "#ccc",
  },
  heartIconSaved: {
    color: "#ff6b35",
  },
  recipeInfo: {
    paddingHorizontal: 20,
  },
  categoryTag: {
    alignSelf: "flex-start",
    backgroundColor: "#fff7ed",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 12,
  },
  categoryTagText: {
    fontSize: 14,
    color: "#ff6b35",
    fontWeight: "600",
  },
  recipeName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
    lineHeight: 34,
  },
  recipeDescription: {
    fontSize: 16,
    color: "#666",
    lineHeight: 24,
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#f8f9fa",
    paddingVertical: 20,
    borderRadius: 16,
    marginBottom: 30,
  },
  statItem: {
    alignItems: "center",
    gap: 8,
  },
  statIcon: {
    fontSize: 24,
  },
  statText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  ingredientItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
    gap: 12,
  },
  ingredientBullet: {
    fontSize: 16,
    color: "#ff6b35",
    fontWeight: "bold",
    marginTop: 2,
  },
  ingredientText: {
    fontSize: 16,
    color: "#333",
    flex: 1,
    lineHeight: 24,
  },
  instructionItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 16,
    gap: 12,
  },
  instructionNumber: {
    width: 28,
    height: 28,
    backgroundColor: "#ff6b35",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 2,
  },
  instructionNumberText: {
    fontSize: 14,
    color: "white",
    fontWeight: "bold",
  },
  instructionText: {
    fontSize: 16,
    color: "#333",
    flex: 1,
    lineHeight: 24,
  },
  bottomSpace: {
    height: 100,
  },
})

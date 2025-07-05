"use client"

import { useRouter } from "expo-router"
import { useState } from "react"
import {
    ActivityIndicator,
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { recipeApi, type Category, type Recipe } from "../services/recipeApi"

const { width } = Dimensions.get("window")

export default function SearchScreen() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<Recipe[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const handleSearch = async () => {
    if (!searchQuery.trim()) return

    try {
      setLoading(true)
      const results = await recipeApi.searchRecipes(searchQuery)
      setSearchResults(results)
      setShowResults(true)
    } catch (error) {
      console.error("Error searching recipes:", error)
    } finally {
      setLoading(false)
    }
  }

  const loadCategories = async () => {
    try {
      const categoriesData = await recipeApi.getCategories()
      setCategories(categoriesData.slice(0, 6)) // Mostrar solo 6 categorías
    } catch (error) {
      console.error("Error loading categories:", error)
    }
  }

  const navigateToRecipe = (recipe: Recipe) => {
    router.push({
      pathname: "/recipe-detail",
      params: { id: recipe.idMeal, name: recipe.strMeal },
    })
  }

  const navigateToCategory = async (category: Category) => {
    try {
      setLoading(true)
      const recipes = await recipeApi.getRecipesByCategory(category.strCategory)
      setSearchResults(recipes)
      setShowResults(true)
    } catch (error) {
      console.error("Error loading category recipes:", error)
    } finally {
      setLoading(false)
    }
  }

  // Cargar categorías al montar el componente
  useState(() => {
    loadCategories()
  })

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Buscar Recetas</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.searchContainer}>
          <View style={styles.searchInput}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              placeholder="Buscar recetas, ingredientes..."
              style={styles.input}
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={handleSearch}
            />
          </View>
          <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
            <Text style={styles.searchButtonText}>Buscar</Text>
          </TouchableOpacity>
        </View>

        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#ff6b35" />
            <Text style={styles.loadingText}>Buscando...</Text>
          </View>
        )}

        <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {!showResults && !loading && (
            <>
              <View style={styles.categoriesSection}>
                <Text style={styles.sectionTitle}>Categorías Populares</Text>
                <View style={styles.categoriesGrid}>
                  {categories.map((category) => (
                    <TouchableOpacity
                      key={category.idCategory}
                      style={styles.categoryItem}
                      onPress={() => navigateToCategory(category)}
                    >
                      <Image source={{ uri: category.strCategoryThumb }} style={styles.categoryImage} />
                      <Text style={styles.categoryText}>{category.strCategory}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.quickActions}>
                <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
                <TouchableOpacity style={styles.actionButton} onPress={() => router.push("/recipe-list")}>
                  <Text style={styles.actionIcon}>🎲</Text>
                  <Text style={styles.actionText}>Recetas Aleatorias</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton} onPress={() => router.push("../food-manager")}>
                  <Text style={styles.actionIcon}>🥘</Text>
                  <Text style={styles.actionText}>Mis Ingredientes</Text>
                </TouchableOpacity>
              </View>
            </>
          )}

          {showResults && !loading && (
            <View style={styles.resultsSection}>
              <View style={styles.resultsHeader}>
                <Text style={styles.sectionTitle}>Resultados ({searchResults.length})</Text>
                <TouchableOpacity onPress={() => setShowResults(false)}>
                  <Text style={styles.clearText}>Limpiar</Text>
                </TouchableOpacity>
              </View>

              {searchResults.length === 0 ? (
                <View style={styles.noResults}>
                  <Text style={styles.noResultsText}>No se encontraron recetas</Text>
                  <Text style={styles.noResultsSubtext}>Intenta con otros términos de búsqueda</Text>
                </View>
              ) : (
                <View style={styles.resultsList}>
                  {searchResults.map((recipe) => (
                    <TouchableOpacity
                      key={recipe.idMeal}
                      style={styles.resultItem}
                      onPress={() => navigateToRecipe(recipe)}
                    >
                      <Image source={{ uri: recipe.strMealThumb }} style={styles.resultImage} />
                      <View style={styles.resultInfo}>
                        <Text style={styles.resultName} numberOfLines={2}>
                          {recipe.strMeal}
                        </Text>
                        <Text style={styles.resultCategory}>{recipe.strCategory}</Text>
                        <Text style={styles.resultArea}>{recipe.strArea}</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  header: {
    flexDirection: "row",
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
    marginLeft: 16,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  searchContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: "#ff6b35",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: "center",
  },
  searchButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
  loadingContainer: {
    alignItems: "center",
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: "#666",
  },
  scrollContent: {
    flex: 1,
  },
  categoriesSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  categoryItem: {
    width: (width - 60) / 3,
    alignItems: "center",
  },
  categoryImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 12,
    color: "#333",
    textAlign: "center",
    fontWeight: "500",
  },
  quickActions: {
    marginBottom: 30,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  actionIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  actionText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  resultsSection: {
    paddingBottom: 40,
  },
  resultsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  clearText: {
    fontSize: 14,
    color: "#ff6b35",
    fontWeight: "600",
  },
  noResults: {
    alignItems: "center",
    paddingVertical: 40,
  },
  noResultsText: {
    fontSize: 18,
    color: "#666",
    marginBottom: 8,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: "#999",
  },
  resultsList: {
    gap: 12,
  },
  resultItem: {
    flexDirection: "row",
    backgroundColor: "#f9fafb",
    padding: 12,
    borderRadius: 12,
    gap: 12,
  },
  resultImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  resultInfo: {
    flex: 1,
    justifyContent: "center",
  },
  resultName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  resultCategory: {
    fontSize: 12,
    color: "#ff6b35",
    marginBottom: 2,
  },
  resultArea: {
    fontSize: 12,
    color: "#666",
  },
})

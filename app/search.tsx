"use client"

import { Ionicons } from "@expo/vector-icons"
import { useRouter } from "expo-router"
import { useEffect, useState } from "react"
import {
  ActivityIndicator,
  Dimensions,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import MainBottomNavigation from "../components/MainBottomNavigation"
import type { Recipe } from "../services/recipeApi"
import { recipeApi } from "../services/recipeApi"

const { width, height } = Dimensions.get("window")

export default function SearchScreen() {
  const router = useRouter()
  const [sidebarVisible, setSidebarVisible] = useState(false)
  const [searchQuery, setSearchQuery] = useState("Chicken")
  const [searchResults, setSearchResults] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(false)
  const [showFilter, setShowFilter] = useState(false)
  const [timeToCook, setTimeToCook] = useState(58)
  const [selectedCuisine, setSelectedCuisine] = useState("Chinese")
  const [subIngredient, setSubIngredient] = useState("Onion")
  const [selectedTags, setSelectedTags] = useState(["potato", "mushroom", "tomato"])

  // Mock search results that match the image
  const mockResults = [
    {
      idMeal: "1",
      strMeal: "Fried Crispy Chicken with sausage",
      strMealThumb: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=400&fit=crop",
      strCategory: "Chicken",
      strArea: "American",
      strInstructions: "Delicious fried chicken with sausage",
      time: "25 min",
      rating: "4.5",
      weight: "2 kg",
    },
    {
      idMeal: "2",
      strMeal: "Chicken with Fried Potatoes Wedges",
      strMealThumb: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&h=400&fit=crop",
      strCategory: "Chicken",
      strArea: "American",
      strInstructions: "Chicken served with crispy potato wedges",
      time: "35 min",
      rating: "4.3",
      weight: "1 kg",
    },
    {
      idMeal: "3",
      strMeal: "Crispy Buffalo Chicken Wings",
      strMealThumb: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&h=400&fit=crop",
      strCategory: "Chicken",
      strArea: "American",
      strInstructions: "Spicy buffalo chicken wings",
      time: "30 min",
      rating: "4.7",
      weight: "800g",
    },
    {
      idMeal: "4",
      strMeal: "Chicken with Spicy Noodles",
      strMealThumb: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=400&fit=crop",
      strCategory: "Chicken",
      strArea: "Asian",
      strInstructions: "Spicy chicken noodle dish",
      time: "20 min",
      rating: "4.6",
      weight: "600g",
    },
  ]

  const handleSearch = async () => {
    setLoading(true)
    try {
      let results: any[] = []

      // First get recipes based on search query
      if (searchQuery.trim()) {
        const apiResults = await recipeApi.searchRecipes(searchQuery)
        if (apiResults && apiResults.length > 0) {
          results = apiResults.map((recipe) => ({
            idMeal: recipe.idMeal,
            strMeal: recipe.strMeal,
            strMealThumb: recipe.strMealThumb,
            strCategory: recipe.strCategory,
            strArea: recipe.strArea,
            strInstructions: recipe.strInstructions,
            time: "25 min",
            rating: "4.5",
            weight: "1 kg",
          }))
        } else {
          results = generateSearchResults(searchQuery)
        }
      } else {
        // If no search query, get random recipes
        const randomRecipes = await recipeApi.getRandomRecipes(10)
        results = randomRecipes.map((recipe) => ({
          idMeal: recipe.idMeal,
          strMeal: recipe.strMeal,
          strMealThumb: recipe.strMealThumb,
          strCategory: recipe.strCategory,
          strArea: recipe.strArea,
          strInstructions: recipe.strInstructions,
          time: "25 min",
          rating: "4.5",
          weight: "1 kg",
        }))
      }

      // Apply filters
      let filteredResults = results

      // Filter by cuisine
      if (selectedCuisine !== "Chinese") {
        filteredResults = filteredResults.filter(
          (recipe) =>
            recipe.strArea?.toLowerCase().includes(selectedCuisine.toLowerCase()) ||
            recipe.strCategory?.toLowerCase().includes(selectedCuisine.toLowerCase()),
        )
      }

      // Filter by time (simulate time filtering)
      filteredResults = filteredResults.filter((recipe) => {
        const recipeTime = Number.parseInt(recipe.time) || 25
        return recipeTime <= timeToCook
      })

      // Filter by ingredients
      if (selectedTags.length > 0) {
        filteredResults = filteredResults.filter((recipe) => {
          const recipeName = recipe.strMeal.toLowerCase()
          const recipeInstructions = recipe.strInstructions?.toLowerCase() || ""

          return selectedTags.some(
            (tag) => recipeName.includes(tag.toLowerCase()) || recipeInstructions.includes(tag.toLowerCase()),
          )
        })
      }

      // If no results after filtering, show a message
      if (filteredResults.length === 0 && results.length > 0) {
        // Create a "no results" placeholder
        filteredResults = [
          {
            idMeal: "no-results",
            strMeal: "No recipes match your filters",
            strMealThumb: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=400&fit=crop",
            strCategory: "Try adjusting your filters",
            strArea: "",
            strInstructions: "Try changing your cuisine, time, or ingredient filters",
            time: "0 min",
            rating: "0",
            weight: "0g",
          },
        ]
      }

      setSearchResults(filteredResults)
    } catch (error) {
      console.error("Search error:", error)
      const searchSpecificResults = generateSearchResults(searchQuery)
      setSearchResults(searchSpecificResults)
    } finally {
      setLoading(false)
    }
  }

  // Add this helper function to generate search-specific results
  const generateSearchResults = (query: string) => {
    const queryLower = query.toLowerCase()

    if (queryLower.includes("fish")) {
      return [
        {
          idMeal: "fish1",
          strMeal: "Grilled Salmon with Herbs",
          strMealThumb: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=400&fit=crop",
          strCategory: "Seafood",
          strArea: "Mediterranean",
          strInstructions: "Fresh grilled salmon with herbs",
          time: "20 min",
          rating: "4.7",
          weight: "500g",
        },
        {
          idMeal: "fish2",
          strMeal: "Fish and Chips",
          strMealThumb: "https://images.unsplash.com/photo-1544982503-9f984c14501a?w=400&h=400&fit=crop",
          strCategory: "Seafood",
          strArea: "British",
          strInstructions: "Classic fish and chips",
          time: "30 min",
          rating: "4.4",
          weight: "600g",
        },
        {
          idMeal: "fish3",
          strMeal: "Tuna Sashimi",
          strMealThumb: "https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=400&h=400&fit=crop",
          strCategory: "Seafood",
          strArea: "Japanese",
          strInstructions: "Fresh tuna sashimi",
          time: "10 min",
          rating: "4.8",
          weight: "200g",
        },
      ]
    }

    if (queryLower.includes("potato")) {
      return [
        {
          idMeal: "potato1",
          strMeal: "Loaded Baked Potato",
          strMealThumb: "https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=400&h=400&fit=crop",
          strCategory: "Vegetarian",
          strArea: "American",
          strInstructions: "Baked potato with toppings",
          time: "45 min",
          rating: "4.3",
          weight: "400g",
        },
        {
          idMeal: "potato2",
          strMeal: "Potato Gnocchi",
          strMealThumb: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=400&fit=crop",
          strCategory: "Pasta",
          strArea: "Italian",
          strInstructions: "Homemade potato gnocchi",
          time: "60 min",
          rating: "4.6",
          weight: "300g",
        },
        {
          idMeal: "potato3",
          strMeal: "Crispy Potato Wedges",
          strMealThumb: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&h=400&fit=crop",
          strCategory: "Side",
          strArea: "American",
          strInstructions: "Crispy seasoned potato wedges",
          time: "35 min",
          rating: "4.5",
          weight: "500g",
        },
      ]
    }

    if (queryLower.includes("pasta")) {
      return [
        {
          idMeal: "pasta1",
          strMeal: "Spaghetti Carbonara",
          strMealThumb: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=400&fit=crop",
          strCategory: "Pasta",
          strArea: "Italian",
          strInstructions: "Classic carbonara with eggs and bacon",
          time: "25 min",
          rating: "4.7",
          weight: "350g",
        },
        {
          idMeal: "pasta2",
          strMeal: "Penne Arrabbiata",
          strMealThumb: "https://images.unsplash.com/photo-1572441713132-51c75654db73?w=400&h=400&fit=crop",
          strCategory: "Pasta",
          strArea: "Italian",
          strInstructions: "Spicy tomato pasta",
          time: "20 min",
          rating: "4.4",
          weight: "300g",
        },
      ]
    }

    if (queryLower.includes("beef")) {
      return [
        {
          idMeal: "beef1",
          strMeal: "Beef Steak with Vegetables",
          strMealThumb: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=400&fit=crop",
          strCategory: "Beef",
          strArea: "American",
          strInstructions: "Grilled beef steak with vegetables",
          time: "30 min",
          rating: "4.8",
          weight: "600g",
        },
        {
          idMeal: "beef2",
          strMeal: "Beef Tacos",
          strMealThumb: "https://images.unsplash.com/photo-1565299585323-38174c4a6c7b?w=400&h=400&fit=crop",
          strCategory: "Mexican",
          strArea: "Mexican",
          strInstructions: "Spicy beef tacos",
          time: "25 min",
          rating: "4.6",
          weight: "400g",
        },
      ]
    }

    // Default fallback for any other search
    return [
      {
        idMeal: "search1",
        strMeal: `${query.charAt(0).toUpperCase() + query.slice(1)} Special`,
        strMealThumb: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=400&fit=crop",
        strCategory: "Special",
        strArea: "International",
        strInstructions: `Delicious ${query} recipe`,
        time: "30 min",
        rating: "4.5",
        weight: "500g",
      },
    ]
  }

  const removeTag = (tagToRemove: string) => {
    setSelectedTags(selectedTags.filter((tag) => tag !== tagToRemove))
  }

  const navigateToRecipe = (recipe: any) => {
    router.push({
      pathname: "/recipe-detail",
      params: { id: recipe.idMeal, name: recipe.strMeal },
    })
  }

  // Replace the useState hook with useEffect
  useEffect(() => {
    handleSearch()
  }, []) // This will run when component mounts

  // Also add this useEffect to search when query changes
  useEffect(() => {
    if (searchQuery.trim()) {
      const timeoutId = setTimeout(() => {
        handleSearch()
      }, 500) // Debounce search by 500ms

      return () => clearTimeout(timeoutId)
    }
  }, [searchQuery])

  const getCuisineSpecificResults = (cuisine: string) => {
    const cuisineMap: { [key: string]: any[] } = {
      Chinese: [
        {
          idMeal: "chinese1",
          strMeal: "Sweet and Sour Chicken",
          strMealThumb: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=400&fit=crop",
          strCategory: "Chinese",
          strArea: "Chinese",
          strInstructions: "Delicious sweet and sour chicken",
          time: "30 min",
          rating: "4.6",
          weight: "500g",
        },
        {
          idMeal: "chinese2",
          strMeal: "Kung Pao Chicken",
          strMealThumb: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=400&fit=crop",
          strCategory: "Chinese",
          strArea: "Chinese",
          strInstructions: "Spicy kung pao chicken with peanuts",
          time: "25 min",
          rating: "4.7",
          weight: "400g",
        },
      ],
      Italian: [
        {
          idMeal: "italian1",
          strMeal: "Spaghetti Carbonara",
          strMealThumb: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=400&fit=crop",
          strCategory: "Pasta",
          strArea: "Italian",
          strInstructions: "Classic carbonara with eggs and bacon",
          time: "20 min",
          rating: "4.8",
          weight: "350g",
        },
      ],
      Mexican: [
        {
          idMeal: "mexican1",
          strMeal: "Chicken Tacos",
          strMealThumb: "https://images.unsplash.com/photo-1565299585323-38174c4a6c7b?w=400&h=400&fit=crop",
          strCategory: "Mexican",
          strArea: "Mexican",
          strInstructions: "Spicy chicken tacos with fresh salsa",
          time: "20 min",
          rating: "4.5",
          weight: "300g",
        },
      ],
    }

    return cuisineMap[cuisine] || []
  }

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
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

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => setSidebarVisible(true)}>
            <Ionicons name="menu" size={24} color="#666" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Search filter</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchInput}>
            <TextInput
              placeholder="Search recipes..."
              style={styles.input}
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={handleSearch}
            />
            <Text style={styles.searchIcon}>🔍</Text>
          </View>
          <TouchableOpacity style={styles.filterButton} onPress={() => setShowFilter(true)}>
            <Text style={styles.filterIcon}>⚡</Text>
          </TouchableOpacity>
        </View>

        {/* Results */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#ff6b35" />
            </View>
          ) : (
            <View style={styles.resultsList}>
              {searchResults.map((recipe, index) => (
                <TouchableOpacity key={index} style={styles.resultItem} onPress={() => navigateToRecipe(recipe)}>
                  <Image source={{ uri: recipe.strMealThumb }} style={styles.resultImage} />
                  <View style={styles.resultInfo}>
                    <Text style={styles.resultName}>{recipe.strMeal}</Text>
                    <View style={styles.resultDetails}>
                      <Text style={styles.resultTime}>⏱ {recipe.time}</Text>
                      <Text style={styles.resultWeight}>⚖️ {recipe.weight}</Text>
                    </View>
                  </View>
                  <View style={styles.resultActions}>
                    <TouchableOpacity style={styles.shareButton}>
                      <Text style={styles.shareIcon}>↗</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.favoriteButton}>
                      <Text style={styles.favoriteIcon}>♡</Text>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <View style={styles.bottomSpace} />
        </ScrollView>

        {/* Filter Modal */}
        <Modal visible={showFilter} animationType="slide" presentationStyle="pageSheet">
          <SafeAreaView style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <TouchableOpacity style={styles.closeButton} onPress={() => setShowFilter(false)}>
                <Text style={styles.closeIcon}>×</Text>
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Search filter</Text>
              <View style={styles.placeholder} />
            </View>

            <ScrollView style={styles.modalContent}>
              {/* Search Input */}
              <View style={styles.modalSearchContainer}>
                <View style={styles.modalSearchInput}>
                  <TextInput
                    placeholder="Search recipes..."
                    style={styles.modalInput}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                  />
                  <Text style={styles.modalSearchIcon}>🔍</Text>
                </View>
                <TouchableOpacity style={styles.modalFilterButton}>
                  <Text style={styles.modalFilterIcon}>⚡</Text>
                </TouchableOpacity>
              </View>

              {/* Time to Cook */}
              <View style={styles.filterSection}>
                <View style={styles.filterHeader}>
                  <Text style={styles.filterTitle}>Time to cook</Text>
                  <Text style={styles.filterValue}>{timeToCook} min</Text>
                </View>
                <View style={styles.sliderContainer}>
                  <View style={styles.sliderTrack} />
                  <View style={[styles.sliderFill, { width: `${(timeToCook / 120) * 100}%` }]} />
                  <TouchableOpacity
                    style={[styles.sliderThumb, { left: `${(timeToCook / 120) * 100}%` }]}
                    onPress={() => {}}
                  />
                </View>
                {/* Time adjustment buttons */}
                <View style={styles.timeControls}>
                  <TouchableOpacity
                    style={styles.timeButton}
                    onPress={() => setTimeToCook(Math.max(5, timeToCook - 5))}
                  >
                    <Text style={styles.timeButtonText}>-5 min</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.timeButton}
                    onPress={() => setTimeToCook(Math.min(120, timeToCook + 5))}
                  >
                    <Text style={styles.timeButtonText}>+5 min</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Select Cuisine */}
              <View style={styles.filterSection}>
                <Text style={styles.filterTitle}>Select Cuisine</Text>
                <View style={styles.cuisineOptions}>
                  {["Chinese", "Italian", "Mexican", "Indian", "French", "Thai"].map((cuisine) => (
                    <TouchableOpacity
                      key={cuisine}
                      style={[styles.cuisineOption, selectedCuisine === cuisine && styles.selectedCuisineOption]}
                      onPress={() => setSelectedCuisine(cuisine)}
                    >
                      <Text
                        style={[styles.cuisineOptionText, selectedCuisine === cuisine && styles.selectedCuisineText]}
                      >
                        {cuisine}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Sub Ingredients */}
              <View style={styles.filterSection}>
                <Text style={styles.filterTitle}>Sub Ingredients</Text>
                <View style={styles.ingredientInput}>
                  <TextInput
                    placeholder="Add ingredient..."
                    style={styles.ingredientTextInput}
                    value={subIngredient}
                    onChangeText={setSubIngredient}
                    onSubmitEditing={() => {
                      if (subIngredient.trim() && !selectedTags.includes(subIngredient.trim().toLowerCase())) {
                        setSelectedTags([...selectedTags, subIngredient.trim().toLowerCase()])
                        setSubIngredient("")
                      }
                    }}
                  />
                  <TouchableOpacity
                    onPress={() => {
                      if (subIngredient.trim() && !selectedTags.includes(subIngredient.trim().toLowerCase())) {
                        setSelectedTags([...selectedTags, subIngredient.trim().toLowerCase()])
                        setSubIngredient("")
                      }
                    }}
                  >
                    <Text style={styles.ingredientIcon}>➕</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.tagsContainer}>
                  {selectedTags.map((tag, index) => (
                    <View key={index} style={styles.tag}>
                      <Text style={styles.tagText}>{tag}</Text>
                      <TouchableOpacity onPress={() => removeTag(tag)}>
                        <Text style={styles.tagRemove}>×</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>

                {/* Quick ingredient suggestions */}
                <View style={styles.suggestionContainer}>
                  <Text style={styles.suggestionTitle}>Quick add:</Text>
                  <View style={styles.suggestionTags}>
                    {["garlic", "onion", "pepper", "cheese", "herbs"].map((suggestion) => (
                      <TouchableOpacity
                        key={suggestion}
                        style={styles.suggestionTag}
                        onPress={() => {
                          if (!selectedTags.includes(suggestion)) {
                            setSelectedTags([...selectedTags, suggestion])
                          }
                        }}
                      >
                        <Text style={styles.suggestionTagText}>{suggestion}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              </View>

              {/* Clear all filters */}
              <TouchableOpacity
                style={styles.clearButton}
                onPress={() => {
                  setTimeToCook(30)
                  setSelectedCuisine("Chinese")
                  setSelectedTags([])
                  setSubIngredient("")
                }}
              >
                <Text style={styles.clearButtonText}>Clear All Filters</Text>
              </TouchableOpacity>
            </ScrollView>

            {/* Search Button */}
            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.searchButton}
                onPress={() => {
                  setShowFilter(false)
                  handleSearch()
                }}
              >
                <Text style={styles.searchButtonText}>Apply Filters & Search</Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </Modal>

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
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 15,
  },
  backButton: {
    width: 30,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  backIcon: {
    fontSize: 24,
    fontWeight: "300",
    color: "#666",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
  placeholder: {
    width: 30,
  },
  searchContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 40,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: "#333",
  },
  searchIcon: {
    fontSize: 14,
    color: "#999",
  },
  filterButton: {
    width: 40,
    height: 40,
    backgroundColor: "#ff6b35",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  filterIcon: {
    fontSize: 16,
    color: "white",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  loadingContainer: {
    paddingVertical: 40,
    alignItems: "center",
  },
  resultsList: {
    gap: 15,
  },
  resultItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 12,
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  resultInfo: {
    flex: 1,
  },
  resultName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  resultDetails: {
    flexDirection: "row",
    gap: 15,
  },
  resultTime: {
    fontSize: 12,
    color: "#666",
  },
  resultWeight: {
    fontSize: 12,
    color: "#666",
  },
  resultActions: {
    gap: 8,
  },
  shareButton: {
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  shareIcon: {
    fontSize: 14,
    color: "#999",
  },
  favoriteButton: {
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  favoriteIcon: {
    fontSize: 16,
    color: "#999",
  },
  bottomSpace: {
    height: 100,
  },

  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: "white",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 15,
  },
  closeButton: {
    width: 30,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  closeIcon: {
    fontSize: 24,
    fontWeight: "300",
    color: "#666",
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 20,
  },
  modalSearchContainer: {
    flexDirection: "row",
    marginBottom: 25,
    gap: 10,
  },
  modalSearchInput: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 40,
  },
  modalInput: {
    flex: 1,
    fontSize: 14,
    color: "#333",
  },
  modalSearchIcon: {
    fontSize: 14,
    color: "#999",
  },
  modalFilterButton: {
    width: 40,
    height: 40,
    backgroundColor: "#ff6b35",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  modalFilterIcon: {
    fontSize: 16,
    color: "white",
  },
  filterSection: {
    marginBottom: 25,
  },
  filterHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
  filterValue: {
    fontSize: 14,
    color: "#666",
  },
  sliderContainer: {
    height: 20,
    justifyContent: "center",
    position: "relative",
  },
  sliderTrack: {
    height: 4,
    backgroundColor: "#e5e5e5",
    borderRadius: 2,
  },
  sliderFill: {
    position: "absolute",
    height: 4,
    backgroundColor: "#ff6b35",
    borderRadius: 2,
  },
  sliderThumb: {
    position: "absolute",
    width: 16,
    height: 16,
    backgroundColor: "#ff6b35",
    borderRadius: 8,
    marginLeft: -8,
    marginTop: -6,
  },
  dropdown: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 40,
  },
  dropdownText: {
    fontSize: 14,
    color: "#333",
  },
  dropdownArrow: {
    fontSize: 12,
    color: "#999",
  },
  ingredientInput: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 40,
    marginBottom: 15,
  },
  ingredientTextInput: {
    flex: 1,
    fontSize: 14,
    color: "#333",
  },
  ingredientIcon: {
    fontSize: 14,
    color: "#999",
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  tag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 5,
    gap: 5,
  },
  tagText: {
    fontSize: 12,
    color: "#666",
  },
  tagRemove: {
    fontSize: 14,
    color: "#999",
    fontWeight: "300",
  },
  modalFooter: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  searchButton: {
    backgroundColor: "#ff6b35",
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: "center",
  },
  searchButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  timeControls: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    marginTop: 15,
  },
  timeButton: {
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  timeButtonText: {
    fontSize: 12,
    color: "#666",
    fontWeight: "500",
  },
  cuisineOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  cuisineOption: {
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  selectedCuisineOption: {
    backgroundColor: "#ff6b35",
    borderColor: "#ff6b35",
  },
  cuisineOptionText: {
    fontSize: 14,
    color: "#666",
  },
  selectedCuisineText: {
    color: "white",
    fontWeight: "500",
  },
  suggestionContainer: {
    marginTop: 15,
  },
  suggestionTitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 10,
  },
  suggestionTags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  suggestionTag: {
    backgroundColor: "#e8f4fd",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#b3d9f2",
  },
  suggestionTagText: {
    fontSize: 12,
    color: "#2563eb",
  },
  clearButton: {
    backgroundColor: "#f5f5f5",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
  },
  clearButtonText: {
    color: "#666",
    fontSize: 14,
    fontWeight: "500",
  },
})

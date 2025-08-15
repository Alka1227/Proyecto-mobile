"use client"

import { useRouter } from "expo-router"
import { useState } from "react"
import { Alert, Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import MainBottomNavigation from "../components/MainBottomNavigation"
import { useSavedRecipes } from "../contexts/SavedRecipesContext"

const { width, height } = Dimensions.get("window")

export default function ProfileScreen() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<"recipes" | "reviews">("recipes")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const { addRecipe, removeRecipe, isRecipeSaved } = useSavedRecipes()

  const categories = ["All", "Chinese", "Bangla", "Combo"]

  const recipes = [
    {
      id: "1",
      name: "Spiced Chai Cafe",
      category: "Chinese",
      image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200&h=150&fit=crop",
      time: "15 min",
      rating: 4.8,
    },
    {
      id: "2",
      name: "Fried Crispy Chicken with sausage",
      category: "Chinese",
      image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=200&h=150&fit=crop",
      time: "25 min",
      rating: 4.6,
    },
    {
      id: "3",
      name: "Bangla Fish Curry",
      category: "Bangla",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=200&h=150&fit=crop",
      time: "35 min",
      rating: 4.7,
    },
    {
      id: "4",
      name: "Combo Special Platter",
      category: "Combo",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&h=150&fit=crop",
      time: "45 min",
      rating: 4.9,
    },
  ]

  const reviews = [
    {
      id: 1,
      userName: "John smith",
      userAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
      timeAgo: "20 min ago",
      rating: 5,
      comment:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.",
    },
    {
      id: 2,
      userName: "Alena Jacks",
      userAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
      timeAgo: "1 day ago",
      rating: 5,
      comment:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.",
    },
  ]

  const filteredRecipes =
    selectedCategory === "All" ? recipes : recipes.filter((recipe) => recipe.category === selectedCategory)

  const handleSaveRecipe = (recipe: any) => {
    const savedRecipe = {
      id: recipe.id,
      name: recipe.name,
      category: recipe.category,
      image: recipe.image,
      time: recipe.time,
      rating: recipe.rating,
    }

    if (isRecipeSaved(recipe.id)) {
      removeRecipe(recipe.id)
      Alert.alert("Removed", `${recipe.name} removed from saved recipes`)
    } else {
      addRecipe(savedRecipe)
      Alert.alert("Saved!", `${recipe.name} added to saved recipes`)
    }
  }

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.notificationButton}>
            <Text style={styles.notificationIcon}>🔔</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Profile Section */}
          <View style={styles.profileSection}>
            <View style={styles.avatarContainer}>
              <Image
                source={{
                  uri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
                }}
                style={styles.avatar}
              />
            </View>
            <Text style={styles.name}>Marvin Ipsum</Text>
            <Text style={styles.role}>Chef BDO</Text>

            {/* Stats */}
            <View style={styles.stats}>
              <View style={styles.stat}>
                <Text style={styles.statNumber}>1.2k</Text>
                <Text style={styles.statLabel}>Followers</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statNumber}>598</Text>
                <Text style={styles.statLabel}>Recipes</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statNumber}>2.9k</Text>
                <Text style={styles.statLabel}>Views</Text>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.editButton}>
                <Text style={styles.editButtonText}>Follow</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Tabs */}
          <View style={styles.tabsContainer}>
            <TouchableOpacity
              style={[styles.tab, activeTab === "recipes" && styles.activeTab]}
              onPress={() => setActiveTab("recipes")}
            >
              <Text style={[styles.tabText, activeTab === "recipes" && styles.activeTabText]}>Recipes (598)</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === "reviews" && styles.activeTab]}
              onPress={() => setActiveTab("reviews")}
            >
              <Text style={[styles.tabText, activeTab === "reviews" && styles.activeTabText]}>Reviews</Text>
            </TouchableOpacity>
          </View>

          {/* Content based on active tab */}
          {activeTab === "recipes" ? (
            <View style={styles.recipesContent}>
              {/* Category Filter */}
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
                <View style={styles.categories}>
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
                </View>
              </ScrollView>

              {/* Recipe Grid */}
              <View style={styles.recipesGrid}>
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
                    <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
                    <View style={styles.recipeInfo}>
                      <View style={styles.recipeHeader}>
                        <Text style={styles.recipeCategory}>{recipe.category}</Text>
                        <View style={styles.recipeActions}>
                          <TouchableOpacity style={styles.actionIcon} onPress={() => router.push("/share")}>
                            <Text style={styles.actionIconText}>↗</Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={[styles.actionIcon, isRecipeSaved(recipe.id) && styles.savedActionIcon]}
                            onPress={() => handleSaveRecipe(recipe)}
                          >
                            <Text style={styles.actionIconText}>{isRecipeSaved(recipe.id) ? "♥" : "♡"}</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                      <Text style={styles.recipeName}>{recipe.name}</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ) : (
            <View style={styles.reviewsContent}>
              {reviews.map((review) => (
                <View key={review.id} style={styles.reviewItem}>
                  <View style={styles.reviewHeader}>
                    <View style={styles.reviewerInfo}>
                      <Image source={{ uri: review.userAvatar }} style={styles.reviewerAvatar} />
                      <View style={styles.reviewerDetails}>
                        <Text style={styles.reviewerName}>{review.userName}</Text>
                        <Text style={styles.reviewTime}>{review.timeAgo}</Text>
                      </View>
                    </View>
                    <View style={styles.reviewRating}>
                      <View style={styles.starsContainer}>
                        {[...Array(review.rating)].map((_, i) => (
                          <Text key={i} style={styles.star}>
                            ⭐
                          </Text>
                        ))}
                      </View>
                      <Text style={styles.ratingNumber}>{review.rating}</Text>
                    </View>
                  </View>
                  <Text style={styles.reviewComment}>{review.comment}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Extra space for bottom navigation */}
          <View style={styles.bottomSpace} />
        </ScrollView>

        <MainBottomNavigation activeTab="profile" />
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
  notificationButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  notificationIcon: {
    fontSize: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  profileSection: {
    alignItems: "center",
    marginBottom: 30,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  role: {
    fontSize: 16,
    color: "#666",
    marginBottom: 24,
  },
  stats: {
    flexDirection: "row",
    gap: 40,
    marginBottom: 24,
  },
  stat: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  statLabel: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  actionButtons: {
    backgroundColor: "#FF6B00", // naranja vibrante
    paddingVertical: 10,
    paddingHorizontal: 100,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3, 
    shadowColor: "#000", 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,

  },
  editButton: {
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 25,
  },
  editButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  uploadButton: {
    width: 48,
    height: 48,
    backgroundColor: "#fff7ed",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  uploadIcon: {
    fontSize: 20,
  },
  tabsContainer: {
    flexDirection: "row",
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  tab: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginRight: 20,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#ff6b35",
  },
  tabText: {
    fontSize: 16,
    color: "#666",
  },
  activeTabText: {
    color: "#ff6b35",
    fontWeight: "600",
  },
  recipesContent: {
    flex: 1,
  },
  categoriesScroll: {
    marginBottom: 20,
  },
  categories: {
    flexDirection: "row",
    gap: 12,
    paddingRight: 20,
  },
  categoryButton: {
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  activeCategoryButton: {
    backgroundColor: "#ff6b35",
  },
  categoryText: {
    fontSize: 14,
    color: "#666",
  },
  activeCategoryText: {
    color: "white",
    fontWeight: "500",
  },
  recipesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  recipeCard: {
    width: (width - 52) / 2,
    backgroundColor: "#fff7ed",
    borderRadius: 12,
    overflow: "hidden",
  },
  recipeImage: {
    width: "100%",
    height: 120,
  },
  recipeInfo: {
    padding: 12,
  },
  recipeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  recipeCategory: {
    fontSize: 12,
    color: "#ff6b35",
    fontWeight: "500",
  },
  recipeActions: {
    flexDirection: "row",
    gap: 4,
  },
  actionIcon: {
    width: 20,
    height: 20,
    backgroundColor: "#ff6b35",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  savedActionIcon: {
    backgroundColor: "#e74c3c",
  },
  actionIconText: {
    fontSize: 10,
    color: "white",
  },
  recipeName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    lineHeight: 18,
  },
  reviewsContent: {
    flex: 1,
    gap: 20,
  },
  reviewItem: {
    backgroundColor: "#f9f9f9",
    padding: 16,
    borderRadius: 12,
  },
  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  reviewerInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  reviewerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  reviewerDetails: {
    flex: 1,
  },
  reviewerName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  reviewTime: {
    fontSize: 12,
    color: "#999",
    marginTop: 2,
  },
  reviewRating: {
    alignItems: "flex-end",
    minWidth: 60,
  },
  starsContainer: {
    flexDirection: "row",
    marginBottom: 2,
    flexWrap: "nowrap",
  },
  star: {
    fontSize: 10,
  },
  ratingNumber: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
  },
  reviewComment: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  bottomSpace: {
    height: 100,
  },
})

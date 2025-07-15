"use client"

import { Ionicons } from "@expo/vector-icons"
import { useRouter } from "expo-router"
import { useState } from "react"
import { Alert, Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import MainBottomNavigation from "../components/MainBottomNavigation"
import { useFoodContext } from "../contexts/FoodContext"

const { width, height } = Dimensions.get("window")

// Map common ingredient names to their Spoonacular equivalents
const ingredientMapping: { [key: string]: string } = {
  tomato: "tomato",
  tomatoes: "tomato",
  onion: "yellow-onion",
  onions: "yellow-onion",
  garlic: "garlic",
  potato: "russet-potato",
  potatoes: "russet-potato",
  carrot: "carrot",
  carrots: "carrot",
  "bell pepper": "red-bell-pepper",
  chicken: "chicken-breast",
  beef: "beef-chuck-roast",
  meat: "beef-chuck-roast",
  fish: "salmon-fillet",
  salmon: "salmon-fillet",
  rice: "white-rice",
  pasta: "spaghetti",
  cheese: "cheddar-cheese",
  milk: "milk",
  egg: "egg",
  eggs: "egg",
  bread: "white-bread",
  apple: "apple",
  apples: "apple",
  banana: "banana",
  bananas: "banana",
  orange: "orange",
  oranges: "orange",
  lettuce: "iceberg-lettuce",
  cucumber: "cucumber",
  mushroom: "white-mushroom",
  mushrooms: "white-mushroom",
  spinach: "spinach",
  broccoli: "broccoli",
  corn: "corn",
  beans: "black-beans",
  oil: "olive-oil",
  "olive oil": "olive-oil",
  butter: "butter",
  salt: "salt",
  pepper: "black-pepper",
  "black pepper": "black-pepper",
  sugar: "granulated-sugar",
  flour: "all-purpose-flour",
  lemon: "lemon",
  lime: "lime",
  avocado: "avocado",
  strawberry: "strawberry",
  strawberries: "strawberry",
  blueberry: "blueberry",
  blueberries: "blueberry",
}

// Fallback emojis for when images fail
const ingredientEmojis: { [key: string]: string } = {
  tomato: "🍅",
  onion: "🧅",
  garlic: "🧄",
  potato: "🥔",
  carrot: "🥕",
  pepper: "🌶️",
  chicken: "🍗",
  beef: "🥩",
  meat: "🥩",
  fish: "🐟",
  rice: "🍚",
  pasta: "🍝",
  cheese: "🧀",
  milk: "🥛",
  egg: "🥚",
  bread: "🍞",
  apple: "🍎",
  banana: "🍌",
  orange: "🍊",
  lettuce: "🥬",
  cucumber: "🥒",
  mushroom: "🍄",
  spinach: "🥬",
  broccoli: "🥦",
  corn: "🌽",
  beans: "🫘",
  oil: "🫒",
  butter: "🧈",
  lemon: "🍋",
  lime: "🍋",
  avocado: "🥑",
  strawberry: "🍓",
  blueberry: "🫐",
}

export default function FoodManagerScreen() {
  const router = useRouter()
  const [sidebarVisible, setSidebarVisible] = useState(false)
  const [imageErrors, setImageErrors] = useState<{ [key: string]: boolean }>({})
  const { foodItems, removeFoodItem } = useFoodContext()

  const handleRemoveItem = (id: string, name: string) => {
    Alert.alert("Remove Item", `Are you sure you want to remove ${name} from your food manager?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: () => removeFoodItem(id),
      },
    ])
  }

  const getTimeColor = (time: string) => {
    const days = Number.parseInt(time.split(" ")[0])
    if (days <= 2) return "#fecaca" // Red for expiring soon
    if (days <= 7) return "#fed7aa" // Orange for medium time
    return "#fef3c7" // Yellow for long time
  }

  const getIngredientImageUrl = (ingredientName: string) => {
    const cleanName = ingredientName.toLowerCase().trim()
    const mappedName = ingredientMapping[cleanName] || cleanName.replace(/\s+/g, "-")
    return `https://spoonacular.com/cdn/ingredients_100x100/${mappedName}.jpg`
  }

  const getFallbackEmoji = (ingredientName: string) => {
    const cleanName = ingredientName.toLowerCase().trim()
    return ingredientEmojis[cleanName] || ingredientEmojis[cleanName.split(" ")[0]] || "🥘"
  }

  const handleImageError = (ingredientId: string) => {
    setImageErrors((prev) => ({ ...prev, [ingredientId]: true }))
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

        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => setSidebarVisible(true)}>
            <Ionicons name="menu" size={24} color="#666" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Food Manager</Text>
          <View style={styles.headerRight}>
            <Text style={styles.ingredientCount}>Items: {foodItems.length}</Text>
            <TouchableOpacity style={styles.addButton} onPress={() => router.push("/add-food")}>
              <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {foodItems.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>🥘</Text>
              <Text style={styles.emptyTitle}>No food items yet</Text>
              <Text style={styles.emptyDescription}>Add your first food item to get started</Text>
              <TouchableOpacity style={styles.emptyButton} onPress={() => router.push("/add-food")}>
                <Text style={styles.emptyButtonText}>Add Food Item</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.ingredientsList}>
              {foodItems.map((ingredient) => (
                <TouchableOpacity
                  key={ingredient.id}
                  style={styles.ingredient}
                  onLongPress={() => handleRemoveItem(ingredient.id, ingredient.name)}
                >
                  <View style={[styles.ingredientIcon, { backgroundColor: ingredient.color }]}>
                    {imageErrors[ingredient.id] ? (
                      <Text style={styles.emoji}>{getFallbackEmoji(ingredient.name)}</Text>
                    ) : (
                      <Image
                        source={{
                          uri: getIngredientImageUrl(ingredient.name),
                        }}
                        style={styles.ingredientImage}
                        onError={() => handleImageError(ingredient.id)}
                      />
                    )}
                  </View>
                  <View style={styles.ingredientInfo}>
                    <Text style={styles.ingredientName}>{ingredient.name}</Text>
                    <View style={styles.timeInfo}>
                      <Text style={styles.clockIcon}>🕐</Text>
                      <Text style={styles.ingredientTime}>{ingredient.time}</Text>
                    </View>
                    {ingredient.price && <Text style={styles.ingredientPrice}>{ingredient.price}</Text>}
                  </View>
                  <View style={styles.ingredientMeta}>
                    {ingredient.weight && <Text style={styles.metaText}>{ingredient.weight}</Text>}
                    {ingredient.calories && <Text style={styles.metaText}>{ingredient.calories} cal</Text>}
                    <View style={[styles.statusDot, { backgroundColor: getTimeColor(ingredient.time) }]} />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}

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
    flex: 1,
    marginLeft: 16,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  ingredientCount: {
    fontSize: 14,
    color: "#6b7280",
  },
  addButton: {
    width: 32,
    height: 32,
    backgroundColor: "#ff6b35",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 80,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 30,
  },
  emptyButton: {
    backgroundColor: "#ff6b35",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
  },
  emptyButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  ingredientsList: {
    gap: 16,
  },
  ingredient: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  ingredientIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  ingredientImage: {
    width: 40,
    height: 40,
    borderRadius: 8,
  },
  emoji: {
    fontSize: 24,
  },
  ingredientInfo: {
    flex: 1,
  },
  ingredientName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
    color: "#333",
  },
  timeInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 2,
  },
  clockIcon: {
    fontSize: 12,
  },
  ingredientTime: {
    fontSize: 14,
    color: "#6b7280",
  },
  ingredientPrice: {
    fontSize: 12,
    color: "#ff6b35",
    fontWeight: "600",
  },
  ingredientMeta: {
    alignItems: "flex-end",
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: "#999",
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 4,
  },
  bottomSpace: {
    height: 100,
  },
})

"use client"

import { useRouter } from "expo-router"
import { Alert, Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useFoodContext } from "../contexts/FoodContext"
// Update the import to use named import as backup
import BottomNavigation from "../components/BottomNavigation"

// If the above doesn't work, replace with:
// import { BottomNavigation } from "../components/BottomNavigation"

const { width, height } = Dimensions.get("window")

export default function FoodManagerScreen() {
  const router = useRouter()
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

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backIcon}>←</Text>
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
                    <Text style={styles.emoji}>{ingredient.icon}</Text>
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

        <BottomNavigation />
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

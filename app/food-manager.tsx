"use client"

import { useRouter } from "expo-router"
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const { width, height } = Dimensions.get("window")

export default function FoodManagerScreen() {
  const router = useRouter()

  const ingredients = [
    { name: "Noodles", time: "3 weeks", color: "#fef3c7", icon: "🍜" },
    { name: "Prawns", time: "1 week", color: "#fed7aa", icon: "🍤" },
    { name: "Corn flour", time: "2 weeks", color: "#fef3c7", icon: "🌽" },
    { name: "Eggs", time: "1 week", color: "#fed7aa", icon: "🥚" },
    { name: "Tomatoes", time: "4 days", color: "#fecaca", icon: "🍅" },
    { name: "Chicken", time: "3 days", color: "#fecaca", icon: "🍗" },
    { name: "Cow Meat", time: "1 day", color: "#fecaca", icon: "🥩" },
  ]

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Food Manager</Text>
          <Text style={styles.ingredientCount}>Ingredients: 12</Text>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.ingredientsList}>
            {ingredients.map((ingredient, index) => (
              <View key={index} style={styles.ingredient}>
                <View style={[styles.ingredientIcon, { backgroundColor: ingredient.color }]}>
                  <Text style={styles.emoji}>{ingredient.icon}</Text>
                </View>
                <View style={styles.ingredientInfo}>
                  <Text style={styles.ingredientName}>{ingredient.name}</Text>
                  <View style={styles.timeInfo}>
                    <Text style={styles.clockIcon}>🕐</Text>
                    <Text style={styles.ingredientTime}>{ingredient.time}</Text>
                  </View>
                </View>
              </View>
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
    flex: 1,
  },
  ingredientCount: {
    fontSize: 14,
    color: "#6b7280",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  ingredientsList: {
    gap: 16,
    paddingBottom: 40,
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
  },
  clockIcon: {
    fontSize: 12,
  },
  ingredientTime: {
    fontSize: 14,
    color: "#6b7280",
  },
})

"use client"

import { useRouter } from "expo-router"
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const { width, height } = Dimensions.get("window")

export default function CategoryScreen() {
  const router = useRouter()

  const categories = [
    { name: "Chinese", color: "#fef3c7", icon: "🥢" },
    { name: "Italian", color: "#fed7aa", icon: "🍝" },
    { name: "Mexican", color: "#fecaca", icon: "🌮" },
    { name: "Japanese", color: "#ddd6fe", icon: "🍣" },
    { name: "Indian", color: "#fde68a", icon: "🍛" },
    { name: "French", color: "#fbb6ce", icon: "🥐" },
    { name: "Thai", color: "#a7f3d0", icon: "🍜" },
  ]

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Categories</Text>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.categoriesList}>
            {categories.map((category, index) => (
              <TouchableOpacity key={index} style={styles.category} onPress={() => router.push("/recipe-list")}>
                <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                  <Text style={styles.emoji}>{category.icon}</Text>
                </View>
                <Text style={styles.categoryName}>{category.name}</Text>
              </TouchableOpacity>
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
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  categoriesList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    paddingBottom: 40,
  },
  category: {
    width: (width - 60) / 2,
    alignItems: "center",
    backgroundColor: "#f9fafb",
    padding: 20,
    borderRadius: 16,
  },
  categoryIcon: {
    width: 80,
    height: 80,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  emoji: {
    fontSize: 32,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
})

"use client"

import { useRouter } from "expo-router"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"

export default function OnboardingScreen() {
  const router = useRouter()

  const handleAddRecipe = () => {
    router.push("/home")
  }

  const handleSkip = () => {
    router.push("/home")
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.indicator} />
        <Text style={styles.headerText}>JhotPot</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <View style={styles.icon} />
        </View>
        <Text style={styles.title}>Let's Add your first recipe</Text>
        <Text style={styles.description}>You can easily add your favorite recipe and share with your friends</Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity onPress={handleSkip}>
          <Text style={styles.skipText}>Skip this step</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handleAddRecipe}>
          <Text style={styles.buttonText}>Add New Recipe</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: 160,
    height: 300,
    backgroundColor: "#f97316",
    borderRadius: 20,
    padding: 16,
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  indicator: {
    width: 4,
    height: 16,
    backgroundColor: "white",
    borderRadius: 2,
  },
  headerText: {
    color: "white",
    fontSize: 12,
  },
  content: {
    alignItems: "center",
  },
  iconContainer: {
    width: 48,
    height: 48,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  icon: {
    width: 24,
    height: 24,
    backgroundColor: "white",
    borderRadius: 6,
  },
  title: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  description: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 16,
  },
  footer: {
    gap: 12,
  },
  skipText: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 10,
    textAlign: "center",
  },
  button: {
    backgroundColor: "white",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#f97316",
    fontWeight: "600",
    fontSize: 14,
  },
})

"use client"

import { useRouter } from "expo-router"
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const { width } = Dimensions.get("window")

export default function ShareScreen() {
  const router = useRouter()

  const socialPlatforms = [
    { name: "WhatsApp", color: "#25d366", icon: "💬" },
    { name: "Facebook", color: "#1877f2", icon: "📘" },
    { name: "Twitter", color: "#1da1f2", icon: "🐦" },
    { name: "Instagram", color: "#e4405f", icon: "📷" },
    { name: "Email", color: "#ea4335", icon: "📧" },
    { name: "Copiar Link", color: "#6b7280", icon: "🔗" },
  ]

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Compartir Receta</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.recipePreview}>
          <View style={styles.recipeImage} />
          <Text style={styles.recipeTitle}>Deliciosa Receta</Text>
          <Text style={styles.recipeDescription}>¡Mira esta increíble receta que encontré en JhotPot!</Text>
        </View>

        <Text style={styles.sectionTitle}>Compartir en:</Text>

        <View style={styles.platformsGrid}>
          {socialPlatforms.map((platform, index) => (
            <TouchableOpacity key={index} style={[styles.platformButton, { backgroundColor: platform.color }]}>
              <Text style={styles.platformIcon}>{platform.icon}</Text>
              <Text style={styles.platformText}>{platform.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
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
  recipePreview: {
    backgroundColor: "#fff7ed",
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 30,
  },
  recipeImage: {
    width: 100,
    height: 100,
    backgroundColor: "#fed7aa",
    borderRadius: 12,
    marginBottom: 16,
  },
  recipeTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  recipeDescription: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
  },
  platformsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  platformButton: {
    width: (width - 80) / 2,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  platformIcon: {
    fontSize: 20,
  },
  platformText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
})

"use client"

import { useRouter } from "expo-router"
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const { width, height } = Dimensions.get("window")

export default function UploadScreen() {
  const router = useRouter()

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Upload new recipe</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.uploadSection}>
            <View style={styles.uploadIcon}>
              <Text style={styles.uploadEmoji}>📤</Text>
            </View>
            <Text style={styles.uploadTitle}>Upload Cover</Text>
            <Text style={styles.uploadDescription}>
              You can easily add your favorite recipe and share with your friends
            </Text>
          </View>

          <View style={styles.formSection}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Title & Recipe Name</Text>
              <View style={styles.input} />
            </View>

            <View style={styles.ingredientsGrid}>
              {[1, 2, 3, 4].map((i) => (
                <View key={i} style={styles.ingredientSlot} />
              ))}
            </View>
          </View>

          <TouchableOpacity style={styles.uploadButton} onPress={() => router.push("/recipe-detail")}>
            <Text style={styles.uploadButtonText}>Upload</Text>
          </TouchableOpacity>
        </View>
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
  uploadSection: {
    alignItems: "center",
    marginBottom: 40,
    marginTop: 40,
  },
  uploadIcon: {
    width: 100,
    height: 100,
    backgroundColor: "#fed7aa",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  uploadEmoji: {
    fontSize: 40,
  },
  uploadTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#333",
  },
  uploadDescription: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 24,
  },
  formSection: {
    marginBottom: 40,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  input: {
    height: 48,
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  ingredientsGrid: {
    flexDirection: "row",
    gap: 12,
  },
  ingredientSlot: {
    width: 60,
    height: 60,
    backgroundColor: "#fed7aa",
    borderRadius: 12,
  },
  uploadButton: {
    backgroundColor: "#ff6b35",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: "auto",
    marginBottom: 40,
  },
  uploadButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
})

"use client"

import { useRouter } from "expo-router"
import { Dimensions, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const { width, height } = Dimensions.get("window")

export default function AddFoodScreen() {
  const router = useRouter()

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Add New Food</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.description}>You can easily add your favorite recipe and share with your friends</Text>

          <View style={styles.qrContainer}>
            <View style={styles.qrCode}>
              <View style={styles.qrPattern}>
                <View style={styles.qrSquare} />
                <View style={styles.qrSquare} />
                <View style={styles.qrSquare} />
                <View style={styles.qrSquare} />
              </View>
            </View>
          </View>

          <View style={styles.formSection}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Food Name</Text>
              <TextInput style={styles.input} placeholder="Enter food name" />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Enter description"
                multiline
                numberOfLines={3}
              />
            </View>

            <View style={styles.inputRow}>
              <View style={styles.halfInputGroup}>
                <Text style={styles.smallLabel}>Price</Text>
                <TextInput style={styles.smallInput} placeholder="$0.00" />
              </View>
              <View style={styles.halfInputGroup}>
                <Text style={styles.smallLabel}>Weight</Text>
                <TextInput style={styles.smallInput} placeholder="0g" />
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.addButton} onPress={() => router.push("/food-manager")}>
            <Text style={styles.addButtonText}>Add Food</Text>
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
  description: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 24,
  },
  qrContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  qrCode: {
    width: 120,
    height: 120,
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#e5e7eb",
  },
  qrPattern: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: 60,
    height: 60,
  },
  qrSquare: {
    width: 25,
    height: 25,
    backgroundColor: "#333",
    margin: 2.5,
  },
  formSection: {
    marginBottom: 40,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: "#374151",
    marginBottom: 8,
    fontWeight: "500",
  },
  input: {
    height: 48,
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingHorizontal: 16,
    fontSize: 16,
  },
  textArea: {
    height: 80,
    textAlignVertical: "top",
    paddingTop: 12,
  },
  inputRow: {
    flexDirection: "row",
    gap: 12,
  },
  halfInputGroup: {
    flex: 1,
  },
  smallLabel: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 6,
  },
  smallInput: {
    height: 40,
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingHorizontal: 12,
    fontSize: 14,
  },
  addButton: {
    backgroundColor: "#ff6b35",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: "auto",
    marginBottom: 40,
  },
  addButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
})

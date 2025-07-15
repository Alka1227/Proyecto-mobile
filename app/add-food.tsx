"use client"

import { useRouter } from "expo-router"
import { useState } from "react"
import {
  Alert,
  Dimensions,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import MainBottomNavigation from "../components/MainBottomNavigation"
import { useFoodContext } from "../contexts/FoodContext"

const { width, height } = Dimensions.get("window")

export default function AddFoodScreen() {
  const router = useRouter()
  const { addFoodItem } = useFoodContext()
  const [showCamera, setShowCamera] = useState(false)
  const [foodName, setFoodName] = useState("")
  const [description, setDescription] = useState("")
  const [price, setPrice] = useState("")
  const [weight, setWeight] = useState("")

  const openCamera = () => {
    setShowCamera(true)
  }

  const closeCamera = () => {
    setShowCamera(false)
  }

  const getRandomColor = () => {
    const colors = ["#fef3c7", "#fed7aa", "#fecaca", "#ddd6fe", "#fde68a", "#fbb6ce", "#a7f3d0"]
    return colors[Math.floor(Math.random() * colors.length)]
  }

  const getFoodIcon = (name: string) => {
    const nameLower = name.toLowerCase()
    if (nameLower.includes("tomato")) return "🍅"
    if (nameLower.includes("chicken")) return "🍗"
    if (nameLower.includes("meat") || nameLower.includes("beef")) return "🥩"
    if (nameLower.includes("fish")) return "🐟"
    if (nameLower.includes("egg")) return "🥚"
    if (nameLower.includes("milk")) return "🥛"
    if (nameLower.includes("cheese")) return "🧀"
    if (nameLower.includes("bread")) return "🍞"
    if (nameLower.includes("apple")) return "🍎"
    if (nameLower.includes("banana")) return "🍌"
    return "🥘"
  }

  const calculateExpiryTime = () => {
    const days = Math.floor(Math.random() * 14) + 1
    return `${days} day${days > 1 ? "s" : ""}`
  }

  const handleAddFood = () => {
    if (!foodName.trim()) {
      Alert.alert("Error", "Please enter a food name")
      return
    }

    const newFoodItem = {
      name: foodName.trim(),
      description: description.trim(),
      time: calculateExpiryTime(),
      color: getRandomColor(),
      icon: getFoodIcon(foodName),
      price,
      weight,
    }

    addFoodItem(newFoodItem)

    Alert.alert("Success!", `${foodName} has been added to your food manager`, [
      {
        text: "OK",
        onPress: () => router.push("/food-manager"),
      },
    ])
  }

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.keyboardView}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <Text style={styles.backIcon}>←</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Add New Food</Text>
          </View>

          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.content}>
              <Text style={styles.description}>You can easily add your favorite food and share with your friends</Text>

              <TouchableOpacity style={styles.qrContainer} onPress={openCamera}>
                <View style={styles.qrCode}>
                  <View style={styles.qrPattern}>
                    <View style={styles.qrSquare} />
                    <View style={styles.qrSquare} />
                    <View style={styles.qrSquare} />
                    <View style={styles.qrSquare} />
                  </View>
                  <Text style={styles.qrText}>Tap to scan</Text>
                </View>
              </TouchableOpacity>
            </View>

            <View style={styles.formSection}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Food Name *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter food name"
                  value={foodName}
                  onChangeText={setFoodName}
                  returnKeyType="next"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Description</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder="Enter description"
                  value={description}
                  onChangeText={setDescription}
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                  returnKeyType="next"
                />
              </View>

              <View style={styles.inputRow}>
                <View style={styles.halfInputGroup}>
                  <Text style={styles.smallLabel}>Price</Text>
                  <TextInput
                    style={styles.smallInput}
                    placeholder="$0.00"
                    value={price}
                    onChangeText={setPrice}
                    keyboardType="numeric"
                    returnKeyType="next"
                  />
                </View>
                <View style={styles.halfInputGroup}>
                  <Text style={styles.smallLabel}>Weight</Text>
                  <TextInput
                    style={styles.smallInput}
                    placeholder="0g"
                    value={weight}
                    onChangeText={setWeight}
                    returnKeyType="done"
                  />
                </View>
              </View>
            </View>

            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.addButton} onPress={handleAddFood}>
                <Text style={styles.addButtonText}>Add Food</Text>
              </TouchableOpacity>
            </View>

            {/* Extra space for bottom navigation */}
            <View style={styles.bottomSpace} />
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Camera Modal */}
        <Modal visible={showCamera} animationType="slide" presentationStyle="fullScreen">
          <View style={styles.cameraContainer}>
            <SafeAreaView style={styles.cameraContent}>
              <View style={styles.cameraHeader}>
                <TouchableOpacity style={styles.closeButton} onPress={closeCamera}>
                  <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>
                <Text style={styles.cameraTitle}>Scan Food QR Code</Text>
                <View style={styles.placeholder} />
              </View>

              <View style={styles.cameraViewport}>
                <View style={styles.cameraFrame}>
                  <Text style={styles.cameraText}>📷</Text>
                  <Text style={styles.cameraInstructions}>Position food QR code within the frame</Text>
                </View>

                <View style={styles.qrFrame}>
                  <View style={[styles.corner, styles.topLeft]} />
                  <View style={[styles.corner, styles.topRight]} />
                  <View style={[styles.corner, styles.bottomLeft]} />
                  <View style={[styles.corner, styles.bottomRight]} />
                </View>
              </View>

              <View style={styles.cameraActions}>
                <TouchableOpacity
                  style={styles.simulateButton}
                  onPress={() => {
                    setFoodName("Fresh Organic Tomatoes")
                    setDescription("Fresh red tomatoes perfect for cooking")
                    setPrice("$3.99")
                    setWeight("500g")
                    closeCamera()
                  }}
                >
                  <Text style={styles.simulateButtonText}>Simulate Scan</Text>
                </TouchableOpacity>
              </View>
            </SafeAreaView>
          </View>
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
  keyboardView: {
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
  scrollView: {
    flex: 1,
  },
  content: {
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 40,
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
    borderStyle: "dashed",
  },
  qrPattern: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: 60,
    height: 60,
    marginBottom: 8,
  },
  qrSquare: {
    width: 25,
    height: 25,
    backgroundColor: "#333",
    margin: 2.5,
  },
  qrText: {
    fontSize: 12,
    color: "#6b7280",
  },
  formSection: {
    paddingHorizontal: 20,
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
  buttonContainer: {
    paddingHorizontal: 20,
  },
  addButton: {
    backgroundColor: "#ff6b35",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  addButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  bottomSpace: {
    height: 100,
  },
  // Camera Modal Styles
  cameraContainer: {
    flex: 1,
    backgroundColor: "black",
  },
  cameraContent: {
    flex: 1,
  },
  cameraHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  closeButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
  },
  closeButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  cameraTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  placeholder: {
    width: 40,
  },
  cameraViewport: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  cameraFrame: {
    justifyContent: "center",
    alignItems: "center",
  },
  cameraText: {
    fontSize: 80,
    marginBottom: 20,
  },
  cameraInstructions: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
  },
  qrFrame: {
    position: "absolute",
    width: 250,
    height: 250,
  },
  corner: {
    position: "absolute",
    width: 30,
    height: 30,
    borderColor: "#ff6b35",
    borderWidth: 3,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
  cameraActions: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    alignItems: "center",
  },
  simulateButton: {
    backgroundColor: "#ff6b35",
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 25,
  },
  simulateButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
})

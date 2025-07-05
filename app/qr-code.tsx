"use client"

import { useRouter } from "expo-router"
import {
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const { width } = Dimensions.get("window")

export default function QRCodeScreen() {
  const router = useRouter()

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Escanear QR</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.description}>
            Escanea el código QR de tu refrigerador para agregar ingredientes automáticamente
          </Text>

          <View style={styles.qrContainer}>
            <View style={styles.qrCode}>
              <Text style={styles.qrText}>📱</Text>
            </View>
            <Text style={styles.qrLabel}>Coloca el QR aquí</Text>
          </View>
        </View>

        <View style={styles.formSection}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nombre del Alimento</Text>
            <TextInput style={styles.input} placeholder="Ej. Tomate" />
          </View>

          <View style={styles.inputRow}>
            <View style={styles.smallInputGroup}>
              <Text style={styles.smallLabel}>Precio</Text>
              <TextInput style={styles.smallInput} placeholder="$0.00" keyboardType="numeric" />
            </View>
            <View style={styles.smallInputGroup}>
              <Text style={styles.smallLabel}>Peso</Text>
              <TextInput style={styles.smallInput} placeholder="gr" keyboardType="numeric" />
            </View>
            <View style={styles.smallInputGroup}>
              <Text style={styles.smallLabel}>Calorías</Text>
              <TextInput style={styles.smallInput} placeholder="kcal" keyboardType="numeric" />
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.addButton} onPress={() => router.push("../food-manager")}>
          <Text style={styles.addButtonText}>Agregar Alimento</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingHorizontal: 20,
  },
  scroll: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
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
    alignItems: "center",
    marginBottom: 40,
  },
  description: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 24,
  },
  qrContainer: {
    alignItems: "center",
  },
  qrCode: {
    width: 200,
    height: 200,
    backgroundColor: "#f3f4f6",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "#e5e7eb",
    borderStyle: "dashed",
  },
  qrText: {
    fontSize: 48,
  },
  qrLabel: {
    fontSize: 14,
    color: "#6b7280",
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
    paddingHorizontal: 12,
  },
  inputRow: {
    flexDirection: "row",
    gap: 12,
  },
  smallInputGroup: {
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
    paddingHorizontal: 10,
  },
  addButton: {
    backgroundColor: "#ff6b35",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  addButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
})

import { View, Text, TouchableOpacity, StyleSheet } from "react-native"

export default function QRCodeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.backIcon}>←</Text>
        <Text style={styles.headerTitle}>Add New Food</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.description}>You can easily add your favorite recipe and share with your friends</Text>

        <View style={styles.qrContainer}>
          <View style={styles.qrCode} />
        </View>
      </View>

      <View style={styles.formSection}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Food Name</Text>
          <View style={styles.input} />
        </View>

        <View style={styles.inputRow}>
          <View style={styles.smallInputGroup}>
            <Text style={styles.smallLabel}>Price</Text>
            <View style={styles.smallInput} />
          </View>
          <View style={styles.smallInputGroup}>
            <Text style={styles.smallLabel}>Weight</Text>
            <View style={styles.smallInput} />
          </View>
          <View style={styles.smallInputGroup}>
            <Text style={styles.smallLabel}>Calories</Text>
            <View style={styles.smallInput} />
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.addButton}>
        <Text style={styles.addButtonText}>Add Food</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: 160,
    height: 300,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 12,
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
    marginBottom: 16,
  },
  backIcon: {
    fontSize: 16,
  },
  headerTitle: {
    fontSize: 12,
    fontWeight: "600",
  },
  content: {
    alignItems: "center",
    marginBottom: 20,
  },
  description: {
    fontSize: 10,
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 16,
    lineHeight: 14,
  },
  qrContainer: {
    alignItems: "center",
  },
  qrCode: {
    width: 80,
    height: 80,
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
  },
  formSection: {
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 10,
    color: "#6b7280",
    marginBottom: 4,
  },
  input: {
    height: 24,
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  inputRow: {
    flexDirection: "row",
    gap: 4,
  },
  smallInputGroup: {
    flex: 1,
  },
  smallLabel: {
    fontSize: 8,
    color: "#6b7280",
    marginBottom: 2,
  },
  smallInput: {
    height: 20,
    backgroundColor: "#f9fafb",
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  addButton: {
    backgroundColor: "#f97316",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
    marginTop: "auto",
  },
  addButtonText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
})

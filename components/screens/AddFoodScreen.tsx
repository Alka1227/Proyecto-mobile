import { StyleSheet, Text, TouchableOpacity, View } from "react-native"

export default function AddFoodScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.backIcon}>←</Text>
        <Text style={styles.headerTitle}>Add New Food</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.description}>You can easily add your favorite recipe and share with your friends</Text>
      </View>

      <View style={styles.formSection}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Food Name</Text>
          <View style={styles.input} />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Description</Text>
          <View style={styles.textArea} />
        </View>

        <View style={styles.inputRow}>
          <View style={styles.halfInputGroup}>
            <Text style={styles.smallLabel}>Price</Text>
            <View style={styles.smallInput} />
          </View>
          <View style={styles.halfInputGroup}>
            <Text style={styles.smallLabel}>Weight</Text>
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
    marginBottom: 16,
  },
  description: {
    fontSize: 10,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 14,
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
  textArea: {
    height: 48,
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  inputRow: {
    flexDirection: "row",
    gap: 8,
  },
  halfInputGroup: {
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

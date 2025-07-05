import { View, Text, TouchableOpacity, StyleSheet } from "react-native"

export default function UploadScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.backIcon}>←</Text>
        <Text style={styles.headerTitle}>Upload new recipe</Text>
      </View>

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

      <TouchableOpacity style={styles.uploadButton}>
        <Text style={styles.uploadButtonText}>Upload</Text>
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
  uploadSection: {
    alignItems: "center",
    marginBottom: 20,
  },
  uploadIcon: {
    width: 48,
    height: 48,
    backgroundColor: "#fed7aa",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  uploadEmoji: {
    fontSize: 20,
  },
  uploadTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 8,
  },
  uploadDescription: {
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
    fontWeight: "600",
    color: "#374151",
    marginBottom: 4,
  },
  input: {
    height: 24,
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  ingredientsGrid: {
    flexDirection: "row",
    gap: 4,
  },
  ingredientSlot: {
    width: 24,
    height: 24,
    backgroundColor: "#fed7aa",
    borderRadius: 6,
  },
  uploadButton: {
    backgroundColor: "#f97316",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
    marginTop: "auto",
  },
  uploadButtonText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
})

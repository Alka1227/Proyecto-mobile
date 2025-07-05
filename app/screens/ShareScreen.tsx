import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native"

export default function ShareScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.backIcon}>←</Text>
        <Text style={styles.headerTitle}>Share easily with your friends</Text>
      </View>

      <View style={styles.recipeCard}>
        <Image
          source={{ uri: "https://via.placeholder.com/120x60/FFA500/FFFFFF?text=Noodles" }}
          style={styles.recipeImage}
        />
        <Text style={styles.recipeTitle}>Hot & Fresh Noodles</Text>
        <Text style={styles.recipeDescription}>Spicy and delicious noodles recipe</Text>
      </View>

      <View style={styles.socialGrid}>
        {["Facebook", "Twitter", "Instagram", "WhatsApp"].map((platform) => (
          <TouchableOpacity key={platform} style={styles.socialItem}>
            <View style={styles.socialIcon} />
            <Text style={styles.socialText}>{platform}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.copyButton}>
        <Text style={styles.copyButtonText}>Copy Recipe</Text>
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
    overflow: "hidden",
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
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  backIcon: {
    fontSize: 16,
  },
  headerTitle: {
    fontSize: 10,
    fontWeight: "600",
    flex: 1,
  },
  recipeCard: {
    backgroundColor: "#fff7ed",
    margin: 12,
    padding: 12,
    borderRadius: 12,
  },
  recipeImage: {
    width: "100%",
    height: 48,
    borderRadius: 8,
    marginBottom: 8,
  },
  recipeTitle: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 4,
  },
  recipeDescription: {
    fontSize: 8,
    color: "#6b7280",
  },
  socialGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  socialItem: {
    alignItems: "center",
    width: 28,
  },
  socialIcon: {
    width: 24,
    height: 24,
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
    marginBottom: 4,
  },
  socialText: {
    fontSize: 6,
    color: "#6b7280",
    textAlign: "center",
  },
  copyButton: {
    backgroundColor: "#f97316",
    marginHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
    marginTop: "auto",
    marginBottom: 12,
  },
  copyButtonText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
})

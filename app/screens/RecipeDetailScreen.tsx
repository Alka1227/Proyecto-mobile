import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native"

export default function RecipeDetailScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: "https://via.placeholder.com/160x120/FFA500/FFFFFF?text=Noodles" }}
          style={styles.image}
        />
        <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Hot & Fresh Noodles</Text>

        <View style={styles.info}>
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>🕐</Text>
            <Text style={styles.infoText}>15 min</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>👥</Text>
            <Text style={styles.infoText}>1 serve</Text>
          </View>
        </View>

        <View style={styles.tags}>
          <View style={[styles.tag, styles.activeTag]}>
            <Text style={styles.activeTagText}>Spicy</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>Vegetarian</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>Noodles</Text>
          </View>
        </View>

        <View style={styles.ingredients}>
          {[1, 2, 3, 4].map((i) => (
            <View key={i} style={styles.ingredient} />
          ))}
        </View>

        <Text style={styles.description}>
          This spicy and delicious noodles recipe will make your day better and give you energy for the whole day.
        </Text>

        <TouchableOpacity style={styles.startButton}>
          <Text style={styles.startButtonText}>Start Recipe</Text>
        </TouchableOpacity>
      </View>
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
  imageContainer: {
    position: "relative",
    height: 100,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  backButton: {
    position: "absolute",
    top: 8,
    left: 8,
    width: 24,
    height: 24,
    backgroundColor: "rgba(255,255,255,0.8)",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  backButtonText: {
    fontSize: 12,
  },
  content: {
    padding: 12,
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 8,
  },
  info: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 8,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  infoIcon: {
    fontSize: 10,
  },
  infoText: {
    fontSize: 10,
    color: "#6b7280",
  },
  tags: {
    flexDirection: "row",
    gap: 4,
    marginBottom: 8,
  },
  tag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    backgroundColor: "#f3f4f6",
    borderRadius: 8,
  },
  activeTag: {
    backgroundColor: "#fed7aa",
  },
  tagText: {
    fontSize: 8,
    color: "#6b7280",
  },
  activeTagText: {
    fontSize: 8,
    color: "#ea580c",
  },
  ingredients: {
    flexDirection: "row",
    gap: 4,
    marginBottom: 8,
  },
  ingredient: {
    width: 24,
    height: 24,
    backgroundColor: "#fed7aa",
    borderRadius: 6,
  },
  description: {
    fontSize: 8,
    color: "#6b7280",
    lineHeight: 12,
    marginBottom: 12,
  },
  startButton: {
    backgroundColor: "#f97316",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  startButtonText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
})

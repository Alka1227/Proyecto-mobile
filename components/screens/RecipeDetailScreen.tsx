import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"

const { width, height } = Dimensions.get("window")

export default function RecipeDetailScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={{
            uri: "https://via.placeholder.com/400x300/FFA500/FFFFFF?text=Hot+Prawn+Noodles",
          }}
          style={styles.heroImage}
        />
        <View style={styles.headerOverlay}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate("Share")}>
              <Text style={styles.actionIcon}>↗</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate("Cart")}>
              <Text style={styles.actionIcon}>♡</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.recipeHeader}>
          <Text style={styles.category}>1 Serve</Text>
          <Text style={styles.title}>Hot &{"\n"}Prawn Noodles</Text>

          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={styles.statIcon}>⏱</Text>
              <Text style={styles.statText}>20 min</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statIcon}>👥</Text>
              <Text style={styles.statText}>1 kg</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statIcon}>🔥</Text>
              <Text style={styles.statText}>456 kcal</Text>
            </View>
          </View>

          <View style={styles.tags}>
            <TouchableOpacity style={styles.tag} onPress={() => navigation.navigate("Category")}>
              <Text style={styles.tagText}>Recipe</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tag} onPress={() => navigation.navigate("Category")}>
              <Text style={styles.tagText}>Prawn</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tag} onPress={() => navigation.navigate("FoodManager")}>
              <Text style={styles.tagText}>5 Ingredients</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tag} onPress={() => navigation.navigate("Category")}>
              <Text style={styles.tagText}>Noodles</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.description}>
          <Text style={styles.descriptionText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonumy eirmod tempor invidunt ut labore et
            dolore magna aliquyam erat, sed diam voluptua.
          </Text>
        </View>

        <View style={styles.ingredients}>
          <Text style={styles.sectionTitle}>Ingredients (5)</Text>
          <View style={styles.ingredientsList}>
            {["🍤", "🍜", "🥕", "🧄"].map((emoji, index) => (
              <TouchableOpacity
                key={index}
                style={styles.ingredient}
                onPress={() => navigation.navigate("FoodManager")}
              >
                <Text style={styles.ingredientEmoji}>{emoji}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.instructions}>
          <Text style={styles.sectionTitle}>Let's make it step by step</Text>
          <Text style={styles.instructionText}>
            Cut the radish and squeeze into chunks and together with the pork ribs boil in water for 30 minutes.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.startButton} onPress={() => navigation.navigate("Calculator")}>
          <Text style={styles.startButtonText}>Start Cooking</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  imageContainer: {
    height: height * 0.4,
    position: "relative",
  },
  heroImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  headerOverlay: {
    position: "absolute",
    top: 50,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  backIcon: {
    fontSize: 18,
    fontWeight: "600",
  },
  headerActions: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    width: 40,
    height: 40,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  actionIcon: {
    fontSize: 16,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  recipeHeader: {
    paddingTop: 20,
  },
  category: {
    fontSize: 14,
    color: "#ff6b35",
    fontWeight: "600",
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
    lineHeight: 40,
  },
  stats: {
    flexDirection: "row",
    gap: 24,
    marginBottom: 20,
  },
  stat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statIcon: {
    fontSize: 16,
  },
  statText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 20,
  },
  tag: {
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tagText: {
    fontSize: 12,
    color: "#666",
  },
  description: {
    marginBottom: 24,
  },
  descriptionText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 22,
  },
  ingredients: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  ingredientsList: {
    flexDirection: "row",
    gap: 12,
  },
  ingredient: {
    width: 50,
    height: 50,
    backgroundColor: "#fff7ed",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  ingredientEmoji: {
    fontSize: 24,
  },
  instructions: {
    marginBottom: 100,
  },
  instructionText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 22,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "white",
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingBottom: 40,
  },
  startButton: {
    backgroundColor: "#ff6b35",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  startButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
})

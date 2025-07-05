import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native"

export default function RecipeListScreen() {
  const recipes = [
    { name: "Sweetened French Dessert", rating: 4.5, time: "15 min", price: "$12.99" },
    { name: "Chicken with Spicy Noodles", rating: 4.8, time: "25 min", price: "$15.99" },
    { name: "Crispy Buffalo Chicken Wings", rating: 4.7, time: "30 min", price: "$18.99" },
    { name: "Spiced Chai Cafe", rating: 4.6, time: "10 min", price: "$8.99" },
  ]

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.backIcon}>←</Text>
        <Text style={styles.headerTitle}>Food Crispy Chicken Wings</Text>
      </View>

      <View style={styles.recipesList}>
        {recipes.map((recipe, index) => (
          <View key={index} style={styles.recipe}>
            <Image
              source={{ uri: `https://via.placeholder.com/40x40/FFA500/FFFFFF?text=${index + 1}` }}
              style={styles.recipeImage}
            />
            <View style={styles.recipeInfo}>
              <Text style={styles.recipeName}>{recipe.name}</Text>
              <View style={styles.recipeDetails}>
                <View style={styles.rating}>
                  <Text style={styles.star}>⭐</Text>
                  <Text style={styles.ratingText}>{recipe.rating}</Text>
                </View>
                <Text style={styles.separator}>•</Text>
                <Text style={styles.time}>{recipe.time}</Text>
              </View>
            </View>
            <View style={styles.priceSection}>
              <Text style={styles.price}>{recipe.price}</Text>
              <TouchableOpacity style={styles.viewButton}>
                <Text style={styles.viewButtonText}>View Recipe</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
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
    flex: 1,
  },
  recipesList: {
    gap: 12,
  },
  recipe: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  recipeImage: {
    width: 32,
    height: 32,
    borderRadius: 8,
  },
  recipeInfo: {
    flex: 1,
  },
  recipeName: {
    fontSize: 10,
    fontWeight: "600",
    marginBottom: 2,
  },
  recipeDetails: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  star: {
    fontSize: 8,
  },
  ratingText: {
    fontSize: 8,
    color: "#6b7280",
  },
  separator: {
    fontSize: 8,
    color: "#6b7280",
  },
  time: {
    fontSize: 8,
    color: "#6b7280",
  },
  priceSection: {
    alignItems: "flex-end",
  },
  price: {
    fontSize: 10,
    fontWeight: "600",
    marginBottom: 2,
  },
  viewButton: {
    backgroundColor: "#f97316",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  viewButtonText: {
    color: "white",
    fontSize: 8,
    fontWeight: "600",
  },
})

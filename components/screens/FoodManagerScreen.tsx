import { StyleSheet, Text, View } from "react-native"

export default function CategoryScreen() {
  const ingredients = [
    { name: "Noodles", time: "3 weeks", color: "#fef3c7", icon: "🍜" },
    { name: "Prawns", time: "1 week", color: "#fed7aa", icon: "🍤" },
    { name: "Corn flour", time: "2 weeks", color: "#fef3c7", icon: "🌽" },
    { name: "Eggs", time: "1 week", color: "#fed7aa", icon: "🥚" },
    { name: "Tomatoes", time: "4 days", color: "#fecaca", icon: "🍅" },
    { name: "Chicken", time: "3 days", color: "#fecaca", icon: "🍗" },
    { name: "Cow Meat", time: "1 day", color: "#fecaca", icon: "🥩" },
  ]

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.backIcon}>←</Text>
        <Text style={styles.headerTitle}>Food Manager</Text>
        <Text style={styles.ingredientCount}>Ingredients: 12</Text>
      </View>

      <View style={styles.ingredientsList}>
        {ingredients.map((ingredient, index) => (
          <View key={index} style={styles.ingredient}>
            <View style={[styles.ingredientIcon, { backgroundColor: ingredient.color }]}>
              <Text style={styles.emoji}>{ingredient.icon}</Text>
            </View>
            <View style={styles.ingredientInfo}>
              <Text style={styles.ingredientName}>{ingredient.name}</Text>
              <View style={styles.timeInfo}>
                <Text style={styles.clockIcon}>🕐</Text>
                <Text style={styles.ingredientTime}>{ingredient.time}</Text>
              </View>
            </View>
            <Text style={styles.timeLabel}>{ingredient.time}</Text>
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
  ingredientCount: {
    fontSize: 8,
    color: "#6b7280",
  },
  ingredientsList: {
    gap: 8,
  },
  ingredient: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  ingredientIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  emoji: {
    fontSize: 14,
  },
  ingredientInfo: {
    flex: 1,
  },
  ingredientName: {
    fontSize: 10,
    fontWeight: "600",
    marginBottom: 2,
  },
  timeInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  clockIcon: {
    fontSize: 8,
  },
  ingredientTime: {
    fontSize: 8,
    color: "#6b7280",
  },
  timeLabel: {
    fontSize: 8,
    color: "#6b7280",
  },
})

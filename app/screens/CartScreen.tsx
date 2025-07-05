import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native"

export default function CartScreen() {
  const items = [
    { name: "Sweetened French Dessert", time: "15 min" },
    { name: "Chicken with Spicy Noodles", time: "25 min" },
    { name: "Crispy Buffalo Chicken Wings", time: "30 min" },
    { name: "Spiced Chai Cafe", time: "10 min" },
  ]

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.backIcon}>←</Text>
        <Text style={styles.headerTitle}>Saved</Text>
        <Text style={styles.searchIcon}>🔍</Text>
      </View>

      <View style={styles.itemsList}>
        {items.map((item, index) => (
          <View key={index} style={styles.item}>
            <Image
              source={{ uri: `https://via.placeholder.com/40x40/FFA500/FFFFFF?text=${index + 1}` }}
              style={styles.itemImage}
            />
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemTime}>{item.time}</Text>
            </View>
            <TouchableOpacity style={styles.viewButton}>
              <Text style={styles.viewButtonText}>View Recipe</Text>
            </TouchableOpacity>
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
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  backIcon: {
    fontSize: 16,
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: "600",
  },
  searchIcon: {
    fontSize: 16,
  },
  itemsList: {
    gap: 12,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  itemImage: {
    width: 32,
    height: 32,
    borderRadius: 8,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 10,
    fontWeight: "600",
    marginBottom: 2,
  },
  itemTime: {
    fontSize: 8,
    color: "#6b7280",
  },
  viewButton: {
    backgroundColor: "#f97316",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  viewButtonText: {
    color: "white",
    fontSize: 8,
    fontWeight: "600",
  },
})

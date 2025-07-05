import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native"

export default function SearchScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.searchInput}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput placeholder="Search filter" style={styles.input} />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.distanceSection}>
        <View style={styles.distanceHeader}>
          <Text style={styles.sectionTitle}>Distance</Text>
          <Text style={styles.distanceValue}>10 km</Text>
        </View>
        <View style={styles.slider}>
          <View style={styles.sliderTrack} />
          <View style={styles.sliderFill} />
        </View>
      </View>

      <View style={styles.cuisineSection}>
        <Text style={styles.sectionTitle}>Cuisine</Text>
        <View style={styles.cuisineList}>
          {["Chinese", "Fast Food", "French", "Italian"].map((cuisine) => (
            <View key={cuisine} style={styles.cuisineItem}>
              <Text style={styles.cuisineText}>{cuisine}</Text>
              <View style={styles.checkbox} />
            </View>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.searchButton}>
        <Text style={styles.searchButtonText}>Search</Text>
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
  searchContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  searchIcon: {
    fontSize: 12,
    marginRight: 6,
  },
  input: {
    flex: 1,
    fontSize: 10,
  },
  filterButton: {
    width: 32,
    height: 32,
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  filterIcon: {
    fontSize: 12,
  },
  distanceSection: {
    marginBottom: 16,
  },
  distanceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "600",
  },
  distanceValue: {
    fontSize: 10,
    color: "#6b7280",
  },
  slider: {
    height: 4,
    backgroundColor: "#e5e7eb",
    borderRadius: 2,
    position: "relative",
  },
  sliderTrack: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "#e5e7eb",
    borderRadius: 2,
  },
  sliderFill: {
    position: "absolute",
    width: "33%",
    height: "100%",
    backgroundColor: "#f97316",
    borderRadius: 2,
  },
  cuisineSection: {
    marginBottom: 16,
  },
  cuisineList: {
    gap: 8,
    marginTop: 8,
  },
  cuisineItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cuisineText: {
    fontSize: 10,
  },
  checkbox: {
    width: 12,
    height: 12,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 2,
  },
  searchButton: {
    backgroundColor: "#f97316",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
    marginTop: "auto",
  },
  searchButtonText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
})

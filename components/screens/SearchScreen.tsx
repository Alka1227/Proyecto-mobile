import { Dimensions, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"

const { width, height } = Dimensions.get("window")

export default function SearchScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Search</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.searchContainer}>
          <View style={styles.searchInput}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput placeholder="Search recipes, ingredients..." style={styles.input} />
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
              <TouchableOpacity
                key={cuisine}
                style={styles.cuisineItem}
                onPress={() => navigation.navigate("RecipeList")}
              >
                <Text style={styles.cuisineText}>{cuisine}</Text>
                <View style={styles.checkbox} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.searchButton} onPress={() => navigation.navigate("RecipeList")}>
          <Text style={styles.searchButtonText}>Search</Text>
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  backIcon: {
    fontSize: 20,
    fontWeight: "600",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginLeft: 16,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  searchContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 30,
  },
  searchInput: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  filterButton: {
    width: 48,
    height: 48,
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  filterIcon: {
    fontSize: 16,
  },
  distanceSection: {
    marginBottom: 30,
  },
  distanceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  distanceValue: {
    fontSize: 16,
    color: "#6b7280",
  },
  slider: {
    height: 6,
    backgroundColor: "#e5e7eb",
    borderRadius: 3,
    position: "relative",
  },
  sliderTrack: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "#e5e7eb",
    borderRadius: 3,
  },
  sliderFill: {
    position: "absolute",
    width: "33%",
    height: "100%",
    backgroundColor: "#ff6b35",
    borderRadius: 3,
  },
  cuisineSection: {
    marginBottom: 40,
  },
  cuisineList: {
    gap: 16,
    marginTop: 16,
  },
  cuisineItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 4,
  },
  cuisineText: {
    fontSize: 16,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: "#d1d5db",
    borderRadius: 4,
  },
  searchButton: {
    backgroundColor: "#ff6b35",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: "auto",
    marginBottom: 40,
  },
  searchButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
})

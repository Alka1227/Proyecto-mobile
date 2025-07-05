import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native"

const { width, height } = Dimensions.get("window")

export default function ShareScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Share easily with your friends</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.recipeCard}>
          <Image
            source={{
              uri: "https://via.placeholder.com/300x150/FFA500/FFFFFF?text=Hot+Noodles",
            }}
            style={styles.recipeImage}
          />
          <Text style={styles.recipeTitle}>Hot & Fresh Noodles</Text>
          <Text style={styles.recipeDescription}>Spicy and delicious noodles recipe</Text>
        </View>

        <View style={styles.socialGrid}>
          {[
            { name: "Facebook", color: "#1877f2" },
            { name: "Twitter", color: "#1da1f2" },
            { name: "Instagram", color: "#e4405f" },
            { name: "WhatsApp", color: "#25d366" },
          ].map((platform) => (
            <TouchableOpacity
              key={platform.name}
              style={[styles.socialItem, { backgroundColor: platform.color }]}
              onPress={() => navigation.navigate("Profile")}
            >
              <Text style={styles.socialText}>{platform.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.copyButton} onPress={() => navigation.navigate("RecipeDetail")}>
          <Text style={styles.copyButtonText}>Copy Recipe Link</Text>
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
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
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
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 16,
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  recipeCard: {
    backgroundColor: "#fff7ed",
    padding: 20,
    borderRadius: 16,
    marginBottom: 40,
  },
  recipeImage: {
    width: "100%",
    height: 150,
    borderRadius: 12,
    marginBottom: 16,
  },
  recipeTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  recipeDescription: {
    fontSize: 14,
    color: "#6b7280",
  },
  socialGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    marginBottom: 40,
  },
  socialItem: {
    width: (width - 80) / 2,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  socialText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  copyButton: {
    backgroundColor: "#ff6b35",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: "auto",
    marginBottom: 40,
  },
  copyButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
})

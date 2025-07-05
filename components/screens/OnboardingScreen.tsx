import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native"

const { width, height } = Dimensions.get("window")

export default function OnboardingScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Refrigerator</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <View style={styles.refrigeratorIcon}>
            <View style={styles.fridgeBody}>
              <View style={styles.fridgeHandle} />
              <View style={styles.fridgeShelf} />
            </View>
          </View>
        </View>

        <Text style={styles.title}>Let's Add your{"\n"}Refrigerator</Text>
        <Text style={styles.description}>You can search near by device, or{"\n"}scan by QR code</Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.scanButton} onPress={() => navigation.navigate("QRCode")}>
          <Text style={styles.scanButtonText}>Scan by QR code</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.searchButton} onPress={() => navigation.navigate("Search")}>
          <Text style={styles.searchButtonText}>Search Near by Device</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: width,
    height: height,
    backgroundColor: "#ff6b35",
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 60,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  backIcon: {
    fontSize: 20,
    color: "white",
    fontWeight: "600",
  },
  headerTitle: {
    fontSize: 18,
    color: "white",
    fontWeight: "600",
    marginLeft: 8,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  iconContainer: {
    marginBottom: 40,
  },
  refrigeratorIcon: {
    width: 120,
    height: 120,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  fridgeBody: {
    width: 60,
    height: 80,
    backgroundColor: "white",
    borderRadius: 8,
    position: "relative",
  },
  fridgeHandle: {
    position: "absolute",
    right: -4,
    top: 15,
    width: 3,
    height: 20,
    backgroundColor: "#ddd",
    borderRadius: 2,
  },
  fridgeShelf: {
    position: "absolute",
    bottom: 25,
    left: 8,
    right: 8,
    height: 2,
    backgroundColor: "#eee",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 16,
    lineHeight: 36,
  },
  description: {
    fontSize: 16,
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
    lineHeight: 24,
  },
  footer: {
    gap: 16,
  },
  scanButton: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "white",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  scanButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  searchButton: {
    backgroundColor: "white",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  searchButtonText: {
    color: "#ff6b35",
    fontSize: 16,
    fontWeight: "600",
  },
})

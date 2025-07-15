"use client"

import { useRouter } from "expo-router"
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const { width, height } = Dimensions.get("window")

export default function OnboardingScreen() {
  const router = useRouter()

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Refrigerator</Text>
          <TouchableOpacity style={styles.menuButton} onPress={() => router.push("/menu")}>
            <Text style={styles.menuIcon}>☰</Text>
          </TouchableOpacity>
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <View style={styles.refrigeratorIcon}>
              <View style={styles.fridgeBody}>
                <View style={styles.fridgeHandle} />
                <View style={styles.fridgeShelf} />
                <View style={styles.fridgeShelf2} />
              </View>
              <View style={styles.wifiIcon}>
                <Text style={styles.wifiText}>📶</Text>
              </View>
            </View>
          </View>

          <Text style={styles.title}>Let's Add your{"\n"}Refrigerator</Text>
          <Text style={styles.description}>You can search near by device, or{"\n"}scan by QR code</Text>
        </View>

        {/* Bottom Buttons */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.scanButton} onPress={() => router.push("/qr-code")}>
            <Text style={styles.scanButtonText}>Scan by QR code</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.searchButton} onPress={() => router.push("/home")}>
            <Text style={styles.searchButtonText}>Search Near by Device</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ff6b35",
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 20,
    paddingBottom: 40,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  backIcon: {
    fontSize: 24,
    color: "white",
    fontWeight: "600",
  },
  headerTitle: {
    fontSize: 18,
    color: "white",
    fontWeight: "600",
    marginLeft: 8,
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  menuIcon: {
    fontSize: 20,
    color: "white",
    fontWeight: "600",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 100,
  },
  iconContainer: {
    marginBottom: 60,
  },
  refrigeratorIcon: {
    width: 160,
    height: 160,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  fridgeBody: {
    width: 80,
    height: 100,
    backgroundColor: "#ffa366",
    borderRadius: 12,
    position: "relative",
    borderWidth: 2,
    borderColor: "#ff8533",
  },
  fridgeHandle: {
    position: "absolute",
    right: -6,
    top: 20,
    width: 4,
    height: 25,
    backgroundColor: "#ff8533",
    borderRadius: 2,
  },
  fridgeShelf: {
    position: "absolute",
    bottom: 35,
    left: 8,
    right: 8,
    height: 2,
    backgroundColor: "#ff8533",
  },
  fridgeShelf2: {
    position: "absolute",
    bottom: 15,
    left: 8,
    right: 8,
    height: 2,
    backgroundColor: "#ff8533",
  },
  wifiIcon: {
    position: "absolute",
    bottom: 20,
    right: 20,
    width: 30,
    height: 30,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  wifiText: {
    fontSize: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 40,
  },
  description: {
    fontSize: 16,
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
    lineHeight: 24,
  },
  footer: {
    paddingBottom: 40,
    gap: 16,
  },
  scanButton: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "white",
    paddingVertical: 18,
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
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: "center",
  },
  searchButtonText: {
    color: "#ff6b35",
    fontSize: 16,
    fontWeight: "600",
  },
})

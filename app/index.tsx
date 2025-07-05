"use client"

import { useRouter } from "expo-router"
import { useEffect } from "react"
import { Dimensions, StyleSheet, Text, View } from "react-native"

const { width, height } = Dimensions.get("window")

export default function SplashScreen() {
  const router = useRouter()

  useEffect(() => {
    // Navigate to onboarding after a short delay
    const timer = setTimeout(() => {
      router.replace("/onboarding")
    }, 2000)

    return () => clearTimeout(timer)
  }, [router])

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>jhotpot</Text>
        </View>
        <Text style={styles.brandText}>jhotpot</Text>
      </View>

      <Text style={styles.poweredBy}>Powered by jhotpot</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: width,
    height: height,
    backgroundColor: "#ff6b35",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    alignItems: "center",
  },
  logoContainer: {
    width: 120,
    height: 120,
    backgroundColor: "white",
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  logoText: {
    color: "#ff6b35",
    fontSize: 24,
    fontWeight: "bold",
  },
  brandText: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
  },
  poweredBy: {
    position: "absolute",
    bottom: 60,
    color: "rgba(255,255,255,0.6)",
    fontSize: 14,
  },
})

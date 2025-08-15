"use client"

import { useEffect } from "react"
import { useRouter } from "expo-router"
import { View, ActivityIndicator, StyleSheet, Text, Dimensions } from "react-native"
import { useAuth } from "../contexts/AuthContext"

const { width, height } = Dimensions.get("window")

export default function Index() {
  const { isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated) {
        router.replace("/home")
      } else {
        // Show splash screen briefly then go to login
        const timer = setTimeout(() => {
          router.replace("auth/login")
        }, 2000)

        return () => clearTimeout(timer)
      }
    }
  }, [isAuthenticated, isLoading, router])

  // Show splash screen
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>jhotpot</Text>
        </View>
        <Text style={styles.brandText}>jhotpot</Text>

        {isLoading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="white" />
            <Text style={styles.loadingText}>Loading...</Text>
          </View>
        )}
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
    marginBottom: 40,
  },
  loadingContainer: {
    alignItems: "center",
    gap: 16,
  },
  loadingText: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 16,
  },
  poweredBy: {
    position: "absolute",
    bottom: 60,
    color: "rgba(255,255,255,0.6)",
    fontSize: 14,
  },
})

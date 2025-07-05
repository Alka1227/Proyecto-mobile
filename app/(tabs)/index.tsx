"use client"

import { useRouter } from "expo-router"
import { StyleSheet, Text, View } from "react-native"

export default function HomeScreen() {
  const router = useRouter()

  // Remove the immediate redirect and let the user manually navigate
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Loading...</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ff6b35",
  },
  text: {
    color: "white",
    fontSize: 18,
  },
})

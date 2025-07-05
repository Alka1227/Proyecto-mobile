import { View, Text, StyleSheet } from "react-native"

export default function SplashScreen() {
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
    width: 160,
    height: 300,
    backgroundColor: "#f97316",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  content: {
    alignItems: "center",
  },
  logoContainer: {
    width: 60,
    height: 60,
    backgroundColor: "white",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  logoText: {
    color: "#f97316",
    fontSize: 16,
    fontWeight: "bold",
  },
  brandText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  poweredBy: {
    position: "absolute",
    bottom: 20,
    color: "rgba(255,255,255,0.6)",
    fontSize: 10,
  },
})

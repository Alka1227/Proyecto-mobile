import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native"

const { width, height } = Dimensions.get("window")

export default function CalculatorScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cooking Timer</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.timerSection}>
          <View style={styles.timerDisplay}>
            <Text style={styles.timerText}>00:20:00</Text>
          </View>
          <Text style={styles.timerLabel}>Cooking Time</Text>
        </View>

        <View style={styles.keypad}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <TouchableOpacity key={num} style={styles.key}>
              <Text style={styles.keyText}>{num}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.bottomRow}>
          <TouchableOpacity style={styles.key}>
            <Text style={styles.keyText}>0</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.key}>
            <Text style={styles.keyText}>⌫</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.startButton} onPress={() => navigation.navigate("CookingTimer")}>
            <Text style={styles.startButtonText}>Start Timer</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.resetButton}>
            <Text style={styles.resetButtonText}>Reset</Text>
          </TouchableOpacity>
        </View>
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
    alignItems: "center",
  },
  timerSection: {
    alignItems: "center",
    marginBottom: 40,
    marginTop: 40,
  },
  timerDisplay: {
    width: 200,
    height: 200,
    backgroundColor: "#f3f4f6",
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  timerText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#ff6b35",
  },
  timerLabel: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  keypad: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    marginBottom: 16,
    justifyContent: "center",
  },
  key: {
    width: 70,
    height: 70,
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  keyText: {
    fontSize: 24,
    fontWeight: "600",
    color: "#333",
  },
  bottomRow: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 40,
  },
  actionButtons: {
    width: "100%",
    gap: 16,
    marginTop: "auto",
    marginBottom: 40,
  },
  startButton: {
    backgroundColor: "#ff6b35",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  startButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  resetButton: {
    backgroundColor: "#f3f4f6",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  resetButtonText: {
    color: "#333",
    fontSize: 16,
    fontWeight: "600",
  },
})

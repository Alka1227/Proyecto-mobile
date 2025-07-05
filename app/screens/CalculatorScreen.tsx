import { View, Text, TouchableOpacity, StyleSheet } from "react-native"

export default function CalculatorScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.qrSection}>
        <View style={styles.qrCode} />
        <Text style={styles.qrTitle}>QR Code</Text>
      </View>

      <View style={styles.keypad}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <TouchableOpacity key={num} style={styles.key}>
            <Text style={styles.keyText}>{num}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.bottomRow}>
        <View style={styles.emptyKey} />
        <TouchableOpacity style={styles.key}>
          <Text style={styles.keyText}>0</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.key}>
          <Text style={styles.keyText}>⌫</Text>
        </TouchableOpacity>
      </View>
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
  qrSection: {
    alignItems: "center",
    marginBottom: 16,
  },
  qrCode: {
    width: 48,
    height: 48,
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
    marginBottom: 8,
  },
  qrTitle: {
    fontSize: 14,
    fontWeight: "bold",
  },
  keypad: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 8,
  },
  key: {
    width: 40,
    height: 40,
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  keyText: {
    fontSize: 16,
    fontWeight: "600",
  },
  bottomRow: {
    flexDirection: "row",
    gap: 8,
  },
  emptyKey: {
    width: 40,
    height: 40,
  },
})

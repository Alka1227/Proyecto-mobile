"use client"

import { useRouter } from "expo-router"
import { useRef, useState } from "react"
import {
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const { width } = Dimensions.get("window")

export default function CalculatorScreen() {
  const router = useRouter()
  const [input, setInput] = useState("") // entrada en formato HHMMSS
  const [seconds, setSeconds] = useState(1200) // tiempo inicial en segundos (20 min)
  const [isRunning, setIsRunning] = useState(false)
const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Formatea segundos a HH:MM:SS
  const formatTime = (total: number) => {
    const h = Math.floor(total / 3600)
    const m = Math.floor((total % 3600) / 60)
    const s = total % 60
    return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":")
  }

  // Ingreso de números
  const handleKeyPress = (num: string) => {
    if (input.length >= 6 || isRunning) return
    const newInput = input + num
    setInput(newInput)

    const padded = newInput.padStart(6, "0")
    const h = parseInt(padded.slice(0, 2))
    const m = parseInt(padded.slice(2, 4))
    const s = parseInt(padded.slice(4, 6))
    const total = h * 3600 + m * 60 + s
    setSeconds(total)
  }

  const handleDelete = () => {
    if (isRunning) return
    const newInput = input.slice(0, -1)
    setInput(newInput)

    const padded = newInput.padStart(6, "0")
    const h = parseInt(padded.slice(0, 2))
    const m = parseInt(padded.slice(2, 4))
    const s = parseInt(padded.slice(4, 6))
    const total = h * 3600 + m * 60 + s
    setSeconds(total)
  }

  // Iniciar / Pausar
  const handleStartPause = () => {
    if (isRunning) {
      clearInterval(intervalRef.current!)
      setIsRunning(false)
    } else {
      if (seconds <= 0) return
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!)
            setIsRunning(false)
            return 0
          }
          return prev - 1
        })
      }, 1000)
      setIsRunning(true)
    }
  }

  // Reiniciar
  const handleReset = () => {
    clearInterval(intervalRef.current!)
    setIsRunning(false)
    setInput("")
    setSeconds(0)
  }

  const keypadNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9]

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Timer de Cocina</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.timerSection}>
          <View style={[styles.timerDisplay, isRunning && styles.timerRunning]}>
            <Text style={styles.timerText}>{formatTime(seconds)}</Text>
          </View>
          <Text style={styles.timerLabel}>Tiempo de Cocción</Text>
        </View>

        <View style={styles.keypad}>
          {keypadNumbers.map((num) => (
            <TouchableOpacity
              key={num}
              style={styles.key}
              onPress={() => handleKeyPress(String(num))}
            >
              <Text style={styles.keyText}>{num}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.bottomRow}>
          <TouchableOpacity style={styles.key} onPress={() => handleKeyPress("0")}>
            <Text style={styles.keyText}>0</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.key} onPress={handleDelete}>
            <Text style={styles.keyText}>⌫</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[
              styles.actionButton,
              isRunning ? styles.pauseButton : styles.startButton,
            ]}
            onPress={handleStartPause}
          >
            <Text style={styles.actionButtonText}>
              {isRunning ? "Pausar" : "Iniciar"}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
            <Text style={styles.resetButtonText}>Reiniciar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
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
    paddingTop: 20,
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
    borderWidth: 4,
    borderColor: "#e5e7eb",
  },
  timerRunning: {
    borderColor: "#ff6b35",
    backgroundColor: "#fff7ed",
  },
  timerText: {
    fontSize: 28,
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
  actionButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  startButton: {
    backgroundColor: "#ff6b35",
  },
  pauseButton: {
    backgroundColor: "#ef4444",
  },
  actionButtonText: {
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

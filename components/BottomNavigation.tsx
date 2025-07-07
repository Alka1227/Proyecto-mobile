"use client"

import { usePathname, useRouter } from "expo-router"
import type React from "react"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"

interface BottomNavigationProps {
  activeTab?: string
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({ activeTab }) => {
  const router = useRouter()
  const pathname = usePathname()

  const getActiveTab = () => {
    if (activeTab) return activeTab
    if (pathname.includes("profile")) return "profile"
    if (pathname.includes("saved-recipes") || pathname.includes("cart")) return "saved"
    if (pathname.includes("menu")) return "menu"
    return "home"
  }

  const currentTab = getActiveTab()

  const navItems = [
    {
      id: "home",
      label: "Home",
      icon: "⊞", // Grid icon similar to the image
      route: "/onboarding",
    },
    {
      id: "profile",
      label: "Profile",
      icon: "👤",
      route: "/profile",
    },
    {
      id: "saved",
      label: "Saved",
      icon: "🔖",
      route: "/saved-recipes",
    },
    {
      id: "menu",
      label: "Menu",
      icon: "⚙",
      route: "/menu",
    },
  ]

  return (
    <View style={styles.container}>
      <View style={styles.navBar}>
        {navItems.map((item) => {
          const isActive = currentTab === item.id

          if (isActive) {
            // Active item - pill shaped with text
            return (
              <TouchableOpacity
                key={item.id}
                style={styles.activeNavItem}
                onPress={() => router.push(item.route as any)}
              >
                <Text style={styles.activeNavIcon}>{item.icon}</Text>
                <Text style={styles.activeNavLabel}>{item.label}</Text>
              </TouchableOpacity>
            )
          } else {
            // Inactive items - circular icons only
            return (
              <TouchableOpacity
                key={item.id}
                style={styles.inactiveNavItem}
                onPress={() => router.push(item.route as any)}
              >
                <Text style={styles.inactiveNavIcon}>{item.icon}</Text>
              </TouchableOpacity>
            )
          }
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  navBar: {
    flexDirection: "row",
    backgroundColor: "white",
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 12,
    justifyContent: "flex-start",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: "#f0f0f0",
    gap: 12,
  },
  // Active item - pill shaped with icon and text
  activeNavItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ff6b35",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 6,
  },
  activeNavIcon: {
    fontSize: 16,
    color: "white",
  },
  activeNavLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "white",
  },
  // Inactive items - circular icons only
  inactiveNavItem: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    alignItems: "center",
  },
  inactiveNavIcon: {
    fontSize: 16,
    color: "#999",
  },
})

export default BottomNavigation

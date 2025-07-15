"use client"

import { Ionicons } from "@expo/vector-icons"
import { usePathname, useRouter } from "expo-router"
import type { ComponentProps } from "react"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"

interface MainBottomNavigationProps {
  activeTab?: string
}

type IoniconName = ComponentProps<typeof Ionicons>["name"]

// Tipamos solo rutas válidas del router
type ValidRoutes = "/home" | "/profile" | "/saved-recipes" | "/menu"

interface NavItem {
  id: string
  label: string
  icon: IoniconName
  iconOutline: IoniconName
  route: ValidRoutes
}

export default function MainBottomNavigation({ activeTab }: MainBottomNavigationProps) {
  const router = useRouter()
  const pathname = usePathname()

  const getActiveTab = () => {
    if (activeTab) return activeTab
    if (pathname.includes("home")) return "home"
    if (pathname.includes("profile")) return "profile"
    if (pathname.includes("saved-recipes") || pathname.includes("cart")) return "saved"
    return "home"
  }

  const currentTab = getActiveTab()

  const navItems: NavItem[] = [
    {
      id: "home",
      label: "Home",
      icon: "home",
      iconOutline: "home-outline",
      route: "/home",
    },
    {
      id: "profile",
      label: "Profile",
      icon: "person",
      iconOutline: "person-outline",
      route: "/profile",
    },
    {
      id: "saved",
      label: "Saved",
      icon: "bookmark",
      iconOutline: "bookmark-outline",
      route: "/saved-recipes",
    },
    {
      id: "settings",
      label: "Settings",
      icon: "settings",
      iconOutline: "settings-outline",
      route: "/menu",
    },
  ]

  return (
    <View style={styles.bottomNav}>
      {navItems.map((item) => {
        const isActive = currentTab === item.id
        return (
          <TouchableOpacity key={item.id} style={styles.navItem} onPress={() => router.push(item.route)}>
            <Ionicons name={isActive ? item.icon : item.iconOutline} size={24} color={isActive ? "#FF6B35" : "#999"} />
            <Text style={[styles.navText, isActive && styles.navTextActive]}>{item.label}</Text>
          </TouchableOpacity>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "white",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 5,
  },
  navText: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
  navTextActive: {
    color: "#FF6B35",
    fontWeight: "600",
  },
})

"use client"
import { View, TouchableOpacity, Text, StyleSheet, Alert } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { useRouter, usePathname } from "expo-router"
import { useAuth } from "@/contexts/AuthContext"

const MainBottomNavigation = () => {
  const router = useRouter()
  const pathname = usePathname()
  const { logout, user } = useAuth()

  const handleLogout = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          await logout()
          router.replace("/auth/login")
        },
      },
    ])
  }

  const tabs = [
    {
      name: "Home",
      icon: "home-outline",
      activeIcon: "home",
      route: "/home",
    },
    {
      name: "Search",
      icon: "search-outline",
      activeIcon: "search",
      route: "/search",
    },
    {
      name: "Add",
      icon: "add-circle-outline",
      activeIcon: "add-circle",
      route: "/add-food",
      isSpecial: true,
    },
    {
      name: "Cart",
      icon: "bag-outline",
      activeIcon: "bag",
      route: "/cart",
    },
    {
      name: "Profile",
      icon: "person-outline",
      activeIcon: "person",
      route: "/profile",
    },
  ]

  const handleTabPress = (route: string) => {
    if (route === "/profile") {
      // Show profile options including logout
      Alert.alert(`Hello ${user?.name || "User"}!`, "What would you like to do?", [
        {
          text: "View Profile",
          onPress: () => router.push("/profile"),
        },
        {
          text: "Sign Out",
          style: "destructive",
          onPress: handleLogout,
        },
        {
          text: "Cancel",
          style: "cancel",
        },
      ])
    } else {
      router.push(route as any)
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {tabs.map((tab) => {
          const isActive = pathname === tab.route

          return (
            <TouchableOpacity
              key={tab.name}
              style={[styles.tab, tab.isSpecial && styles.specialTab]}
              onPress={() => handleTabPress(tab.route)}
            >
              <View
                style={[
                  styles.iconContainer,
                  tab.isSpecial && styles.specialIconContainer,
                  isActive && !tab.isSpecial && styles.activeIconContainer,
                ]}
              >
                <Ionicons
                  name={isActive ? (tab.activeIcon as any) : (tab.icon as any)}
                  size={tab.isSpecial ? 28 : 24}
                  color={tab.isSpecial ? "white" : isActive ? "#ff6b35" : "#666"}
                />
              </View>
              {!tab.isSpecial && <Text style={[styles.tabText, isActive && styles.activeTabText]}>{tab.name}</Text>}
            </TouchableOpacity>
          )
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
    backgroundColor: "transparent",
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "white",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
  },
  specialTab: {
    marginTop: -20,
  },
  iconContainer: {
    padding: 4,
  },
  specialIconContainer: {
    backgroundColor: "#ff6b35",
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#ff6b35",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  activeIconContainer: {
    backgroundColor: "rgba(255, 107, 53, 0.1)",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tabText: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
    fontWeight: "500",
  },
  activeTabText: {
    color: "#ff6b35",
    fontWeight: "600",
  },
})

export default MainBottomNavigation

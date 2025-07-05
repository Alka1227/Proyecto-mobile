import { Tabs } from "expo-router"

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: "none" }, // Ocultar tab bar
      }}
    >
      <Tabs.Screen name="index" />
    </Tabs>
  )
}

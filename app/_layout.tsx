import { Stack } from "expo-router"
import { AuthProvider } from "../contexts/AuthContext"
import { FoodProvider } from "../contexts/FoodContext"
import { SavedRecipesProvider } from "../contexts/SavedRecipesContext"

export default function RootLayout() {
  return (
    <AuthProvider>
      <FoodProvider>
        <SavedRecipesProvider>
          <Stack
            screenOptions={{
              headerShown: false,
              animation: "slide_from_right",
            }}
          >
            <Stack.Screen name="index" />
            <Stack.Screen name="login" />
            <Stack.Screen name="register" />
            <Stack.Screen name="menu" />
            <Stack.Screen name="onboarding" />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="recipe-detail" />
            <Stack.Screen name="profile" />
            <Stack.Screen name="profile-posts" />
            <Stack.Screen name="search" />
            <Stack.Screen name="share" />
            <Stack.Screen name="cooking-timer" />
            <Stack.Screen name="cart" />
            <Stack.Screen name="saved-recipes" />
            <Stack.Screen name="food-manager" />
            <Stack.Screen name="upload" />
            <Stack.Screen name="qr-code" />
            <Stack.Screen name="recipe-list" />
            <Stack.Screen name="category" />
            <Stack.Screen name="add-food" />
            <Stack.Screen name="drinks" />
            <Stack.Screen name="home" />
          </Stack>
        </SavedRecipesProvider>
      </FoodProvider>
    </AuthProvider>
  )
}

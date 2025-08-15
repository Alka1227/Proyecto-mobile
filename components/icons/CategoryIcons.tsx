import { Ionicons } from "@expo/vector-icons"
import type { ComponentProps } from "react"
import { StyleSheet, View } from "react-native"

type IoniconName = ComponentProps<typeof Ionicons>["name"]

interface CategoryIconProps {
  category: string
  size?: number
  color?: string
  backgroundColor?: string
  style?: any
}

const categoryIconMap: { [key: string]: IoniconName } = {
  // Cuisines
  chinese: "restaurant",
  italian: "pizza",
  mexican: "flame",
  japanese: "fish",
  indian: "flame-outline",
  french: "wine",
  thai: "leaf",
  american: "fast-food",
  mediterranean: "leaf-outline",

  // Food Types
  milk: "water",
  burger: "fast-food",
  meat: "restaurant-outline",
  dessert: "ice-cream",
  drinks: "wine",
  coffee: "cafe",
  juice: "water-outline",
  chocolate: "heart",

  // Cooking Methods
  grilled: "flame",
  fried: "restaurant",
  baked: "home",
  steamed: "cloud",

  // Default
  default: "restaurant",
}

export function CategoryIcon({ category, size = 24, color = "#FF6B35", backgroundColor, style }: CategoryIconProps) {
  const iconName = categoryIconMap[category.toLowerCase()] || categoryIconMap.default

  if (backgroundColor) {
    return (
      <View
        style={[
          styles.iconContainer,
          { backgroundColor, width: size + 16, height: size + 16, borderRadius: (size + 16) / 2 },
          style,
        ]}
      >
        <Ionicons name={iconName} size={size * 0.7} color={color} />
      </View>
    )
  }

  return <Ionicons name={iconName} size={size} color={color} style={style} />
}

const styles = StyleSheet.create({
  iconContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
})
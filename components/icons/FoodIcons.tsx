import { Ionicons } from "@expo/vector-icons"
import type { ComponentProps } from "react"
import { StyleSheet, View } from "react-native"

type IoniconName = ComponentProps<typeof Ionicons>["name"]

interface FoodIconProps {
  name: string
  size?: number
  color?: string
  backgroundColor?: string
  style?: any
}

const foodIconMap: { [key: string]: IoniconName } = {
  // Vegetables
  tomato: "nutrition",
  tomatoes: "nutrition",
  onion: "ellipse",
  garlic: "ellipse-outline",
  potato: "ellipse",
  carrot: "nutrition-outline",
  pepper: "flame",
  lettuce: "leaf",
  cucumber: "leaf-outline",
  mushroom: "umbrella",
  spinach: "leaf",
  broccoli: "leaf",
  corn: "ellipse",

  // Proteins
  chicken: "restaurant",
  beef: "restaurant-outline",
  meat: "restaurant-outline",
  fish: "fish",
  salmon: "fish",
  egg: "ellipse",
  eggs: "ellipse",

  // Dairy
  milk: "water",
  cheese: "square",
  butter: "square-outline",

  // Grains & Carbs
  rice: "ellipse-outline",
  pasta: "restaurant",
  bread: "square",
  noodles: "restaurant",

  // Fruits
  apple: "ellipse",
  banana: "ellipse-outline",
  orange: "ellipse",
  lemon: "ellipse-outline",
  lime: "ellipse-outline",
  avocado: "ellipse",
  strawberry: "heart",
  blueberry: "ellipse",

  // Pantry
  oil: "water-outline",
  salt: "ellipse-outline",
  sugar: "square-outline",
  flour: "square",

  // Beans & Legumes
  beans: "ellipse-outline",

  // Default
  default: "restaurant",
}

export function FoodIcon({ name, size = 24, color = "#FF6B35", backgroundColor, style }: FoodIconProps) {
  const iconName = foodIconMap[name.toLowerCase()] || foodIconMap.default

  if (backgroundColor) {
    return (
      <View
        style={[
          styles.iconContainer,
          { backgroundColor, width: size + 8, height: size + 8, borderRadius: (size + 8) / 2 },
          style,
        ]}
      >
        <Ionicons name={iconName} size={size * 0.6} color={color} />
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
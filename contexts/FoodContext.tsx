"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export interface FoodItem {
  id: string
  name: string
  description?: string
  price?: string
  weight?: string
  calories?: string
  time: string
  color: string
  icon: string
  dateAdded: Date
}

interface FoodContextType {
  foodItems: FoodItem[]
  addFoodItem: (item: Omit<FoodItem, "id" | "dateAdded">) => void
  removeFoodItem: (id: string) => void
}

const FoodContext = createContext<FoodContextType | undefined>(undefined)

const defaultFoodItems: FoodItem[] = [
  { id: "1", name: "Noodles", time: "3 weeks", color: "#fef3c7", icon: "noodles", dateAdded: new Date() },
  { id: "2", name: "Prawns", time: "1 week", color: "#fed7aa", icon: "fish", dateAdded: new Date() },
  { id: "3", name: "Corn flour", time: "2 weeks", color: "#fef3c7", icon: "corn", dateAdded: new Date() },
  { id: "4", name: "Eggs", time: "1 week", color: "#fed7aa", icon: "egg", dateAdded: new Date() },
  { id: "5", name: "Tomatoes", time: "4 days", color: "#fecaca", icon: "tomato", dateAdded: new Date() },
  { id: "6", name: "Chicken", time: "3 days", color: "#fecaca", icon: "chicken", dateAdded: new Date() },
  { id: "7", name: "Cow Meat", time: "1 day", color: "#fecaca", icon: "meat", dateAdded: new Date() },
]

export function FoodProvider({ children }: { children: ReactNode }) {
  const [foodItems, setFoodItems] = useState<FoodItem[]>(defaultFoodItems)

  const addFoodItem = (item: Omit<FoodItem, "id" | "dateAdded">) => {
    const newItem: FoodItem = {
      ...item,
      id: Date.now().toString(),
      dateAdded: new Date(),
    }
    setFoodItems((prev) => [newItem, ...prev])
  }

  const removeFoodItem = (id: string) => {
    setFoodItems((prev) => prev.filter((item) => item.id !== id))
  }

  return <FoodContext.Provider value={{ foodItems, addFoodItem, removeFoodItem }}>{children}</FoodContext.Provider>
}

export function useFoodContext() {
  const context = useContext(FoodContext)
  if (context === undefined) {
    throw new Error("useFoodContext must be used within a FoodProvider")
  }
  return context
}

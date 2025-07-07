"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export interface SavedRecipe {
  id: string
  name: string
  category: string
  image: string
  time: string
  rating: number
}

interface SavedRecipesContextType {
  savedRecipes: SavedRecipe[]
  addRecipe: (recipe: SavedRecipe) => void
  removeRecipe: (id: string) => void
  isRecipeSaved: (id: string) => boolean
}

const SavedRecipesContext = createContext<SavedRecipesContextType | undefined>(undefined)

export function SavedRecipesProvider({ children }: { children: ReactNode }) {
  const [savedRecipes, setSavedRecipes] = useState<SavedRecipe[]>([
    {
      id: "default1",
      name: "Sweetened French Dessert",
      category: "Dessert",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=200&h=150&fit=crop",
      time: "15 min",
      rating: 4.5,
    },
    {
      id: "default2",
      name: "Chicken with Spicy Noodles",
      category: "Asian",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&h=150&fit=crop",
      time: "25 min",
      rating: 4.8,
    },
  ])

  const addRecipe = (recipe: SavedRecipe) => {
    setSavedRecipes((prev) => {
      const exists = prev.find((r) => r.id === recipe.id)
      if (exists) return prev
      return [...prev, recipe]
    })
  }

  const removeRecipe = (id: string) => {
    setSavedRecipes((prev) => prev.filter((recipe) => recipe.id !== id))
  }

  const isRecipeSaved = (id: string) => {
    return savedRecipes.some((recipe) => recipe.id === id)
  }

  return (
    <SavedRecipesContext.Provider value={{ savedRecipes, addRecipe, removeRecipe, isRecipeSaved }}>
      {children}
    </SavedRecipesContext.Provider>
  )
}

export function useSavedRecipes() {
  const context = useContext(SavedRecipesContext)
  if (context === undefined) {
    throw new Error("useSavedRecipes must be used within a SavedRecipesProvider")
  }
  return context
}

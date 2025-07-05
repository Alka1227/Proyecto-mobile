// API gratuita de recetas - TheMealDB
const BASE_URL = "https://www.themealdb.com/api/json/v1/1"

export interface Recipe {
  idMeal: string
  strMeal: string
  strDrinkAlternate?: string
  strCategory: string
  strArea: string
  strInstructions: string
  strMealThumb: string
  strTags?: string
  strYoutube?: string
  strIngredient1?: string
  strIngredient2?: string
  strIngredient3?: string
  strIngredient4?: string
  strIngredient5?: string
  strMeasure1?: string
  strMeasure2?: string
  strMeasure3?: string
  strMeasure4?: string
  strMeasure5?: string
  [key: string]: string | undefined
}

export interface ApiResponse {
  meals: Recipe[] | null
}

export interface Category {
  idCategory: string
  strCategory: string
  strCategoryThumb: string
  strCategoryDescription: string
}

export interface CategoriesResponse {
  categories: Category[]
}

class RecipeApiService {
  // Buscar recetas por nombre
  async searchRecipes(query: string): Promise<Recipe[]> {
    try {
      const response = await fetch(`${BASE_URL}/search.php?s=${encodeURIComponent(query)}`)
      const data: ApiResponse = await response.json()
      return data.meals || []
    } catch (error) {
      console.error("Error searching recipes:", error)
      return []
    }
  }

  // Obtener receta por ID
  async getRecipeById(id: string): Promise<Recipe | null> {
    try {
      const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`)
      const data: ApiResponse = await response.json()
      return data.meals?.[0] || null
    } catch (error) {
      console.error("Error fetching recipe:", error)
      return null
    }
  }

  // Obtener recetas aleatorias
  async getRandomRecipes(count = 5): Promise<Recipe[]> {
    try {
      const promises = Array(count)
        .fill(null)
        .map(() => fetch(`${BASE_URL}/random.php`).then((res) => res.json()))
      const results = await Promise.all(promises)
      return results.map((data) => data.meals?.[0]).filter(Boolean)
    } catch (error) {
      console.error("Error fetching random recipes:", error)
      return []
    }
  }

  // Obtener categorías
  async getCategories(): Promise<Category[]> {
    try {
      const response = await fetch(`${BASE_URL}/categories.php`)
      const data: CategoriesResponse = await response.json()
      return data.categories || []
    } catch (error) {
      console.error("Error fetching categories:", error)
      return []
    }
  }

  // Obtener recetas por categoría
  async getRecipesByCategory(category: string): Promise<Recipe[]> {
    try {
      const response = await fetch(`${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`)
      const data: ApiResponse = await response.json()
      return data.meals || []
    } catch (error) {
      console.error("Error fetching recipes by category:", error)
      return []
    }
  }

  // Procesar ingredientes de una receta
  getIngredients(recipe: Recipe): Array<{ ingredient: string; measure: string }> {
    const ingredients = []
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`]
      const measure = recipe[`strMeasure${i}`]
      if (ingredient && ingredient.trim()) {
        ingredients.push({
          ingredient: ingredient.trim(),
          measure: measure?.trim() || "",
        })
      }
    }
    return ingredients
  }
}

export const recipeApi = new RecipeApiService()

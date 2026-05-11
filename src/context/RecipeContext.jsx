import { createContext, useState } from "react"

export const RecipeContext = createContext()

export const RecipeProvider = ({ children }) => {

  const [recipes, setRecipes] = useState([
    {
      id: 1,
      name: "Nasi Goreng",
      description: "Nasi goreng khas Indonesia dengan rasa gurih dan lezat.",
      ingredients: "Nasi, telur, kecap manis, bawang putih",
      favorite: false
    },
    {
      id: 2,
      name: "Mie Ayam",
      description: "Mie ayam dengan kuah kaldu dan topping ayam manis.",
      ingredients: "Mie, ayam, sawi, bawang goreng",
      favorite: true
    },
    {
      id: 3,
      name: "Sate Ayam",
      description: "Sate ayam bakar dengan saus kacang khas Indonesia.",
      ingredients: "Daging ayam, saus kacang, kecap manis",
      favorite: false
    }
  ])

  const toggleFavorite = (id) => {
    setRecipes(
      recipes.map((recipe) =>
        recipe.id === id
          ? { ...recipe, favorite: !recipe.favorite }
          : recipe
      )
    )
  }

  return (
    <RecipeContext.Provider value={{ recipes, toggleFavorite }}>
      {children}
    </RecipeContext.Provider>
  )
}
import { useParams } from "react-router-dom"

import { useContext } from "react"

import { RecipeContext } from "../context/RecipeContext"

function RecipeDetail() {

  const { id } = useParams()

  const { recipes } = useContext(RecipeContext)

  const recipe = recipes.find(
    (recipe) => recipe.id === parseInt(id)
  )

  if (!recipe) {
    return <h1>Resep Tidak Ditemukan</h1>
  }

  return (
    <div className="recipe-card">

      <h1>{recipe.name}</h1>

      <br />

      <h3>Deskripsi</h3>
      <p>{recipe.description}</p>

      <br />

      <h3>Bahan-Bahan</h3>
      <p>{recipe.ingredients}</p>

      <br />

      <p>
        Status:
        {recipe.favorite ? "Favorit" : "Belum Favorit"}
      </p>

    </div>
  )
}

export default RecipeDetail
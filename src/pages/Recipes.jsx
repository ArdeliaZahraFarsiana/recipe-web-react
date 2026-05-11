import { useContext } from "react"

import { RecipeContext } from "../context/RecipeContext"

import { Link } from "react-router-dom"

function Recipes() {

  const { recipes, toggleFavorite } = useContext(RecipeContext)

  return (
    <div>

      <h1 className="title">Recipe List</h1>

      {recipes.map((recipe) => (
        <div className="recipe-card" key={recipe.id}>

          <Link to={`/recipes/${recipe.id}`}>
            <h3>{recipe.name}</h3>
          </Link>

          <button
            className="favorite-btn"
            onClick={() => toggleFavorite(recipe.id)}
          >
            {recipe.favorite ? "Favorite" : "Not Favorite"}
          </button>

        </div>
      ))}

    </div>
  )
}

export default Recipes
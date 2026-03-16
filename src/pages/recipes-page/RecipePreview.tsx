import type { RecipeResponse } from "../../@types/recipe"

type props = {
  recipe: RecipeResponse
}

function RecipePreview({ recipe }: props) {
  return (
    <div className="preview-modal">
      <img 
        src={recipe.imageUrl} 
        alt={`picture of${recipe.title}`}
        className="preview-image"
      />
      <div className="modal-info">
        <p className="title">{recipe.title}</p>
        <div className="info-stats">
          <div className="stat-section">
            <p className="stat-title">Ready in minutes</p>
            <p>{recipe.readyInMinutes}</p>
          </div>
          <div className="stat-section">
            <p className="stat-title">Healthscore</p>
            <p>{recipe.healthScore}</p>
          </div>
          <div className="stat-section">
            <p className="stat-title">Servings</p>
            <p>{recipe.servings}</p>
          </div>
        </div>
        <div>
          <p className="title">Description</p>
          <p>{recipe.summary}</p>
        </div>
      </div>
    </div>
  )
}

export default RecipePreview
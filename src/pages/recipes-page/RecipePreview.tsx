import DOMPurify from "dompurify";
import type { RecipeResponse } from "../../@types/recipe"

type props = {
  recipe: RecipeResponse
}

function RecipePreview({ recipe }: props) {
  return (
    <div className="preview-modal">
      <img
        src={recipe.imageUrl}
        alt={`picture of ${recipe.title}`}
        className="preview-image"
      />
      <div className="modal-info">
        <p className="modal-recipe-title">{recipe.title}</p>

        <div className="info-stats">
          <div className="stat-section">
            <p className="stat-title">Ready in</p>
            <p className="stat-value">{recipe.readyInMinutes} min</p>
          </div>
          <div className="stat-section">
            <p className="stat-title">Health score</p>
            <p className="stat-value">{recipe.healthScore}</p>
          </div>
          <div className="stat-section">
            <p className="stat-title">Servings</p>
            <p className="stat-value">{recipe.servings}</p>
          </div>
        </div>

        <div className="modal-description">
          <p className="modal-description-title">Description</p>
          <p dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(recipe.summary) }} />
        </div>
      </div>
    </div>
  )
}

export default RecipePreview
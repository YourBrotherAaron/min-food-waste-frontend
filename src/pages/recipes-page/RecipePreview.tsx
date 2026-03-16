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
            <p className="stat-title">Cooking time</p>
            <p>60</p>
          </div>
          <div className="stat-section">
            <p className="stat-title">Prep time</p>
            <p>400</p>
          </div>
          <div className="stat-section">
            <p className="stat-title">Calories</p>
            <p>1300</p>
          </div>
          <div className="stat-section">
            <p className="stat-title">Servings</p>
            <p>6</p>
          </div>
        </div>
        <div>
          <p className="title">Description</p>
          <p>BOMBOCLAAT DESCRIPTION</p>
        </div>

        <div>
          <p className="title">Ingredients</p>
          <div className="modal-ingredients-section">
            <p>INGREDIENTS</p>
            <p>INGREDIENTS</p>
            <p>INGREDIENTS</p>
            <p>INGREDIENTS</p>
            <p>INGREDIENTS</p>
            <p>INGREDIENTS</p>
            <p>INGREDIENTS</p>
            <p>INGREDIENTS</p>
            <p>INGREDIENTS</p>
          </div>
        </div>

        <div>
          <p className="title">Instructions</p>
          <div className="modal-ingredients-section">
            <p>INSTRUCTIONS</p>
            <p>INSTRUCTIONS</p>
            <p>INSTRUCTIONS</p>
            <p>INSTRUCTIONS</p>
            <p>INSTRUCTIONS</p>
            <p>INSTRUCTIONS</p>
            <p>INSTRUCTIONS</p>
            <p>INSTRUCTIONS</p>
            <p>INSTRUCTIONS</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RecipePreview
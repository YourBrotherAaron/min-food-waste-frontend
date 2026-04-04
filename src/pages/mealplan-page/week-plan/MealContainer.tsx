import { FaRegClock } from "react-icons/fa";
import { FaUserGroup } from "react-icons/fa6";


import type { DetailedRecipeResponse } from "../../../@types/recipe"

type props = {
    recipe: DetailedRecipeResponse
}

function MealContainer({ recipe }: props) {
  return (
    <div className="meal-container">
      <div className="meal-container-header">
        <img
          src={recipe.imageUrl}
          alt={`Picture of ${recipe.title}`}
          className='container-header-image'
        />
        <div className="container-header-info">
          <p className="container-title">{recipe.title}</p>
          <div className="header-recipe-info">
            <span><FaRegClock/> {recipe.readyInMinutes} minutes</span>
            <span><FaUserGroup/>{recipe.servings} servings</span>
          </div>
        </div>
      </div>

      <div className="meal-container-body">
        <div className="container-body instructions"> 
          <p className="title">Instructions</p>
          {recipe.instructions.map((instruction) => (
            <p key={instruction.stepNumber}>
            <strong>Setp {instruction.stepNumber}:</strong> {instruction.step}
            </p>
          ))}
        </div>

        <div className="container-body ingredient">
          <p className="title">Ingredients</p>
          {recipe.ingredients.map((ingredient, index) => (
            <p key={`${ingredient.name}-${index}`}>
             {ingredient.name} {ingredient.amount} {ingredient.unit}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MealContainer
import { FaRegClock } from "react-icons/fa";
import { FaUserGroup } from "react-icons/fa6";

import type { DetailedMealResponse } from "../../@types/meals";

type props = {
  meal: DetailedMealResponse
}

function MealContainer({ meal }: props) {
  return (
    <div className="meal-container">
      <div className="meal-container-header">
        <img
          src={meal.imageUrl}
          alt={`Picture of ${meal.title}`}
          className='container-header-image'
        />
        <div className="container-header-info">
          <p className="container-title"><span className="container-title__text">{meal.title}</span></p>
          <div className="header-recipe-info">
            <span><FaRegClock/> {meal.readyInMinutes} minutes</span>
            <span><FaUserGroup/>{meal.servings} servings</span>
          </div>
        </div>
      </div>

      <div className="meal-container-body">
        <div className="container-body instructions"> 
          <p className="title">Instructions</p>
          <div className="container-steps__wrapper">
            {meal.instructions.map((instruction) => (
              <p key={instruction.stepNumber}>
              <strong>Step {instruction.stepNumber}:</strong> {instruction.step}
              </p>
            ))}
          </div>
        </div>

        <div className="container-body ingredient">
          <p className="title">Ingredients</p>
          <div className="container-steps__wrapper">
            {meal.ingredients.map((ingredient, index) => (
              <p key={`${ingredient.name}-${index}`}>
              {ingredient.name} {ingredient.amount} {ingredient.unit}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MealContainer
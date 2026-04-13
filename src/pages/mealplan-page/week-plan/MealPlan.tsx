import { Navigate, NavLink } from "react-router-dom"
import { useDetailedRecipes } from "../../../hooks/useDetailedRecipes"
import { useWeekPlanStore } from "../../../stores/weekPlanStore"
import MealContainer from "./MealContainer"

import './MealPlan.css'

function MealPlan() {
  // Get recipe Id's from backend instead of calling the external API
  const selectedRecipes = useWeekPlanStore((state) => state.selectedRecipes)
  const selectedRecipeIds = selectedRecipes.map((recipe) => recipe.id)

  const {
    data: detailedRecipes,
    isLoading,
    isError,
    error,
  } = useDetailedRecipes(selectedRecipeIds)

  if (selectedRecipeIds.length === 0) {
    return <Navigate to="/make-weekplan" replace />
  }

  if (isLoading) {
    return <div>Loading meal plan...</div>
  }

  if (isError) {
    return <div>Errpr: {error.message}</div>
  }

  if (!detailedRecipes) {
    return <div>No recipes found.</div>;
  }

  return (
    <div className="meal-plan-page">
      <div>
        <p className="heading page-title">Your Meal Plan</p>
        <NavLink className='button generate-shopping__button' to='/grocery-overview'>Show shopping list</NavLink>
      </div>

      {detailedRecipes.map((recipe) => (
        <MealContainer key={recipe.id} recipe={recipe}/>
      ))}
    </div>
  )
}

export default MealPlan
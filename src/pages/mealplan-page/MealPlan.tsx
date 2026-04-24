import { Navigate, NavLink, useSearchParams } from "react-router-dom"
import { useDetailedRecipes } from "../../hooks/useDetailedRecipes"
import { useWeekPlanStore } from "../../stores/weekPlanStore"
import MealContainer from "./MealContainer"

import './MealPlan.css'
import { number } from "zod"

function MealPlan() {
  const [searchParams] = useSearchParams();

  const idsParam = searchParams.get("ids");

  const selectedRecipeIds = idsParam 
  ? idsParam
    .split(",")
    .map((id) => Number(id))
    .filter((id) => Number.isInteger(id) && id > 0)
  : [];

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
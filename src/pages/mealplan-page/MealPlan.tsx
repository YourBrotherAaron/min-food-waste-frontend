import { Navigate, NavLink, useSearchParams } from "react-router-dom"
import { useFetchMealPlanById } from "../../@hooks/useMealPlan"
import { FaList } from "react-icons/fa6";
import MealContainer from "./MealContainer"

import './MealPlan.scss'

function MealPlan() {
  const [searchParams] = useSearchParams();

  const mealPlanId = Number(searchParams.get("id"));

  const {
    data: mealPlan,
    isLoading,
    isError,
    error,
  } = useFetchMealPlanById(mealPlanId)

  if (isLoading) {
    return <div>Loading meal plan...</div>
  }

  if (isError) {
    return <div>Error: {error.message}</div>
  }

  if (!mealPlan || !mealPlan.meals || mealPlan.meals.length < 1) {
    return <Navigate to="/make-weekplan" replace />
  }

  return (
    <div className="meal-plan-page">
      <div>
        <p className="heading page-title">Your Meal Plan</p>
        <NavLink
          className='button btn-fixed-action generate-shopping__button'
          to={`/grocery-overview?id=${mealPlan.id}`}
        >
          <FaList />
          <span>Show shopping list</span>
        </NavLink>
      </div>

      {mealPlan.meals.map((meal) => (
        <MealContainer key={meal.id} meal={meal}/>
      ))}
    </div>
  )
}

export default MealPlan
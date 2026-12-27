import { useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom"
import { FaList } from "react-icons/fa6";

import { useFetchMealPlanById } from "../../@hooks/useMealPlan"
import RecipeImage from "../../components/recipe-image/RecipeImage";
import { formatMinutes } from "../../utils/formatMinutes";
import MealRecipe from "./MealRecipe"

import './MealPlan.scss'

function MealPlan() {
  const [searchParams] = useSearchParams();
  const [openMeal, setOpenMeal] = useState(0);
  // Kept here, so the ticks are still there after a look at another meal
  const [checked, setChecked] = useState<string[]>([]);

  const mealPlanId = Number(searchParams.get("id"));

  const {
    data: mealPlan,
    isLoading,
    isError,
    error,
  } = useFetchMealPlanById(mealPlanId)

  if (isLoading) {
    return <div className="meal-plan-page">Loading meal plan...</div>
  }

  if (isError) {
    return <div className="meal-plan-page">Error: {error.message}</div>
  }

  if (!mealPlan || !mealPlan.meals || mealPlan.meals.length < 1) {
    return <Navigate to="/make-weekplan" replace />
  }

  function toggleChecked(key: string) {
    setChecked((keys) => keys.includes(key) ? keys.filter((k) => k !== key) : [...keys, key])
  }

  const meal = mealPlan.meals[openMeal]

  return (
    <div className="meal-plan-page">
      <div className="page-header">
        <h1 className="page-title heading">{mealPlan.name}</h1>
        <Link className='button button--small' to={`/grocery-overview?id=${mealPlan.id}`}>
          <FaList aria-hidden />
          Shopping list
        </Link>
      </div>

      <div className="meal-plan">
        <nav className="meal-list" aria-label="Meals">
          {mealPlan.meals.map(({ id, imageUrl, title, readyInMinutes }, index) => (
            <button
              key={id}
              type="button"
              className="meal-list__item"
              aria-current={index === openMeal}
              onClick={() => setOpenMeal(index)}
            >
              <RecipeImage src={imageUrl} alt="" className="meal-list__photo" />
              <span>
                <span className="meal-list__title">{title}</span>
                <span className="meal-list__time">{formatMinutes(readyInMinutes)}</span>
              </span>
            </button>
          ))}
        </nav>

        <MealRecipe key={meal.id} meal={meal} checked={checked} onToggle={toggleChecked} />
      </div>
    </div>
  )
}

export default MealPlan

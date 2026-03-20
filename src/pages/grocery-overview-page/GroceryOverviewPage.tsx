import { Link, Navigate } from "react-router-dom";
import { useWeekPlanStore } from "../../stores/weekPlanStore";

import './GroceryOverviewPage.css'

import { useDetailedRecipes } from "../../hooks/useDetailedRecipes";
import { buildGroceryList } from "../../utils/buildGroceryList";

function GroceryOverviewPage() {
    const selectedRecipes = useWeekPlanStore((state) => state.selectedRecipes);
    const selectedRecipeIds = selectedRecipes.map((recipe) => recipe.id)

    const {
      data: detailedRecipes,
      isLoading,
      isError,
      error,
    } = useDetailedRecipes(selectedRecipeIds)
    
    if (selectedRecipeIds.length === 0){
        return <Navigate to='/make-weekplan'></Navigate>
    }

    if (isLoading) return <div>Loading...</div>
    if (isError) return <div>Error: {error.message}</div>
    if (!detailedRecipes) return <div>Something went wrong fetching recipe details</div>

    const groceryList = buildGroceryList(detailedRecipes);
    
  return (
    <div className="grocery-overview-page">
      <h1>Grocery list</h1>
      <ul>
          {groceryList.map((ingredient) => (
              <li key={ingredient.name}>
                  {ingredient.name} — {ingredient.amount} {ingredient.unit}
              </li>
          ))}
      </ul>
    </div>
  )
}

export default GroceryOverviewPage
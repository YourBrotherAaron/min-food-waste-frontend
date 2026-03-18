import { Link, Navigate } from "react-router-dom";
import { useWeekPlanStore } from "../../stores/weekPlanStore";

import './GroceryOverviewPage.css'

function GroceryOverviewPage() {
    const selectedRecipes = useWeekPlanStore((state) => state.selectedRecipes);
    const selectedRecipeIds = selectedRecipes.map((recipe) => recipe.id)

    if (selectedRecipeIds.length === 0){
        return <Navigate to='/make-weekplan'></Navigate>
    }

  return (
    <div className="grocery-overview-page">
        <p>recipe ids: {selectedRecipeIds.join(', ')}</p>
    </div>
  )
}

export default GroceryOverviewPage
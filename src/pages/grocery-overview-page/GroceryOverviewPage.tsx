import { Navigate, useSearchParams } from "react-router-dom";
import { useWeekPlanStore } from "../../stores/weekPlanStore";

import './GroceryOverviewPage.css'

import { useDetailedRecipes } from "../../hooks/useDetailedRecipes";
import { buildGroceryList } from "../../utils/buildGroceryList";
import DropdownList from "../../components/dropdown-list/DropdownList";

function GroceryOverviewPage() {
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
  
  if (selectedRecipeIds.length === 0){
      return <Navigate to='/make-weekplan'></Navigate>
  }

  if (isLoading) return <div>Loading...</div>
  if (isError) return <div>Error: {error.message}</div>
  if (!detailedRecipes) return <div>Something went wrong fetching recipe details</div>

  const groceryList = buildGroceryList(detailedRecipes);

  const dropdownItems = groceryList.map((ingredient) => ({
    label: ingredient.name,
    value: `${ingredient.amount} ${ingredient.unit ?? ""}`.trim(),
  }));
    
  return (
    <div className="grocery-overview-page">
      <p className="grocery-page-title">Your Grocery List</p>
      <div className="ingredient-count">
        <p className="ingredient-count-text">Total ingredients: {groceryList.length}</p>
      </div>
      <DropdownList
        title="Ingredients"
        secondTitle={`${groceryList.length} items`}
        items={dropdownItems}
      />
    </div>
  )
}

export default GroceryOverviewPage
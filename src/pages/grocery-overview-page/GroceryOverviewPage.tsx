import { Navigate, useSearchParams } from "react-router-dom";

import { useFetchMealPlanById } from "../../@hooks/useMealPlan";
import DropdownList from "../../components/dropdown-list/DropdownList";

import { useUnits } from "../../stores/authStore";
import { formatAmounts } from "../../utils/grocery/amounts";
import { buildGroceryList } from "../../utils/grocery/buildGroceryList";
import { downloadGroceryListPdf } from "../../utils/downloadGroceryListPdf";

import { IoMdDownload } from "react-icons/io";


import './GroceryOverviewPage.scss'

function GroceryOverviewPage() {
  const [searchParams] = useSearchParams();
  const units = useUnits();
  const mealPlanId = Number(searchParams.get("id"));

  const {
    data: mealPlan,
    isLoading,
    isError,
    error,
  } = useFetchMealPlanById(mealPlanId)
  
  if (isLoading) return <div>Loading...</div>
  
  if (isError) return <div>Error: {error.message}</div>

  if (!mealPlan || !mealPlan.meals || mealPlan.meals.length < 1) {
    return <Navigate to="/make-weekplan" replace />
  }

  const groceryList = buildGroceryList(mealPlan.meals, units).map(({ key, name, amounts }) => ({
    id: key,
    label: name,
    value: formatAmounts(amounts, units),
  }));
    
  return (
    <div className="grocery-overview-page">
      <p className="page-title">Your Grocery List</p>
      <button
        className="button btn-fixed-action generate-shopping__button"
        onClick={() => downloadGroceryListPdf(groceryList)}
      >
        <IoMdDownload />
        <span>Download as PDF</span>
      </button>
      <div className="ingredient-count">
        <p className="ingredient-count-text">Total ingredients: {groceryList.length}</p>
      </div>
      <DropdownList
        title="Ingredients"
        secondTitle={`${groceryList.length} items`}
        items={groceryList}
      />
    </div>
  )
}

export default GroceryOverviewPage
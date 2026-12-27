import { Navigate, useSearchParams } from "react-router-dom";

import { useFetchMealPlanById } from "../../@hooks/useMealPlan";
import DropdownList from "../../components/dropdown-list/DropdownList";

import { useUnits } from "../../stores/authStore";
import { buildShoppingList, type ShoppingItem } from "../../utils/grocery/buildShoppingList";
import { downloadGroceryListPdf } from "../../utils/downloadGroceryListPdf";

import { IoMdDownload } from "react-icons/io";


import './GroceryOverviewPage.scss'

const toRow = ({ key, name, amount, exact }: ShoppingItem) => ({ id: key, label: name, value: amount, note: exact });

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

  const { shopping, atHome } = buildShoppingList(mealPlan.meals, units);
  const shoppingRows = shopping.map(toRow);
  const atHomeRows = atHome.map(toRow);
    
  return (
    <div className="grocery-overview-page">
      <div className="page-header">
        <h1 className="page-title heading">Your grocery list</h1>
        <button
          type="button"
          className="button button--small"
          onClick={() => downloadGroceryListPdf([
            ...shoppingRows,
            ...atHomeRows.map((row) => ({ ...row, value: "probably at home" })),
          ])}
        >
          <IoMdDownload aria-hidden />
          Download as PDF
        </button>
      </div>
      <div className="ingredient-count">
        <p className="ingredient-count-text">Total ingredients: {shopping.length + atHome.length}</p>
      </div>
      <p className="grocery-hint">
        Amounts are rounded up to what you can buy. Between brackets is what your recipes need.
      </p>
      <DropdownList
        title="To buy"
        secondTitle={`${shopping.length} items`}
        items={shoppingRows}
      />
      {atHome.length > 0 && (
        <DropdownList
          title="Probably at home"
          secondTitle={`${atHome.length} items`}
          items={atHomeRows}
        />
      )}
    </div>
  )
}

export default GroceryOverviewPage
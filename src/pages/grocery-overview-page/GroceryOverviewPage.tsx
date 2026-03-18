import { useLocation, Navigate } from "react-router-dom"

type locationState = {
    recipeIds: string[],
}

function GroceryOverviewPage() {
    const location = useLocation();
    const state = location.state as locationState | null;

    if (!state || !state.recipeIds || state.recipeIds.length === 0){
        return <Navigate to='/make-weekplan' replace/>
    }

    const { recipeIds } = state;

  return (
    <div>
        <p>recipe ids: {recipeIds.join(', ')}</p>
    </div>
  )
}

export default GroceryOverviewPage
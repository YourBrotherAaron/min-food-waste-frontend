import { FaAngleUp } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa";

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useWeekPlanStore } from "../../stores/weekPlanStore";
import { useAddMealPlan } from "../../@hooks/useMealPlan";
import { useRecipes, useFetchSearchRecipes } from "../../@hooks/useRecipes";
import type { AddMealPlanRequest } from '../../@types/meals';

import RecipeContainer from './RecipeContainer';
import SearchBar from '../../components/search-bar/SearchBar';

import './RecipesPage.css'

function GenerateRecipesPage() {
  const [panelOpen, setPanelOpen] = useState<boolean>(true);
  const [searchParam, setSearchParam] = useState("");

  const navigate = useNavigate();
  const addMealPlanMutation = useAddMealPlan();

  const selectedRecipes = useWeekPlanStore((state) => state.selectedRecipes);
  const maxSelectableRecipes = useWeekPlanStore((state) => state.maxSelectableRecipes);
  const removeRecipe = useWeekPlanStore((state) => state.removeRecipe);
  const clearSelectedRecipes = useWeekPlanStore((state) => state.clearSelectedRecipes);

  const regularQuery = useRecipes();
  const searchQuery = useFetchSearchRecipes(searchParam);

  const {
    data: recipeResponse,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = searchParam !== "" ? searchQuery : regularQuery;

  function handlePanelOpen() {
    setPanelOpen((prev) => !prev);
  }

  async function handleCreateMealPlan() {
    if (selectedRecipes.length === 0) return;

    const selectedRecipeIds = selectedRecipes.map((recipe) => recipe.id);

    const request: AddMealPlanRequest = {
      name: "My week plan",
      externalRecipeIds: selectedRecipeIds,
    };

    try {
      const mealPlan = await addMealPlanMutation.mutateAsync(request);

      navigate(`/meal-plan?id=${mealPlan.id}`);
      clearSelectedRecipes();
    } catch (err) {
      console.error(err);
    }
  }

  const allRecipes = recipeResponse?.pages.flatMap((page) => page.recipes) ?? [];

  return (
    <div className="recipes-page">
      <SearchBar
        onSearch={setSearchParam}
      />

      <div className="selected-recipes-panel">
        <div className="selected-recipes-panel-header">
          <button onClick={handlePanelOpen} className="icon-button">
            {panelOpen ? <FaAngleDown /> : <FaAngleUp />}
          </button>

          <p>
            ({selectedRecipes.length}/{maxSelectableRecipes}) recipes selected
          </p>
        </div>

        {panelOpen && selectedRecipes.length > 0 && (
          <>
            <div className="selected-recipes-panel-content">
              <div className="selected-recipe-list">
                {selectedRecipes.map((recipe) => (
                  <div key={recipe.id} className="selected-recipe-list-item">
                    <p className="list-item-text">{recipe.title}</p>

                    <button
                      type="button"
                      className="btn-remove"
                      onClick={() => removeRecipe(recipe.id)}
                      disabled={addMealPlanMutation.isPending}
                    >
                      remove
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="selected-recipes-panel-generate-button">
              <button
                type="button"
                className="button generate-weekplan-button"
                onClick={handleCreateMealPlan}
                disabled={
                  selectedRecipes.length === 0 ||
                  addMealPlanMutation.isPending
                }
              >
                {addMealPlanMutation.isPending ? "Saving..." : "Make weekplan"}
              </button>
            </div>

            {addMealPlanMutation.isError && (
              <p className="error-message">
                Could not create meal plan. Please try again.
              </p>
            )}
          </>
        )}
      </div>

      {isLoading && <div>Loading...</div>}
      {isError && <div>Error: {error.message}</div>}
      {!isLoading && !isError && allRecipes.length === 0 && <div>No recipes found.</div>}

      {!isLoading && !isError && (
        <>
          <div className="recipe-section">
            {allRecipes.map((recipe) => (
              <RecipeContainer
                key={recipe.id}
                recipe={recipe}
              />
            ))}
          </div>

          <button
            className="button load-more-button"
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage || !hasNextPage}
          >
            {isFetchingNextPage ? "Loading..." : "Load more"}
          </button>
        </>
      )}
    </div>
  );
}

export default GenerateRecipesPage
import { FaAngleUp } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa";

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useWeekPlanStore } from "../../stores/weekPlanStore";
import { addMealPlanToUser } from "../../@api/services/MealPlanService";
import type { MealPlanRequest } from '../../@types/meals';

import RecipesSection from './RecipesSection';
import SearchBar from '../../components/search-bar/SearchBar';

import './RecipesPage.css'

function GenerateRecipesPage() {
  const [panelOpen, setPanelOpen] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const navigate = useNavigate();

  const selectedRecipes = useWeekPlanStore((state) => state.selectedRecipes);
  const maxSelectableRecipes = useWeekPlanStore((state) => state.maxSelectableRecipes);
  const removeRecipe = useWeekPlanStore((state) => state.removeRecipe);
  const clearSelectedRecipes = useWeekPlanStore((state) => state.clearSelectedRecipes)

  function handlePanelOpen() {
    setPanelOpen((prev) => !prev);
  }

  async function handleCreateMealPlan() {
    if (selectedRecipes.length === 0) {
      return;
    }

    setIsSaving(true);

    const request: MealPlanRequest = {
      name: "My week plan",
      meals: selectedRecipes.map((recipe) => ({
        recipeId: recipe.id,
        recipeName: recipe.title,
        imageUrl: recipe.imageUrl,
      })),
    };

    try {
      await addMealPlanToUser(request);
      handleViewMealPlan();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
      clearSelectedRecipes();
    }
  }

  function handleViewMealPlan() {
    const selectedRecipeIds = selectedRecipes.map((recipe) => recipe.id);

    if (selectedRecipeIds.length === 0) {
      return;
    }

    navigate(`/meal-plan?ids=${selectedRecipeIds.join(",")}`);
  }

  return (
    <div className="recipes-page">
      <SearchBar />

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
                className="generate-weekplan-button"
                onClick={handleCreateMealPlan}
                disabled={selectedRecipes.length === 0}
              >
                {isSaving ? "Saving..." : "Make weekplan"}
              </button>
            </div>
          </>
        )}
      </div>

      <RecipesSection selectable={true} />
    </div>
  );
}

export default GenerateRecipesPage
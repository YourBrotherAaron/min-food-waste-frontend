import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaAngleUp, FaAngleDown } from "react-icons/fa";

import { useWeekPlanStore } from "../../stores/weekPlanStore";
import { useAddMealPlan } from "../../@hooks/useMealPlan";
import type { AddMealPlanRequest } from "../../@types/meals";

function SelectedRecipesPanel() {
    const [panelOpen, setPanelOpen] = useState(true);

    const navigate = useNavigate();
    const addMealPlanMutation = useAddMealPlan();

    const selectedRecipes = useWeekPlanStore((state) => state.selectedRecipes);
    const maxSelectableRecipes = useWeekPlanStore((state) => state.maxSelectableRecipes);
    const removeRecipe = useWeekPlanStore((state) => state.removeRecipe);
    const clearSelectedRecipes = useWeekPlanStore((state) => state.clearSelectedRecipes);

    async function handleCreateMealPlan() {
        if (selectedRecipes.length === 0) return;

        const request: AddMealPlanRequest = {
            name: "My week plan",
            externalRecipeIds: selectedRecipes.map((recipe) => recipe.id),
        };

        try {
            const mealPlan = await addMealPlanMutation.mutateAsync(request);
            navigate(`/meal-plan?id=${mealPlan.id}`);
            clearSelectedRecipes();
        } catch (err) {
            console.error(err);
        }
    }

    return (
        <div className="selected-recipes-panel">
            <div className="selected-recipes-panel-header">
                <button onClick={() => setPanelOpen((prev) => !prev)} className="icon-button">
                    {panelOpen ? <FaAngleDown /> : <FaAngleUp />}
                </button>
                <p>({selectedRecipes.length}/{maxSelectableRecipes}) recipes selected</p>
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
                            disabled={selectedRecipes.length === 0 || addMealPlanMutation.isPending}
                        >
                            {addMealPlanMutation.isPending ? "Saving..." : "Make weekplan"}
                        </button>
                    </div>

                    {addMealPlanMutation.isError && (
                        <p className="error-message">Could not create meal plan. Please try again.</p>
                    )}
                </>
            )}
        </div>
    );
}

export default SelectedRecipesPanel;

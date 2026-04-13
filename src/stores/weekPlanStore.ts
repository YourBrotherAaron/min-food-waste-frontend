import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { RecipeResponse } from "../@types/recipe";

type WeekPlanStore = {
  selectedRecipes: RecipeResponse[];
  maxSelectableRecipes: number;

  addRecipe: (recipe: RecipeResponse) => void;
  removeRecipe: (recipeId: number) => void;
  clearSelectedRecipes: () => void;
  isSelected: (recipeId: number) => boolean;
};

export const useWeekPlanStore = create<WeekPlanStore>()(
  persist(
    (set, get) => ({
      selectedRecipes: [],
      maxSelectableRecipes: 7,

      addRecipe: (recipe) => {
        const selectedRecipes = get().selectedRecipes;
        const maxSelectableRecipes = get().maxSelectableRecipes;

        const alreadySelected = selectedRecipes.some(
          (savedRecipe) => savedRecipe.id === recipe.id
        );

        if (alreadySelected) return;
        if (selectedRecipes.length >= maxSelectableRecipes) return;

        set({
          selectedRecipes: [...selectedRecipes, recipe],
        });
      },

      removeRecipe: (recipeId) => {
        set((state) => ({
          selectedRecipes: state.selectedRecipes.filter(
            (recipe) => recipe.id !== recipeId
          ),
        }));
      },

      clearSelectedRecipes: () => set({ selectedRecipes: [] }),

      isSelected: (recipeId) => {
        return get().selectedRecipes.some((recipe) => recipe.id === recipeId);
      },
    }),
    {
      name: "week-plan-storage",
    }
  )
);
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { spoonacularIdAsId } from "../@api/services/favoriteService";
import type { RecipeBase } from "../@types/recipe";

type WeekPlanStore = {
  selectedRecipes: RecipeBase[];
  maxSelectableRecipes: number;

  addRecipe: (recipe: RecipeBase) => void;
  removeRecipe: (recipeId: number) => void;
  clearSelectedRecipes: () => void;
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
    }),
    {
      name: "week-plan-storage",
      version: 1,
      // Before version 1, recipes chosen on the favourites page were saved with the wrong ID
      migrate: (saved) => {
        const { selectedRecipes = [] } = (saved ?? {}) as Partial<WeekPlanStore>;
        const recipes = selectedRecipes.map(spoonacularIdAsId);

        return {
          // The same recipe could be chosen twice: from the list and from the favourites
          selectedRecipes: recipes.filter(({ id }, index) => recipes.findIndex((r) => r.id === id) === index),
        } as WeekPlanStore;
      },
    }
  )
);
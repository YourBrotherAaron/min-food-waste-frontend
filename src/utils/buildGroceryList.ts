import type { IngredientResponse } from "../@types/ingredient";
import type { DetailedRecipeResponse } from "../@types/recipe";

export function buildGroceryList(recipes: DetailedRecipeResponse[]): IngredientResponse[] {
    const map = new Map<String, IngredientResponse>();

    for (const recipe of recipes) {
        for (const ingredient of recipe.ingredients) {
            const key = ingredient.name.toLowerCase();
            const existing = map.get(key);

            if (existing && existing.unit === ingredient.unit) {
                map.set(key, {
                    ...existing, 
                    amount: (parseFloat(existing.amount) + parseFloat(ingredient.amount)).toString(),
                });
            } else {
                map.set(key, { ...ingredient });
            }
        }
    }

    return Array.from(map.values());
}
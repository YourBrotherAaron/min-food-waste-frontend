import type { IngredientResponse } from "../@types/ingredient";
import type { DetailedMealResponse } from "../@types/meals";

export function buildGroceryList(recipes: DetailedMealResponse[]): IngredientResponse[] {
    const map = new Map<string, IngredientResponse>();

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
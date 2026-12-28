import type { IngredientResponse } from "./Ingredient";
import type { InstructionResponse } from "./Instruction";

export type RecipeBase = {
    // Always Spoonacular's ID, also for favourites (see spoonacularIdAsId)
    id: number;
    title: string;
    imageUrl: string;
    readyInMinutes: number;
    servings: number;
    summary: string;
    healthScore?: number;
    sourceName?: string;
    sourceUrl?: string;
    diets?: string[];
    // Only the names in a list of recipes, with amounts in a saved recipe
    ingredients?: (string | IngredientResponse)[];
}

export type RecipeResponse = RecipeBase & {
    healthScore: number;
}

export type DetailedRecipeResponse = RecipeBase & {
    externalId: number;
    instructions: InstructionResponse[];
    ingredients: IngredientResponse[];
}
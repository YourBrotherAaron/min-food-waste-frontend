import type { IngredientResponse } from "./ingredient";
import type { InstructionResponse } from "./instruction";

export type RecipeBase = {
    id: number;
    title: string;
    imageUrl: string;
    readyInMinutes: number;
    servings: number;
    summary: string;
    healthScore?: number;
}

export type RecipeResponse = RecipeBase & {
    healthScore: number;
}

export type DetailedRecipeResponse = RecipeBase & {
    externalId: number;
    instructions: InstructionResponse[];
    ingredients: IngredientResponse[];
}
import type { IngredientResponse } from "./Ingredient";
import type { InstructionResponse } from "./Instruction";

export type RecipeBase = {
    id: number;
    title: string;
    imageUrl: string;
    readyInMinutes: number;
    servings: number;
    summary: string;
    healthScore?: number;
    sourceName?: string;
    sourceUrl?: string;
}

export type RecipeResponse = RecipeBase & {
    healthScore: number;
}

export type DetailedRecipeResponse = RecipeBase & {
    externalId: number;
    instructions: InstructionResponse[];
    ingredients: IngredientResponse[];
}
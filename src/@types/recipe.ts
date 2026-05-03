import type { IngredientResponse } from "./ingredient";
import type { InstructionResponse } from "./instruction";

export type RecipeResponse = {
    id: number;
    title: string;
    imageUrl: string;
    readyInMinutes: number;
    servings: number;
    summary: string;
    healthScore: number;
}

export type PagedRecipesResponse = {
    recipes: RecipeResponse[];
    offset: number;
    pageSize: number;
    totalResults: number;
    nextOffset: number;
    hasMore: boolean;
}

export type DetailedRecipeResponse = {
    id: number;
    imageUrl: string;
    title: string;
    readyInMinutes: number;
    servings: number;
    summary: string;
    instructions: InstructionResponse[];
    ingredients: IngredientResponse[];
}
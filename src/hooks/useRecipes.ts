import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchRecipes } from "../api/services/recipeService"
import type { PagedRecipesResponse } from "../@types/recipe";

export const useRecipes = (offset: number) => {
    return useQuery<PagedRecipesResponse, Error>({
        queryKey: ["recipes", offset],
        queryFn: () => fetchRecipes(offset),
        placeholderData: keepPreviousData
    });
}
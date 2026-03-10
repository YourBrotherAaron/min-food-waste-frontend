import { useQuery } from "@tanstack/react-query";
import { fetchRecipes } from "../api/services/recipeService"
import type { PagedRecipesResponse } from "../@types/recipe";

export const useRecipes = () => {
    return useQuery<PagedRecipesResponse, Error>({
        queryKey: ["recipes"],
        queryFn: fetchRecipes,
    });
}
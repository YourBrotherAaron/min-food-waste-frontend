import { useQuery } from "@tanstack/react-query"
import type { DetailedRecipeResponse } from "../@types/recipe"
import { fetchDetailedRecipes } from "../@api/services/recipeService"

export const useDetailedRecipes = (recipeIds: number[]) => {
    return useQuery<DetailedRecipeResponse[], Error>({
        queryKey: ["detailedRecipes", recipeIds],
        queryFn: () => fetchDetailedRecipes(recipeIds),
        enabled: recipeIds.length > 0,
    })
}
import { useInfiniteQuery } from "@tanstack/react-query";

import { fetchRecipes } from "../@api/services/recipeService"

import type { RecipeResponse } from "../@types/recipe";

type RecipesPage = {
    recipes: RecipeResponse[]
}

export const useRecipes = () => {
    return useInfiniteQuery<RecipesPage, Error>({
        queryKey: ["recipes"],
        queryFn: async () => {
            const recipes = await fetchRecipes();
            return { recipes }
        },
        initialPageParam: 1,
        getNextPageParam: (_lastPage, _allPages, lastPageParam) => {
            return (lastPageParam as number) + 1
        }
    })
}
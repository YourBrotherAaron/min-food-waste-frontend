import { useInfiniteQuery } from "@tanstack/react-query";

import { fetchRecipes, fetchSearchRecipes } from "../@api/services/recipeService"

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
        },
        staleTime: 1000 * 60 * 20,
        refetchOnWindowFocus: false
    })
}

export const useFetchSearchRecipes = (name: string) => {
    return useInfiniteQuery<RecipesPage, Error>({
        queryKey: [`recipes-${name}`],
        queryFn: async () => {
            const recipes = await fetchSearchRecipes(name);
            return { recipes }
        },
        initialPageParam: 1,
        getNextPageParam: (_lastPage, _allPages, lastPageParam) => {
            return (lastPageParam as number) + 1
        },
        staleTime: 1000 * 60 * 20,
        refetchOnWindowFocus: false,
        enabled: name.length > 0,
    })
}
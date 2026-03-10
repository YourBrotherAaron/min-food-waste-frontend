import { keepPreviousData, useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { fetchRecipes } from "../api/services/recipeService"
import type { PagedRecipesResponse } from "../@types/recipe";

export const useRecipes = () => {
    return useInfiniteQuery<PagedRecipesResponse, Error>({
        queryKey: ["recipes"],
        queryFn: ({ pageParam }) => fetchRecipes(pageParam as number),
        initialPageParam: 0,
        getNextPageParam: (lastPage) => 
            lastPage.hasMore ? lastPage.nextOffset : undefined,
    })
}
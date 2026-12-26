import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";

import { fetchRecipes, fetchSearchRecipes } from "../@api/services/recipeService"
import { useAuthStore } from "../stores/authStore";

import type { RecipeResponse } from "../@types/recipe";

const TWENTY_MINUTES = 1000 * 60 * 20;

// Every request costs part of the daily limit that all users share, so ask as little as possible
const saveRequests = {
    staleTime: TWENTY_MINUTES,
    gcTime: TWENTY_MINUTES,
    refetchOnWindowFocus: false,
    // The backend answered, so asking again right away gives the same answer
    retry: (failures: number, error: Error) => !(isAxiosError(error) && error.response) && failures < 3,
}

export const useRecipes = () => {
    const userId = useAuthStore((state) => state.user?.id);

    return useQuery<RecipeResponse[], Error>({
        queryKey: ["recipes", userId],
        queryFn: fetchRecipes,
        ...saveRequests,
    })
}

export const useFetchSearchRecipes = (name: string) => {
    const userId = useAuthStore((state) => state.user?.id);

    return useQuery<RecipeResponse[], Error>({
        queryKey: ["recipes", userId, name],
        queryFn: () => fetchSearchRecipes(name),
        enabled: name.length > 0,
        ...saveRequests,
    })
}

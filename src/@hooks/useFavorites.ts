import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchFavorites, addFavorite, removeFavorite } from "../@api/services/favoriteService";
import type { DetailedRecipeResponse } from "../@types/recipe";

export const useFavorites = () => {
    return useQuery<DetailedRecipeResponse[], Error>({
        queryKey: ["favorites"],
        queryFn: fetchFavorites,
    });
}

export const useAddFavorite = () => {
    const queryClient = useQueryClient();

    return useMutation<DetailedRecipeResponse, Error, number>({
        mutationFn: addFavorite,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["favorites"] });
        }
    });
}

export const useRemoveFavorite = () => {
    const queryClient = useQueryClient();

    return useMutation<void, Error, number>({
        mutationFn: removeFavorite,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["favorites"] });
        }
    });
}

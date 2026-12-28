import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchFavorites, addFavorite, removeFavorite } from "../@api/services/favoriteService";
import type { DetailedRecipeResponse } from "../@types/recipe";

export const useFavorites = () => {
    return useQuery<DetailedRecipeResponse[], Error>({
        queryKey: ["favorites"],
        queryFn: fetchFavorites,
    });
}

const useAddFavorite = () => {
    const queryClient = useQueryClient();

    return useMutation<DetailedRecipeResponse, Error, number>({
        mutationFn: addFavorite,
        // Returned, so the change is only finished when the list is up to date
        onSettled: () => queryClient.invalidateQueries({ queryKey: ["favorites"] }),
    });
}

const useRemoveFavorite = () => {
    const queryClient = useQueryClient();

    return useMutation<void, Error, number>({
        mutationFn: removeFavorite,
        // Returned, so the change is only finished when the list is up to date
        onSettled: () => queryClient.invalidateQueries({ queryKey: ["favorites"] }),
    });
}

// Whether a recipe is a favourite, and a way to change that
export const useIsFavorite = (recipeId: number) => {
    const { data: favorites } = useFavorites();
    const add = useAddFavorite();
    const remove = useRemoveFavorite();

    const isSaved = favorites?.some(({ id }) => id === recipeId) ?? false;
    // While saving, show the new state. After that the list decides, so a failed change goes back by itself.
    const isFavorite = (isSaved || add.isPending) && !remove.isPending;

    function toggle() {
        if (add.isPending || remove.isPending) return;

        add.reset();
        remove.reset();
        if (isSaved) remove.mutate(recipeId);
        else add.mutate(recipeId);
    }

    // A recipe that was already saved in another tab gives an error too, but then the list is right again
    const hasFailed = (add.isError && !isSaved) || (remove.isError && isSaved);

    return { isFavorite, toggle, hasFailed };
}

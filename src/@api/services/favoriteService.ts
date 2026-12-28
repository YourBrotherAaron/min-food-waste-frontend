import { axiosClient } from "../axiosClient";
import type { DetailedRecipeResponse } from "../../@types/recipe";

// The backend sends its own ID in `id` and Spoonacular's in `externalId`. All other recipes have
// Spoonacular's ID in `id`, so with this change a recipe has the same ID on every page.
export const spoonacularIdAsId = <T extends { id: number, externalId?: number }>(recipe: T): T => ({
    ...recipe,
    id: recipe.externalId ?? recipe.id,
});

export const fetchFavorites = async (): Promise<DetailedRecipeResponse[]> => {
    const response = await axiosClient.get<DetailedRecipeResponse[]>('/favorites/me');
    return response.data.map(spoonacularIdAsId);
}

export const addFavorite = async (externalId: number): Promise<DetailedRecipeResponse> => {
    const response = await axiosClient.post<DetailedRecipeResponse>(`/favorites/${externalId}`);
    return spoonacularIdAsId(response.data);
}

export const removeFavorite = async (externalId: number): Promise<void> => {
    await axiosClient.delete(`/favorites/${externalId}`);
}

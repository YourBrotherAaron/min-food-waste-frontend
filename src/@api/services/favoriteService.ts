import { axiosClient } from "../axiosClient";
import type { DetailedRecipeResponse } from "../../@types/recipe";

export const fetchFavorites = async (): Promise<DetailedRecipeResponse[]> => {
    const response = await axiosClient.get<DetailedRecipeResponse[]>('/favorites/me');
    return response.data;
}

export const addFavorite = async (externalId: number): Promise<DetailedRecipeResponse> => {
    const response = await axiosClient.post<DetailedRecipeResponse>(`/favorites/${externalId}`);
    return response.data;
}

export const removeFavorite = async (externalId: number): Promise<void> => {
    await axiosClient.delete(`/favorites/${externalId}`);
}

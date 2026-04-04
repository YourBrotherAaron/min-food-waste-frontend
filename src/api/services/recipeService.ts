import { axiosClient } from "../axiosClient";
import type { DetailedRecipeResponse, PagedRecipesResponse } from "../../@types/recipe";

export const fetchRecipes = async (
    offset: number = 0
): Promise<PagedRecipesResponse> => {
    const response = await axiosClient.get<PagedRecipesResponse>(
        '/recipes/load-recipes',
        {
            params: {
                offset
            }
        }
    )

    return response.data;
}

export const fetchDetailedRecipes = async (
    recipes: number[]
): Promise<DetailedRecipeResponse[]> => {
    const response = await axiosClient.get<DetailedRecipeResponse[]>(
        '/recipes/bulk', 
        {
            params: {
                ids: recipes.join(",")
            }
        }
    )

    return response.data;
}

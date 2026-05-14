import { axiosClient } from "../axiosClient";
import type { 
    DetailedRecipeResponse, 
    RecipeResponse 
} from "../../@types/recipe";

export const fetchRecipes = async (): Promise<RecipeResponse[]> => {
    const response = await axiosClient.get<RecipeResponse[]>(
        '/recipes/load-recipes',
    )

    return response.data;
}

export const fetchSearchRecipes = async (name: string): Promise<RecipeResponse[]> => {
    const response = await axiosClient.get<RecipeResponse[]>(
        '/recipes/search',
        {
            params: {
                value: name
            }
        }
    )

    return response.data;
}

export const fetchDetailedRecipes = async (
    recipesIds: number[]
): Promise<DetailedRecipeResponse[]> => {
    const response = await axiosClient.get<DetailedRecipeResponse[]>(
        '/recipes/bulk', 
        {
            params: {
                ids: recipesIds.join(",")
            }
        }
    )

    return response.data;
}

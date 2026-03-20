import axios from "axios";
import type { DetailedRecipeResponse, PagedRecipesResponse } from "../../@types/recipe";

export const fetchRecipes = async (
    offset: number = 0
): Promise<PagedRecipesResponse> => {
    const response = await axios.get<PagedRecipesResponse>(
        'http://localhost:8080/api/recipes/load-recipes',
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
    const response = await axios.get<DetailedRecipeResponse[]>(
        'http://localhost:8080/api/recipes/bulk', 
        {
            params: {
                ids: recipes.join(",")
            }
        }
    )

    return response.data;
}

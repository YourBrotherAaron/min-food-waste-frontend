import axios from "axios";
import type { PagedRecipesResponse } from "../../@types/recipe";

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

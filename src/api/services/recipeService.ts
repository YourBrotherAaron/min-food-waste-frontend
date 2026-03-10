import axios from "axios";
import type { PagedRecipesResponse } from "../../@types/recipe";

export const fetchRecipes = async (): Promise<PagedRecipesResponse> => {
    const response = await axios.get<PagedRecipesResponse>(
        'http://localhost:8080/api/recipes/load-recipes'
    )

    return response.data;
}
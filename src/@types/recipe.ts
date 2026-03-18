export type RecipeResponse = {
    id: number;
    title: string;
    imageUrl: string;
    readyInMinutes: number;
    servings: number;
    summary: string;
    healthScore: number;
}

export type PagedRecipesResponse = {
    recipes: RecipeResponse[];
    offset: number;
    pageSize: number;
    totalResults: number;
    nextOffset: number;
    hasMore: boolean;
}

export type BulkDetailerRecipesResponse = {
    
}

export type DetailedRecipeResponse = {

}
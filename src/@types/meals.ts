
export type MealPlanResponse = {
    id: number;
    name: string;
    createdAt: Date;
    meals: MealResponse[];
}

export type MealResponse = {
    id: number;
    recipeId: number;
    recipeName: string;
    imageUrl: string;
}

export type MealPlanRequest = {
    name: string;
    meals: MealRequest[]
}

export type MealRequest = {
    recipeId: number;
    recipeName: string;
    imageUrl: string;
}
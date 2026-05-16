import type { InstructionResponse } from './instruction'
import type { IngredientResponse } from './ingredient'

export type MealPlanResponse = {
    id: number
    name: string
    lastOpened: string
    createdAt: string
    meals: DetailedMealResponse[]
}

export type DetailedMealResponse = {
    id: number
    externalId: number
    imageUrl?: string
    title: string
    readyInMinutes: number
    servings: number
    summary?: string
    instructions: InstructionResponse[]
    ingredients: IngredientResponse[]
}

export type AddMealPlanRequest = {
    name: string
    externalRecipeIds: number[]
}

export type UpdateUserMealPlanRequest = {
    mealPlanId: number;
    name: string;
}
import { axiosClient } from "../axiosClient";
import type { MealPlanResponse, AddMealPlanRequest, UpdateUserMealPlanRequest } from '../../@types/meals';


export const fetchUserMealplan = async (): Promise<MealPlanResponse[]> => {
    const response = await axiosClient.get<MealPlanResponse[]>(
        '/meal-plan/me',
    )
    return response.data;
}

export const fetchMealPlanById = async (
    mealPlanId: number
): Promise<MealPlanResponse> => {
    const response = await axiosClient.get<MealPlanResponse>(
        `/meal-plan/${mealPlanId}`
    )

    return response.data;
}

export const addMealPlanToUser = async (request: AddMealPlanRequest): Promise<MealPlanResponse> => {
    const response = await axiosClient.post<MealPlanResponse>(
        '/meal-plan',
        request
    );
    return response.data;
}

export const updateUserMealPlan = async (request: UpdateUserMealPlanRequest): Promise<void> => {
    await axiosClient.patch('/meal-plan/me', request);
}
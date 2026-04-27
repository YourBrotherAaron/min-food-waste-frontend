import { axiosClient } from "../axiosClient";
import type { MealPlanResponse, MealPlanRequest } from '../../@types/meals';


export const fetchUserMealplan = async (): Promise<MealPlanResponse[]> => {
    const response = await axiosClient.get<MealPlanResponse[]>(
        '/meal-plan/me',
    )
    return response.data;
}

export const addMealPlanToUser = async (request: MealPlanRequest): Promise<MealPlanResponse> => {
    const response = await axiosClient.post<MealPlanResponse>(
        '/meal-plan',
        request
    );
    return response.data;
}
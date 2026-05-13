import { useMutation, useQuery, useQueryClient  } from "@tanstack/react-query";
import { fetchUserMealplan, fetchMealPlanById, addMealPlanToUser } from "../@api/services/MealPlanService";
import type { MealPlanResponse, AddMealPlanRequest } from "../@types/meals";

export const useMealPlans = () => {
    return useQuery<MealPlanResponse[], Error>({
        queryKey: ["meal-plans"],
        queryFn: fetchUserMealplan,
    });
}

export const useFetchMealPlanById = (mealPlanId: number) => {
        return useQuery<MealPlanResponse, Error>({
        queryKey: ["meal-plan", mealPlanId],
        queryFn: () => fetchMealPlanById(mealPlanId),
        enabled: Number.isInteger(mealPlanId) && mealPlanId > 0,
        staleTime: 1000 * 60 * 5
    });
}

export const useAddMealPlan = () => {
    const queryclient = useQueryClient()

    return useMutation<MealPlanResponse, Error, AddMealPlanRequest>({
        mutationFn: addMealPlanToUser,
        onSuccess: () => {
            queryclient.invalidateQueries({ queryKey: ["meal-plans"] })
        }
    })
}
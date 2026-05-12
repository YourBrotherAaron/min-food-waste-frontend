import { useMutation, useQuery, useQueryClient  } from "@tanstack/react-query";
import { fetchUserMealplan, addMealPlanToUser } from "../@api/services/MealPlanService";
import type { MealPlanResponse, AddMealPlanRequest } from "../@types/meals";

export const useMealPlans = () => {
    return useQuery<MealPlanResponse[], Error>({
        queryKey: ["meal-plans"],
        queryFn: fetchUserMealplan,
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
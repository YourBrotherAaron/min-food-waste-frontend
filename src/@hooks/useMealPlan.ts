import { useMutation, useQuery, useQueryClient  } from "@tanstack/react-query";
import { fetchUserMealplan, fetchMealPlanById, addMealPlanToUser, updateUserMealPlan } from "../@api/services/MealPlanService";
import type { MealPlanResponse, AddMealPlanRequest, UpdateUserMealPlanRequest } from "../@types/meals";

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
        enabled: Number.isInteger(mealPlanId) && mealPlanId > 0
    });
}

export const useAddMealPlan = () => {
    const queryClient = useQueryClient()

    return useMutation<MealPlanResponse, Error, AddMealPlanRequest>({
        mutationFn: addMealPlanToUser,
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ["meal-plans"] })
        }
    })
}

export const useUpdateUserMealPlan = () => {
    const queryClient = useQueryClient();

    return useMutation<void, Error, UpdateUserMealPlanRequest>({
        mutationFn: updateUserMealPlan,
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ["meal-plans"] });
            // The page of the plan shows the name too
            void queryClient.invalidateQueries({ queryKey: ["meal-plan"] });
        }
    });
}
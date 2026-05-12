import { useQuery  } from "@tanstack/react-query";
import { fetchUserMealplan } from "../@api/services/MealPlanService";
import type { MealPlanResponse } from "../@types/meals";

export const useMealPlans = () => {
    return useQuery<MealPlanResponse[], Error>({
        queryKey: ["meal-plans"],
        queryFn: fetchUserMealplan,
    });
}
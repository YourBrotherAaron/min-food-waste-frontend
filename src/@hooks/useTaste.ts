import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { fetchTaste, saveTaste } from "../@api/services/tasteService";
import { useAuthStore } from "../stores/authStore";
import type { Taste } from "../@types/taste";

// The user is part of the key: someone else can log in without a page reload
export const useTaste = () => {
    const userId = useAuthStore((state) => state.user?.id);

    return useQuery<Taste, Error>({
        queryKey: ["taste", userId],
        queryFn: fetchTaste,
        refetchOnWindowFocus: false,
    });
}

export const useSaveTaste = () => {
    const queryClient = useQueryClient();
    const userId = useAuthStore((state) => state.user?.id);

    return useMutation({
        mutationFn: saveTaste,
        onSuccess: (saved) => {
            queryClient.setQueryData(["taste", userId], saved);
            // The old recipes may contain something the user just said they can't eat
            queryClient.removeQueries({ queryKey: ["recipes", userId] });
        },
    });
}

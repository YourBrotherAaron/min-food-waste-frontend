import { useMutation } from "@tanstack/react-query";
import { updateProfile, changePassword } from "../@api/services/accountService";
import { useAuthStore } from "../stores/authStore";

export const useUpdateProfile = () => {
    const setUser = useAuthStore((state) => state.setUser);

    return useMutation({
        mutationFn: updateProfile,
        onSuccess: (data) => {
            setUser({ id: data.id, name: data.name, email: data.email });
        }
    });
}

export const useChangePassword = () =>
    useMutation({ mutationFn: changePassword });

import { useMutation } from "@tanstack/react-query";
import { updateProfile, changePassword } from "../@api/services/accountService";
import { useAuthStore } from "../stores/authStore";

export const useUpdateProfile = () => {
    const setAuth = useAuthStore((state) => state.setAuth);

    return useMutation({
        mutationFn: updateProfile,
        onSuccess: (data) => {
            setAuth(
                { id: data.id, name: data.name, email: data.email },
                data.token
            );
        }
    });
}

export const useChangePassword = () =>
    useMutation({ mutationFn: changePassword });

import { useMutation } from "@tanstack/react-query";
import { updateProfile, changePassword, updateUnits } from "../@api/services/accountService";
import { confirmEmailChange, getCurrentUser } from "../@api/services/authService";
import { useAuthStore } from "../stores/authStore";

export const useUpdateProfile = () => {
    const setUser = useAuthStore((state) => state.setUser);

    return useMutation({
        mutationFn: updateProfile,
        onSuccess: (data) => {
            setUser({ id: data.id, name: data.name, email: data.email, units: data.units });
        }
    });
}

export const useUpdateUnits = () => {
    const setUser = useAuthStore((state) => state.setUser);

    return useMutation({
        mutationFn: updateUnits,
        onSuccess: ({ id, name, email, units }) => setUser({ id, name, email, units }),
    });
}

export const useChangePassword = () =>
    useMutation({ mutationFn: changePassword });

export const useConfirmEmailChange = () =>
    useMutation({
        mutationFn: confirmEmailChange,
        onSuccess: () => {
            // The link may be opened in a browser that isn't logged in, or as someone else, so ask who this is
            const { isLoggedIn, setUser } = useAuthStore.getState();
            if (isLoggedIn()) {
                getCurrentUser()
                    .then(({ id, name, email, units }) => setUser({ id, name, email, units }))
                    .catch(() => { /* The new address shows up after the next login */ });
            }
        },
    });

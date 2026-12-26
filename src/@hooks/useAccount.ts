import { useMutation } from "@tanstack/react-query";
import { updateProfile, changePassword } from "../@api/services/accountService";
import { confirmEmailChange, getCurrentUser } from "../@api/services/authService";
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

export const useConfirmEmailChange = () =>
    useMutation({
        mutationFn: confirmEmailChange,
        onSuccess: () => {
            // The link may be opened in a browser that isn't logged in, or as someone else, so ask who this is
            const { isLoggedIn, setUser } = useAuthStore.getState();
            if (isLoggedIn()) {
                getCurrentUser()
                    .then(({ id, name, email }) => setUser({ id, name, email }))
                    .catch(() => { /* The new address shows up after the next login */ });
            }
        },
    });

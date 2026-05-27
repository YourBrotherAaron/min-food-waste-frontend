import { useMutation } from "@tanstack/react-query";
import { updateProfile, changePassword } from "../@api/services/accountService";

export const useUpdateProfile = () =>
    useMutation({ mutationFn: updateProfile });

export const useChangePassword = () =>
    useMutation({ mutationFn: changePassword });

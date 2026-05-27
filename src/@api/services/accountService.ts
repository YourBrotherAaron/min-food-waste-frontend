import { axiosClient } from "../axiosClient";
import type { AuthResponse } from "../../@types/Authorization";

type UpdateProfileRequest = {
    email: string;
    name: string;
};

type ChangePasswordRequest = {
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;
};

export const updateProfile = (request: UpdateProfileRequest): Promise<AuthResponse> =>
    axiosClient.patch<AuthResponse>('/users/me/update', request).then((res) => res.data);

export const changePassword = (request: ChangePasswordRequest): Promise<void> =>
    axiosClient.patch('/users/me/update-password', request).then(() => {});

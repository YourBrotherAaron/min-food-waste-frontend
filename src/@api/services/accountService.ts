import { axiosClient } from "../axiosClient";
import type { AuthResponse } from "../../@types/Authorization";
import type { Units } from "../../@types/units";

type UpdateProfileRequest = {
    name: string;
    // Only for a different email address
    email?: string;
    currentPassword?: string;
};

type ChangePasswordRequest = {
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;
};

export const updateProfile = (request: UpdateProfileRequest): Promise<AuthResponse> =>
    axiosClient.patch<AuthResponse>('/users/me/update', request).then((res) => res.data);

export const updateUnits = (units: Units): Promise<AuthResponse> =>
    axiosClient.put<AuthResponse>('/users/me/units', { units }).then((res) => res.data);

export const changePassword = (request: ChangePasswordRequest): Promise<void> =>
    axiosClient.patch('/users/me/update-password', request).then(() => {});

export const deleteAccount = (password: string): Promise<void> =>
    axiosClient.post('/users/me/delete', { password }).then(() => {});

import { axiosClient } from "../axiosClient";

type UpdateProfileRequest = {
    email: string;
    name: string;
};

type ChangePasswordRequest = {
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;
};

export const updateProfile = (request: UpdateProfileRequest): Promise<void> =>
    axiosClient.patch('/users/me/update', request).then(() => {});

export const changePassword = (request: ChangePasswordRequest): Promise<void> =>
    axiosClient.patch('/users/me/update-password', request).then(() => {});

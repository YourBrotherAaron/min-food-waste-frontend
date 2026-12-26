import { axiosClient } from "../axiosClient";
import { withSessionLock } from "../session";
import type { AuthResponse, LoginRequest, ResetPasswordRequest, UpdateUserRequest, VerifyEmailRequest } from "../../@types/Authorization";

// Sends an email with a link. The answer is the same whether or not the address already has an account.
export const signup = async (email: string): Promise<void> => {
    await axiosClient.post('/auth/register', { email });
}

export const verifyEmail = async (request: VerifyEmailRequest): Promise<AuthResponse> => {
    const response = await axiosClient.post<AuthResponse>(
        '/auth/verify-email',
        request
    );
    return response.data;
}

export const confirmEmailChange = async (token: string): Promise<void> => {
    await axiosClient.post('/auth/confirm-email-change', { token });
}

// The answer is the same whether or not the address has an account
export const forgotPassword = async (email: string): Promise<void> => {
    await axiosClient.post('/auth/forgot-password', { email });
}

export const resetPassword = async (request: ResetPasswordRequest): Promise<AuthResponse> => {
    const response = await axiosClient.post<AuthResponse>(
        '/auth/reset-password',
        request
    );
    return response.data;
}

export const getCurrentUser = async (): Promise<AuthResponse> => {
    const response = await axiosClient.get<AuthResponse>('/users/me');
    return response.data;
}

export const login = async (request: LoginRequest): Promise<AuthResponse> => {
    const response = await axiosClient.post<AuthResponse>(
        '/auth/login',
        request
    );
    return response.data
}

export const logout = async (): Promise<void> => {
    // Waits for a refresh that is still running, so it can't log the user back in
    await withSessionLock(() => axiosClient.post('/auth/logout'));
}

export const updateUser = async (request: UpdateUserRequest): Promise<AuthResponse> => {
    const response = await axiosClient.patch<AuthResponse>(
        '/users/me/update',
        request
    );
    return response.data;
}
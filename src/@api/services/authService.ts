import { axiosClient } from "../axiosClient";
import { withSessionLock } from "../session";
import type { AuthResponse, SignupRequest, LoginRequest, UpdateUserRequest } from "../../@types/Authorization";

export const signup = async (request: SignupRequest): Promise<AuthResponse> => {
    const response = await axiosClient.post<AuthResponse>(
        '/auth/register',
        request
    );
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
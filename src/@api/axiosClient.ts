import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "../stores/authStore";
import { refreshSession } from "./session";

type RetryableRequest = InternalAxiosRequestConfig & { retried?: boolean };

export const axiosClient = axios.create({
    baseURL: "/api",
    withCredentials: true,
});

// A 401 from these is about the login itself, not about an expired access token
const isAuthRequest = (request: RetryableRequest) => request.url?.startsWith("/auth/");

axiosClient.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const status = error.response?.status;
        const request = error.config as RetryableRequest | undefined;

        if (status === 401 && request && !request.retried && !isAuthRequest(request)) {
            request.retried = true;

            try {
                await refreshSession();
            } catch (refreshError) {
                // Only a 401 means the session is over. After a network or server error the user stays logged in.
                if (axios.isAxiosError(refreshError) && refreshError.response?.status === 401) {
                    useAuthStore.getState().clearUser();
                }
                throw error;
            }

            return axiosClient(request);
        }

        if (status === 401) {
            useAuthStore.getState().clearUser();
        }

        if (status === 404) {
            window.location.href = '/not-found';
        }

        if (status === 503) {
            window.location.href = '/503';
        }

        throw error;
    }
)

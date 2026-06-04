import axios from "axios";
import { useAuthStore } from "../stores/authStore";

export const axiosClient = axios.create({
    baseURL: "/api",
});

axiosClient.interceptors.request.use((config) => {
    const token = useAuthStore.getState().token;

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
})

axiosClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;

        if (status === 401) {
            useAuthStore.getState().clearAuth();
        }

        if (status === 404) {
            window.location.href = '/not-found';
        }

        if (status === 503) {
            window.location.href = '/503';
        }

        return Promise.reject(error);
    }
)
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "../stores/authStore"
import { login, signup, updateUser } from '../@api/services/authService'

import type { SignupRequest, LoginRequest, AuthResponse, UpdateUserRequest } from '../@types/Authorization'

export const useAuth = () => {
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const setAuth = useAuthStore((state) => state.setAuth)
    const clearAuth = useAuthStore((state) => state.clearAuth)
    
    const handleLogin = async (request: LoginRequest) => {
        setIsLoading(true)
        setError('')

        return login(request)
            .then((data) => {
                handleAuthSuccess(data)
                return data
            })
            .catch((error) => {
                if (!error.response) {
                    setError("Could not connect to the server. Please try again later.");
                    throw error;
                }

                switch (error.response.status) {
                    case 401:
                        setError("Email or password is incorrect.")
                        break
                    case 500:
                        setError("Something went wrong. Please try again later.")
                        break
                    default:
                        setError("Something went wrong. Please try again.")
                        break
                }
                throw error
            })
            .finally(() => {
                setIsLoading(false)
            })
    }

    const handleSignup = async (request: SignupRequest) => {    
        setIsLoading(true)
        setError('')

        return signup(request)
            .then((data) => {
                handleAuthSuccess(data)
                return data
            })
            .catch((error) => {
                if (!error.response) {
                    setError("Could not connect to the server. Please try again later.");
                    throw error;
                }

                switch (error.response.status) {
                case 409:
                    setError("An account with this email already exists.")
                    break
                case 500:
                    setError("Something went wrong. Please try again later.")
                    break
                default:
                    setError("Something went wrong. Please try again.")
                    break
                }
                throw error
            })
            .finally(() => {
                setIsLoading(false)
            })
    }

    const handleLogout = () => {
        clearAuth();
    }

    const handleAuthSuccess = (data: AuthResponse) => {
        setAuth(
            {
                id: data.id,
                name: data.name,
                email: data.email
            },
            data.token
        )
    }

    return {
        error,
        isLoading,
        handleLogin,
        handleSignup,
        handleLogout,
    }
}

export const useUpdateUser = () => {
    const setAuth = useAuthStore((state) => state.setAuth);

    return useMutation<AuthResponse, Error, UpdateUserRequest>({
        mutationFn: updateUser,
        onSuccess: (data) => {
            setAuth(
                { id: data.id, name: data.name, email: data.email },
                data.token
            );
        }
    });
}
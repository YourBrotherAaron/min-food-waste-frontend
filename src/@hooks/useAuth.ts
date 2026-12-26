import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "../stores/authStore"
import { login, signup, verifyEmail, logout, updateUser } from '../@api/services/authService'

import type { LoginRequest, AuthResponse, UpdateUserRequest, VerifyEmailRequest } from '../@types/Authorization'

export const useAuth = () => {
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const setUser = useAuthStore((state) => state.setUser)
    const clearUser = useAuthStore((state) => state.clearUser)
    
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
                    case 403:
                        // The email address isn't confirmed yet: the login form shows what to do
                        break
                    case 429:
                        setError("Too many attempts. Please wait a few minutes and try again.")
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

    const handleSignup = async (email: string) => {
        setIsLoading(true)
        setError('')

        return signup(email)
            .catch((error) => {
                if (!error.response) {
                    setError("Could not connect to the server. Please try again later.");
                    throw error;
                }

                switch (error.response.status) {
                    case 429:
                        setError("Too many attempts. Please wait a few minutes and try again.")
                        break
                    default:
                        setError("Something went wrong. Please try again later.")
                        break
                }
                throw error
            })
            .finally(() => {
                setIsLoading(false)
            })
    }

    const handleVerifyEmail = async (request: VerifyEmailRequest) => {
        setIsLoading(true)
        setError('')

        return verifyEmail(request)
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
                    case 400:
                        setError("This link is invalid or has expired. Create your account again to get a new one.")
                        break
                    default:
                        setError("Something went wrong. Please try again later.")
                        break
                }
                throw error
            })
            .finally(() => {
                setIsLoading(false)
            })
    }

    const handleLogout = async () => {
        await logout();
        clearUser();
    }

    const handleAuthSuccess = (data: AuthResponse) => {
        setUser({ 
            id: data.id, 
            name: data.name, 
            email: data.email 
        })
    }

    return {
        error,
        isLoading,
        handleLogin,
        handleSignup,
        handleVerifyEmail,
        handleLogout,
    }
}

export const useUpdateUser = () => {
    const setUser = useAuthStore((state) => state.setUser);

    return useMutation<AuthResponse, Error, UpdateUserRequest>({
        mutationFn: updateUser,
        onSuccess: (data) => {
            setUser({ id: data.id, name: data.name, email: data.email });
        }
    });
}
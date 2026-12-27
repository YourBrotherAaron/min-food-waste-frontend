import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "../stores/authStore"
import { login, signup, verifyEmail, forgotPassword, resetPassword, logout, updateUser } from '../@api/services/authService'

import type { LoginRequest, AuthResponse, ResetPasswordRequest, UpdateUserRequest, VerifyEmailRequest } from '../@types/Authorization'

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

    // For the requests that make the backend send an email with a link
    const requestLink = async (request: () => Promise<void>) => {
        setIsLoading(true)
        setError('')

        return request()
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

    const handleSignup = (email: string) => requestLink(() => signup(email))

    const handleForgotPassword = (email: string) => requestLink(() => forgotPassword(email))

    // For the pages behind those links, which log the user in
    const submitLink = async (request: () => Promise<AuthResponse>, howToGetANewLink: string) => {
        setIsLoading(true)
        setError('')

        return request()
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
                        setError(`This link is invalid or has expired. ${howToGetANewLink}`)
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

    const handleVerifyEmail = (request: VerifyEmailRequest) =>
        submitLink(() => verifyEmail(request), "Create your account again to get a new one.")

    const handleResetPassword = (request: ResetPasswordRequest) =>
        submitLink(() => resetPassword(request), "Ask for a new one below.")

    const handleLogout = async () => {
        await logout();
        clearUser();
    }

    const handleAuthSuccess = (data: AuthResponse) => {
        setUser({ 
            id: data.id, 
            name: data.name, 
            email: data.email,
            units: data.units,
        })
    }

    return {
        error,
        isLoading,
        handleLogin,
        handleSignup,
        handleVerifyEmail,
        handleForgotPassword,
        handleResetPassword,
        handleLogout,
    }
}

export const useUpdateUser = () => {
    const setUser = useAuthStore((state) => state.setUser);

    return useMutation<AuthResponse, Error, UpdateUserRequest>({
        mutationFn: updateUser,
        onSuccess: (data) => {
            setUser({ id: data.id, name: data.name, email: data.email, units: data.units });
        }
    });
}
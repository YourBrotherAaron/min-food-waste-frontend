import { create } from "zustand";
import { persist } from "zustand/middleware";

type User = {
    id: number;
    name: string;
    email: string;
}

type AuthStore = {
    user: User | null;
    token: string | null;

    setAuth: (user: User, token: string) => void;
    clearAuth: () => void;
    isLoggedIn: () => boolean;
}

export const useAuthStore = create<AuthStore>()(
    // keeps the user logged in accross page refresh
    persist(
        (set, get) => ({
            user: null,
            token: null,

            setAuth: (user, token) => set({ user, token }),
            clearAuth: () => set({ user: null, token: null }),
            isLoggedIn: () => get().token !== null,
        }),
        {
            name: "auth-storage", // key in localStorage
        }
    )
)
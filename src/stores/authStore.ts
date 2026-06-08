import { create } from "zustand";
import { persist } from "zustand/middleware";

type User = {
    id: number;
    name: string;
    email: string;
}

type AuthStore = {
    user: User | null;

    setUser: (user: User) => void;
    clearUser: () => void;
    isLoggedIn: () => boolean;
}

export const useAuthStore = create<AuthStore>()(
    persist(
        (set, get) => ({
            user: null,

            setUser: (user) => set({ user }),
            clearUser: () => set({ user: null }),
            isLoggedIn: () => get().user !== null,
        }),
        {
            name: "auth-storage",
        }
    )
)
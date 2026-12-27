import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Units } from "../@types/units";

type User = {
    id: number;
    name: string;
    email: string;
    // Not there for someone who logged in before this setting existed
    units?: Units;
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

export const useUnits = (): Units => useAuthStore((state) => state.user?.units ?? "METRIC");

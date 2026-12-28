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
    // To tell the user that it worked, after the settings page is gone. A reload forgets it.
    accountDeleted: boolean;

    setUser: (user: User) => void;
    clearUser: () => void;
    clearDeletedUser: () => void;
    isLoggedIn: () => boolean;
}

export const useAuthStore = create<AuthStore>()(
    persist(
        (set, get) => ({
            user: null,
            accountDeleted: false,

            setUser: (user) => set({ user, accountDeleted: false }),
            clearUser: () => set({ user: null }),
            clearDeletedUser: () => set({ user: null, accountDeleted: true }),
            isLoggedIn: () => get().user !== null,
        }),
        {
            name: "auth-storage",
            partialize: ({ user }) => ({ user }),
        }
    )
)

export const useUnits = (): Units => useAuthStore((state) => state.user?.units ?? "METRIC");

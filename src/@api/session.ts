import axios from "axios";

const MAX_ATTEMPTS = 3;
const RETRY_DELAY_MS = 500;

let ongoingRefresh: Promise<void> | null = null;

// Runs one session change at a time across all tabs, because they share the same cookies.
// Browsers without Web Locks (or pages on plain http) rely on the backend's 409 answer instead.
export const withSessionLock = async <T>(action: () => Promise<T>): Promise<T> => {
    if (!navigator.locks) {
        return action();
    }
    return navigator.locks.request("auth-session", action);
}

const requestRefresh = async (): Promise<void> => {
    for (let attempt = 1; ; attempt++) {
        try {
            // Plain axios: a failed refresh must not start another refresh
            await axios.post("/api/auth/refresh");
            return;
        } catch (error) {
            // 409: another request just replaced the token, so the next attempt sends the new cookie
            const justReplaced = axios.isAxiosError(error) && error.response?.status === 409;
            if (!justReplaced || attempt === MAX_ATTEMPTS) {
                throw error;
            }
            await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
        }
    }
}

// Requests that fail at the same time share one refresh
export const refreshSession = (): Promise<void> => {
    ongoingRefresh ??= withSessionLock(requestRefresh).finally(() => {
        ongoingRefresh = null;
    });
    return ongoingRefresh;
}

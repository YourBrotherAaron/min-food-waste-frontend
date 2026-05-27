export type AuthResponse = {
    id: number;
    name: string;
    email: string;
    token: string;
}

export type SignupRequest = {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export type LoginRequest = {
    email: string;
    password: string;
}

export type UpdateUserRequest = {
    email?: string;
    name?: string;
}
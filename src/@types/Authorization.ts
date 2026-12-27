import type { Units } from './units';

export type AuthResponse = {
    id: number;
    name: string;
    email: string;
    units: Units;
}

export type VerifyEmailRequest = {
    token: string;
    name: string;
    password: string;
    confirmPassword: string;
}

export type ResetPasswordRequest = {
    token: string;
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
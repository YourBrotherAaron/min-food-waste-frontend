import axios from "axios";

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

export const signup = async (request: SignupRequest): Promise<AuthResponse> => {
    const response = await axios.post<AuthResponse>(
        'http://localhost:8080/api/auth/signup',
        request
    );
    return response.data;
}

export const login = async (email: string, password: string): Promise<AuthResponse> => {
    const response = await axios.post<AuthResponse>(
        'http://localhost:8080/api/auth/login',
        { email, password }
    );
    return response.data
}
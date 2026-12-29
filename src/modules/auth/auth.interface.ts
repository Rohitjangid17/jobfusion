export interface LoginPayload {
    email: string;
    password: string;
    rememberMe: boolean;
}

export interface LoginResponse {
    success: boolean;
    message: string;
    data: {
        user: LoginUser;
        accessToken: string;
        refreshToken: string;
    };
}

export interface LoginUser {
    id: string;
    name: string;
    email: string;
    role: string;
    company_id: string;
}
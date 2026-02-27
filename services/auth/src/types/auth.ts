export interface SignupDto {
    email: string;
    password: string;
    full_name: string;
}

export interface LoginDto {
    email: string;
    password: string;
}

export interface TokenResponse {
    accessToken: string;
    refreshToken: string;
    user: {
        id: string;
        email?: string;
        full_name?: string;
        role?: string;
    };
}

export interface UserResponse {
    id: string;
    email: string;
    full_name: string;
    is_verified: boolean;
    created_at: Date;
}

export interface User {
    id: string;
    username: string;
    email: string;
    full_name: string;
    role_id: number;
    profile_pic?: string | null;
    is_active?: boolean;
    is_verified?: boolean;
}
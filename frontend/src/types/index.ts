export interface User {
    id: number;
    email: string;
    name: string;
    role?: 'admin' | 'editor' | 'user'; // Optional for now to avoid breaking other parts vs strict
    isActive?: boolean;
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
}

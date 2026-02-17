'use client';

import { createContext, useContext, useEffect, useState, ReactNode, useCallback, useRef } from 'react';
import { User } from '../types';
import { useRouter } from 'next/navigation';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (token: string, user: User) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const inactivityTimerRef = useRef<NodeJS.Timeout | null>(null);

    const logout = useCallback(async () => {
        try {
            await fetch('/api/auth/logout', { method: 'POST' });
        } catch (error) {
            console.error('Logout error', error);
        }
        localStorage.removeItem('token'); // Keep for legacy if needed, or clear it
        localStorage.removeItem('user');
        localStorage.removeItem('lastActive');
        setUser(null);
        setIsAuthenticated(false);
        if (inactivityTimerRef.current) {
            clearTimeout(inactivityTimerRef.current);
        }
        router.push('/admin/login');
    }, [router]);

    const resetInactivityTimer = useCallback(() => {
        if (!isAuthenticated) return;

        if (inactivityTimerRef.current) {
            clearTimeout(inactivityTimerRef.current);
        }

        // Update lastActive timestamp
        const now = Date.now();
        localStorage.setItem('lastActive', now.toString());

        // Set timeout for 12 hours (12 * 60 * 60 * 1000)
        // User requested persistence, so we extend this significantly
        inactivityTimerRef.current = setTimeout(() => {
            console.log('Auto-logout due to inactivity');
            logout();
        }, 12 * 60 * 60 * 1000);
    }, [isAuthenticated, logout]);

    const login = async (token: string, userData: User) => {
        // NOTE: login is now usually called with just credentials in the Page, 
        // but for compatibility with existing Login page which might call thisCtx.login(token, user),
        // we should adapt. 
        // Ideally, the Login Page should call /api/auth/login, get the result, and THEN call this context's login.
        // Wait, if LoginPage calls /api/auth/login, it gets the cookie SET there.
        // Then it calls this `login` function to update state.

        // For Client Side State:
        localStorage.setItem('token', token); // Keep for api.ts interceptor
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('lastActive', Date.now().toString());
        setUser(userData);
        setIsAuthenticated(true);
        resetInactivityTimer();
        router.push('/admin/dashboard');
    };

    // Load user from storage OR Cookie on mount
    useEffect(() => {
        const checkAuth = async () => {
            const lastActive = localStorage.getItem('lastActive');
            if (lastActive) {
                const lastActiveTime = parseInt(lastActive, 10);
                const now = Date.now();
                const twelveHours = 12 * 60 * 60 * 1000;

                if (now - lastActiveTime > twelveHours) {
                    console.log('Session expired due to inactivity');
                    await logout(); // This clears cookie too
                    setIsLoading(false);
                    return;
                }
            }

            // Try to validate cookie via Proxy
            try {
                const res = await fetch('/api/auth/check');
                if (res.ok) {
                    const data = await res.json();
                    setUser(data.user);
                    setIsAuthenticated(true);
                    // Sync local storage if missing (e.g. different tab)
                    if (data.user) {
                        localStorage.setItem('user', JSON.stringify(data.user));
                    }
                } else {
                    // Cookie invalid/missing - destroy it to prevent middleware loop
                    console.warn('Session invalid, clearing cookie.');
                    await fetch('/api/auth/logout', { method: 'POST' });

                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    setUser(null);
                    setIsAuthenticated(false);
                }
            } catch (error) {
                console.error('Auth authentication check failed', error);
                // Ensure cleanup on error too
                await fetch('/api/auth/logout', { method: 'POST' });
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                setUser(null);
                setIsAuthenticated(false);
            } finally {
                setIsLoading(false);
            }
        };

        checkAuth();
    }, [logout]);

    // Setup inactivity listeners
    useEffect(() => {
        if (!isAuthenticated) return;

        const events = ['mousemove', 'keydown', 'click', 'scroll'];

        const handleActivity = () => {
            // Throttle could be added here if needed, but for now simple reset is fine as per plan
            // We rely on resetInactivityTimer to update localStorage
            resetInactivityTimer();
        };

        // Initial set
        resetInactivityTimer();

        events.forEach(event => {
            window.addEventListener(event, handleActivity);
        });

        return () => {
            if (inactivityTimerRef.current) {
                clearTimeout(inactivityTimerRef.current);
            }
            events.forEach(event => {
                window.removeEventListener(event, handleActivity);
            });
        };
    }, [isAuthenticated, resetInactivityTimer]);

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

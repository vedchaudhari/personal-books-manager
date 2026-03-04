'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import type { IUser } from '@/types';

interface AuthState {
    user: IUser | null;
    loading: boolean;
}

interface AuthContextType extends AuthState {
    login: (email: string, password: string) => Promise<string | null>;
    signup: (name: string, email: string, password: string) => Promise<string | null>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<AuthState>({ user: null, loading: true });
    const router = useRouter();
    const pathname = usePathname();

    const fetchUser = useCallback(async () => {
        try {
            const res = await fetch('/api/auth/me', { credentials: 'include' });
            const data = await res.json();
            setState({ user: data?.user ?? null, loading: false });
            return data?.user;
        } catch (err) {
            setState({ user: null, loading: false });
            return null;
        }
    }, []);

    useEffect(() => {
        fetchUser();
    }, [fetchUser]);

    useEffect(() => {
        if (!state.loading && state.user && (pathname === '/login' || pathname === '/signup')) {
            router.push('/dashboard');
        }
    }, [state.user, state.loading, pathname, router]);

    const login = async (email: string, password: string): Promise<string | null> => {
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) return data.message ?? 'Login failed';

        setState({ user: data.user, loading: false });
        router.push('/dashboard');
        return null;
    };

    const signup = async (name: string, email: string, password: string): Promise<string | null> => {
        const res = await fetch('/api/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ name, email, password }),
        });
        const data = await res.json();
        if (!res.ok) return data.message ?? 'Signup failed';

        setState({ user: data.user, loading: false });
        router.push('/dashboard');
        return null;
    };

    const logout = async () => {
        setState({ user: null, loading: false });
        router.push('/');

        await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    };

    return (
        <AuthContext.Provider value={{ ...state, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuthContext() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuthContext must be used within an AuthProvider');
    }
    return context;
}

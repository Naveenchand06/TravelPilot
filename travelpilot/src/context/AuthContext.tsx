'use client';

import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const AuthContext = createContext<any>(null); // Using any for quick migration, ideally define proper types

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    // Initialize axios base URL
    const api = axios.create({
        baseURL: process.env.NEXT_PUBLIC_API_URL,
    });

    // Attach token to requests
    api.interceptors.request.use((config) => {
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('token');
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    });

    useEffect(() => {
        const checkLoggedIn = async () => {
            if (typeof window !== 'undefined') {
                const token = localStorage.getItem('token');
                if (token) {
                    try {
                        const { data } = await api.get('/preferences');
                        setUser({ token, ...data });
                    } catch (error) {
                        console.error("Session expired or invalid", error);
                        localStorage.removeItem('token');
                        setUser(null);
                    }
                }
            }
            setLoading(false);
        };

        checkLoggedIn();
    }, []);

    const login = async (email: string, password: string) => {
        try {
            const { data } = await api.post('/login', { email, password });
            localStorage.setItem('token', data.token);
            setUser({ token: data.token, ...data });
            return { success: true };
        } catch (error: any) {
            return {
                success: false,
                message: error.response?.data?.message || 'Login failed'
            };
        }
    };

    const register = async (name: string, email: string, password: string) => {
        try {
            const { data } = await api.post('/register', { name, email, password });
            localStorage.setItem('token', data.token);
            setUser({ token: data.token, ...data });
            return { success: true };
        } catch (error: any) {
            return {
                success: false,
                message: error.response?.data?.message || 'Registration failed'
            };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
        router.push('/login');
    };

    const updatePreferences = async (preferences: any) => {
        try {
            const { data } = await api.put('/preferences', preferences);
            return { success: true, data };
        } catch (error: any) {
            return { success: false, message: error.response?.data?.message || 'Failed to update preferences' };
        }
    };

    const getPreferences = async () => {
        try {
            const { data } = await api.get('/preferences');
            return { success: true, data };
        } catch (error: any) {
            return { success: false, message: error.response?.data?.message || 'Failed to fetch preferences' };
        }
    }

    const value = {
        user,
        login,
        register,
        logout,
        updatePreferences,
        getPreferences,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Initialize axios base URL
    const api = axios.create({
        baseURL: import.meta.env.VITE_API_URL,
    });

    // Attach token to requests
    api.interceptors.request.use((config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    });

    useEffect(() => {
        const checkLoggedIn = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    // Verify token or get user data if endpoint exists
                    // For now we'll assumes if token exists we can try to fetch preferences or just set user state
                    // Since our auth service might not have a /me endpoint, we can rely on what we stored during login
                    // Or verify by making a call to preferences.
                    const { data } = await api.get('/preferences');
                    // The auth service returns user data or preferences?
                    // Based on `authRoutes.js`: router.route('/preferences').put(protect, updatePreferences).get(protect, getPreferences);
                    // Let's assume fetching preferences confirms the token is valid.
                    setUser({ token });
                } catch (error) {
                    console.error("Session expired or invalid", error);
                    localStorage.removeItem('token');
                    setUser(null);
                }
            }
            setLoading(false);
        };

        checkLoggedIn();
    }, []);

    const login = async (email, password) => {
        try {
            const { data } = await api.post('/login', { email, password });
            localStorage.setItem('token', data.token);
            setUser({ token: data.token, ...data }); // Assuming data contains user info too
            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Login failed'
            };
        }
    };

    const register = async (name, email, password) => {
        try {
            const { data } = await api.post('/register', { name, email, password });
            localStorage.setItem('token', data.token);
            setUser({ token: data.token, ...data });
            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Registration failed'
            };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    const updatePreferences = async (preferences) => {
        try {
            const { data } = await api.put('/preferences', preferences);
            return { success: true, data };
        } catch (error) {
            return { success: false, message: error.response?.data?.message || 'Failed to update preferences' };
        }
    };

    const getPreferences = async () => {
        try {
            const { data } = await api.get('/preferences');
            return { success: true, data };
        } catch (error) {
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

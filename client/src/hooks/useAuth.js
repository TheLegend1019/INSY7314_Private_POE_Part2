import { jsx as _jsx } from "react/jsx-runtime";
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api';
const Ctx = React.createContext(null);
export function AuthProvider({ children }) {
    const [token, setToken] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        const t = sessionStorage.getItem('accessToken');
        if (t)
            setToken(t);
    }, []);
    const value = useMemo(() => ({
        token,
        error,
        loading,
        login: async (username, password) => {
            try {
                setLoading(true);
                setError(null);
                const res = await api('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) });
                sessionStorage.setItem('accessToken', res.accessToken);
                setToken(res.accessToken);
            }
            catch (err) {
                setError(err instanceof Error ? err.message : 'Login failed');
            }
            finally {
                setLoading(false);
            }
        },
        refresh: async () => {
            setLoading(true);
            try {
                const res = await api('/auth/refresh', { method: 'POST' });
                sessionStorage.setItem('accessToken', res.accessToken);
                setToken(res.accessToken);
            }
            finally {
                setLoading(false);
            }
        },
        authHeader: () => (token ? { Authorization: `Bearer ${token}` } : {}),
        logout: () => {
            sessionStorage.removeItem('accessToken');
            setToken(null);
        }
    }), [token, error]);
    return _jsx(Ctx.Provider, { value: value, children: children });
}
export function useAuth() {
    const ctx = useContext(Ctx);
    if (!ctx)
        throw new Error('useAuth must be used within <AuthProvider>');
    return ctx;
}

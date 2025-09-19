import { useEffect, useMemo, useState } from 'react';
import { api } from '../api';
function decodeJwt(token) {
    try {
        const payload = token.split('.')[1];
        const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
        return JSON.parse(decodeURIComponent(escape(json)));
    }
    catch {
        return null;
    }
}
export function useAuth() {
    const [token, setToken] = useState(null);
    useEffect(() => {
        const t = sessionStorage.getItem('accessToken');
        if (t)
            setToken(t);
    }, []);
    async function login(username, password) {
        const res = await api('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) });
        sessionStorage.setItem('accessToken', res.accessToken);
        setToken(res.accessToken);
    }
    async function refresh() {
        const res = await api('/auth/refresh', { method: 'POST' });
        sessionStorage.setItem('accessToken', res.accessToken);
        setToken(res.accessToken);
    }
    function authHeader() {
        return token ? { Authorization: `Bearer ${token}` } : {};
    }
    async function logout() {
        try {
            await api('/auth/logout', { method: 'POST' });
        }
        catch { }
        sessionStorage.removeItem('accessToken');
        setToken(null);
    }
    const user = useMemo(() => {
        if (!token)
            return null;
        const p = decodeJwt(token);
        return p ? { id: Number(p.sub), role: p.role, exp: p.exp } : null;
    }, [token]);
    return { token, user, login, refresh, authHeader, logout };
}

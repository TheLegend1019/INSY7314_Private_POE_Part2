import React, { useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api';

type AuthCtx = {
  token: string | null;
  error: string | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  refresh: () => Promise<void>;
  authHeader: () => Record<string, string>;
  logout: () => void;
};

const Ctx = React.createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const t = sessionStorage.getItem('accessToken');
    if (t) setToken(t);
  }, []);

  const value = useMemo<AuthCtx>(() => ({
    token,
    error,
    loading,
    login: async (username: string, password: string) => {
      try {
        setLoading(true);
        setError(null);
        const res = await api('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) });
        sessionStorage.setItem('accessToken', res.accessToken);
        setToken(res.accessToken);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Login failed');
      } finally {
        setLoading(false);
      }
    },
    refresh: async () => {
      setLoading(true);
      try {
        const res = await api('/auth/refresh', { method: 'POST' });
        sessionStorage.setItem('accessToken', res.accessToken);
        setToken(res.accessToken);
      } finally {
        setLoading(false);
      }
    },
    authHeader: () => (token ? { Authorization: `Bearer ${token}` } : {}) as Record<string, string>,
    logout: () => {
      sessionStorage.removeItem('accessToken');
      setToken(null);
    }
  }), [token, error]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
  return ctx;
}

const API = import.meta.env.VITE_API_URL || 'https://localhost/api';
export async function api(path, init = {}) {
    const doFetch = async () => fetch(`${API}${path}`, {
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', ...(init.headers || {}) },
        ...init
    });
    let res = await doFetch();
    if (res.status === 401 && !path.startsWith('/auth/')) {
        try {
            const r = await fetch(`${API}/auth/refresh`, { method: 'POST', credentials: 'include' });
            if (r.ok) {
                const data = await r.json();
                sessionStorage.setItem('accessToken', data.accessToken);
                // retry
                const headers = new Headers(init.headers || {});
                headers.set('Authorization', `Bearer ${data.accessToken}`);
                res = await fetch(`${API}${path}`, { ...init, credentials: 'include', headers });
            }
        }
        catch {
            // ignore
        }
    }
    if (!res.ok)
        throw new Error(await res.text());
    if (res.status === 204)
        return null;
    return res.json();
}

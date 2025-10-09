const API = import.meta.env.VITE_API_URL || 'https://localhost/api';
export async function api(path, init = {}) {
    const res = await fetch(`${API}${path}`, {
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', ...(init.headers || {}) },
        ...init
    });
    if (!res.ok)
        throw new Error(await res.text());
    if (res.status === 204)
        return null;
    return res.json();
}

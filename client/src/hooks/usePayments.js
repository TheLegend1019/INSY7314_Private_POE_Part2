import { useEffect, useState } from 'react';
import { api } from '../api';
import { useAuth } from './useAuth';
export function usePayments() {
    const { authHeader } = useAuth();
    const [rows, setRows] = useState([]);
    useEffect(() => {
        (async () => {
            try {
                const data = await api('/payments/my', { headers: authHeader() });
                setRows(data);
            }
            catch (e) {
                // ignore
            }
        })();
    }, []);
    async function createPayment(input) {
        await api('/payments', { method: 'POST', headers: authHeader(), body: JSON.stringify(input) });
        const data = await api('/payments/my', { headers: authHeader() });
        setRows(data);
    }
    return { rows, createPayment };
}

import { useEffect, useState } from 'react';
import { api } from '../api';
import type { Payment } from '../types';
import { useAuth } from './useAuth';

export function usePayments() {
  const { authHeader } = useAuth();
  const [rows, setRows] = useState<Payment[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const data = await api('/payments/my', { headers: authHeader() });
        setRows(data);
      } catch (e) {
        // ignore
      }
    })();
  }, []);

  async function createPayment(input: any) {
    await api('/payments', { method: 'POST', headers: authHeader(), body: JSON.stringify(input) });
    const data = await api('/payments/my', { headers: authHeader() });
    setRows(data);
  }

  return { rows, createPayment };
}

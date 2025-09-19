import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { useAuth } from '../hooks/useAuth';
import type { Payment } from '../types';

export function EmployeeReview() {
  const { authHeader } = useAuth();
  const [rows, setRows] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const data = await api('/payments/pending', { headers: authHeader() });
      setRows(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function act(id: number, action: 'approve' | 'reject') {
    if (action === 'reject') {
      const reason = prompt('Enter rejection reason:') || '';
      await api(`/payments/${id}/reject`, { method: 'POST', headers: authHeader(), body: JSON.stringify({ reason }) });
    } else {
      await api(`/payments/${id}/approve`, { method: 'POST', headers: authHeader() });
    }
    await load();
  }

  if (loading) return <p>Loading…</p>;
  return (
    <div>
      <h2>Pending Payments</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th><th>Beneficiary</th><th>Amount</th><th>Currency</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.beneficiaryName}</td>
              <td>{r.amount}</td>
              <td>{r.currency}</td>
              <td>
                <button onClick={() => act(r.id, 'approve')}>Approve</button>
                <button onClick={() => act(r.id, 'reject')}>Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

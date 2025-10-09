import React from 'react';
import { usePayments } from '../hooks/usePayments';
import { StatusChip } from './StatusChip';

export function PaymentsTable() {
  const { rows } = usePayments();
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">My Payments</h2>
        <span className="text-sm text-base-content/60">{rows.length} total</span>
      </div>
      <div className="overflow-x-auto rounded-xl border border-base-200">
        <table className="table table-zebra">
          <thead>
            <tr>
              <th>Ref</th>
              <th>Beneficiary</th>
              <th>Amount</th>
              <th>Currency</th>
              <th>Created</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>
                  <button className="btn btn-ghost btn-xs" onClick={() => navigator.clipboard.writeText(String(r.id))} title="Copy reference">
                    {String(r.id).slice(0, 8)}
                  </button>
                </td>
                <td>{r.beneficiaryName}</td>
                <td>{Number(r.amount).toFixed(2)}</td>
                <td>{r.currency}</td>
                <td>{new Date(r.createdAt).toLocaleString()}</td>
                <td><StatusChip status={r.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

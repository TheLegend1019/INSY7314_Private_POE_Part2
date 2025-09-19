import React from 'react';
import { usePayments } from '../hooks/usePayments';
import { StatusChip } from './StatusChip';

export function PaymentsTable() {
  const { rows } = usePayments();
  return (
    <div>
      <h2>My Payments</h2>
      <table>
        <thead>
          <tr>
            <th>Ref</th><th>Beneficiary</th><th>Amount</th><th>Currency</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td><button onClick={() => navigator.clipboard.writeText(String(r.id))}>{r.id}</button></td>
              <td>{r.beneficiaryName}</td>
              <td>{r.amount}</td>
              <td>{r.currency}</td>
              <td><StatusChip status={r.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

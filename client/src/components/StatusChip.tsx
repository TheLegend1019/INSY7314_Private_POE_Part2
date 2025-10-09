import React from 'react';
export function StatusChip({ status }: { status: string }) {
  const cls = status === 'PENDING_REVIEW' ? 'badge-warning' : 'badge-success';
  return <span className={`badge ${cls}`}>{status}</span>;
}

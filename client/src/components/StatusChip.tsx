import React from 'react';
export function StatusChip({ status }: { status: string }) {
  const color = status === 'PENDING_REVIEW' ? '#f0ad4e' : '#5cb85c';
  return <span style={{ background: color, color: '#000', padding: '2px 6px', borderRadius: 6 }}>{status}</span>;
}

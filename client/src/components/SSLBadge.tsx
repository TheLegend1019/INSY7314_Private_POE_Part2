import React from 'react';
export function SSLBadge() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span role="img" aria-label="lock">🔒</span>
      <span>SSL enabled. Always use https://localhost</span>
    </div>
  );
}

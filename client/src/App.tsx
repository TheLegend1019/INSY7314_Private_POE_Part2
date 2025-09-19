import React, { useMemo, useState } from 'react';
import { Login } from './components/Login';
import { PaymentForm } from './components/PaymentForm';
import { PaymentsTable } from './components/PaymentsTable';
import { SSLBadge } from './components/SSLBadge';
import { useAuth } from './hooks/useAuth';
import { EmployeeReview } from './components/EmployeeReview';

export default function App() {
  const { token, user, logout } = useAuth();
  const [view, setView] = useState<'submit' | 'my' | 'review'>('submit');

  const body = useMemo(() => {
    if (!token) return <Login />;
    return (
      <div>
        <nav style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <button onClick={() => setView('submit')}>Submit Payment</button>
          <button onClick={() => setView('my')}>My Payments</button>
          {user?.role === 'EMPLOYEE' && (
            <button onClick={() => setView('review')}>Review Payments</button>
          )}
          <span style={{ marginLeft: 'auto' }}>Signed in as {user?.role}</span>
          <button onClick={() => logout()}>Logout</button>
        </nav>
        {view === 'submit' ? <PaymentForm /> : view === 'my' ? <PaymentsTable /> : <EmployeeReview />}
      </div>
    );
  }, [token, user?.role, view]);

  return (
    <div style={{ padding: 16 }}>
      <h1>Secure International Payments Portal</h1>
      <SSLBadge />
      {body}
    </div>
  );
}

import React, { useMemo, useState } from 'react';
import { Login } from './components/Login';
import { PaymentForm } from './components/PaymentForm';
import { PaymentsTable } from './components/PaymentsTable';
import { SSLBadge } from './components/SSLBadge';
import { useAuth } from './hooks/useAuth';

export default function App() {
  const { token, logout } = useAuth();
  const [view, setView] = useState<'submit' | 'my'>('submit');

  const body = useMemo(() => {
    if (!token) return (
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
            Pay securely. Settle faster.
          </h1>
          <p className="text-base-content/70 text-lg leading-relaxed">
            Submit and track international payments with bank‑grade security, clear review flows, and full transparency.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <div className="badge badge-primary badge-lg">TLS 1.2+</div>
            <div className="badge badge-outline">Rate‑limited</div>
            <div className="badge badge-outline">JWT Auth</div>
            <div className="badge badge-outline">Audit trails</div>
          </div>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 opacity-80">
            <div className="stats shadow">
              <div className="stat">
                <div className="stat-title">Uptime</div>
                <div className="stat-value text-primary">99.9%</div>
              </div>
            </div>
            <div className="stats shadow">
              <div className="stat">
                <div className="stat-title">Currencies</div>
                <div className="stat-value">30+</div>
              </div>
            </div>
            <div className="stats shadow">
              <div className="stat">
                <div className="stat-title">Avg review</div>
                <div className="stat-value"><span className="text-success">&lt; 1d</span></div>
              </div>
            </div>
            <div className="stats shadow">
              <div className="stat">
                <div className="stat-title">Protection</div>
                <div className="stat-value">3DS</div>
              </div>
            </div>
          </div>
        </div>
        <div className="card bg-base-100 shadow-2xl border border-base-200">
          <div className="card-body">
            <Login />
          </div>
        </div>
      </div>
    );
    return (
      <div className="max-w-6xl mx-auto">
        <div className="tabs tabs-boxed w-fit mb-6">
          <button className={`tab ${view === 'submit' ? 'tab-active' : ''}`} onClick={() => setView('submit')}>Submit Payment</button>
          <button className={`tab ${view === 'my' ? 'tab-active' : ''}`} onClick={() => setView('my')}>My Payments</button>
        </div>
        <div className="card bg-base-100 shadow-xl border border-base-200">
          <div className="card-body">
            {view === 'submit' ? <PaymentForm /> : <PaymentsTable />}
          </div>
        </div>
      </div>
    );
  }, [token, view]);

  return (
    <div className="min-h-full">
      <div className="navbar sticky top-0 z-50 bg-base-100/80 backdrop-blur supports-[backdrop-filter]:bg-base-100/70 border-b border-base-200">
        <div className="container mx-auto px-4">
          <div className="flex-1 gap-3 items-center">
            <span className="text-xl font-extrabold tracking-tight"><span className="text-primary">Secure</span>Pay</span>
            <div className="hidden md:flex items-center gap-2 text-xs text-base-content/60">
              <span className="w-1 h-1 rounded-full bg-base-300" />
              <span>Bank‑grade security</span>
            </div>
          </div>
          <div className="flex-none flex items-center gap-3">
            <SSLBadge />
            {token && (
              <button className="btn btn-ghost btn-sm" onClick={logout}>Logout</button>
            )}
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-b from-primary/5 via-base-200 to-base-200 hero-bg">
        <main className="container mx-auto px-4 py-12">
          {body}
        </main>
      </div>
      <footer className="border-t border-base-300">
        <div className="container mx-auto px-4 py-6 text-sm text-base-content/60 flex flex-wrap items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} SecurePay. All rights reserved.</div>
          <div className="flex gap-3">
            <span className="badge badge-ghost">PCI DSS</span>
            <span className="badge badge-ghost">ISO 27001</span>
            <span className="badge badge-ghost">POPIA/GDPR</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

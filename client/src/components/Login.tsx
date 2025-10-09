import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { patterns } from '../utils/validation';

export function Login() {
  const { login, error, loading } = useAuth();
  const [username, setUsername] = useState('customer1');
  const [password, setPassword] = useState('StrongP@ssw0rd!');
  const [showPw, setShowPw] = useState(false);

  const canSubmit = patterns.username.test(username) && password.length >= 12 && !loading;

  return (
    <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); if (canSubmit) login(username, password); }}>
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-bold">Welcome back</h2>
        <p className="text-base-content/70 text-sm">Sign in to submit and track secure international payments.</p>
      </div>
      <div className="form-control">
        <label className="label"><span className="label-text">Username</span></label>
        <input className="input input-bordered input-lg" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="e.g. customer1" />
        {!patterns.username.test(username) && (
          <label className="label"><span className="label-text-alt text-error">3-32 chars; letters, numbers, _ . -</span></label>
        )}
      </div>
      <div className="form-control">
        <label className="label"><span className="label-text">Password</span></label>
        <div className="join w-full">
          <input className="input input-bordered input-lg join-item w-full" type={showPw ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 12 characters" />
          <button type="button" className="btn btn-ghost join-item" onClick={() => setShowPw((v) => !v)} aria-label="Toggle password visibility">
            {showPw ? 'Hide' : 'Show'}
          </button>
        </div>
        {password.length < 12 && (
          <label className="label"><span className="label-text-alt text-error">Minimum 12 characters</span></label>
        )}
      </div>
      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      )}
      <button className="btn btn-primary btn-lg w-full" type="submit" disabled={!canSubmit}>
        {loading && <span className="loading loading-spinner"></span>}
        <span>Sign in</span>
      </button>
      <div className="text-xs text-base-content/60 text-center">Tip: use customer1 / StrongP@ssw0rd!</div>
    </form>
  );
}

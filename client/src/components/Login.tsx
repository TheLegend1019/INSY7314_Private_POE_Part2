import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { patterns } from '../utils/validation';

export function Login() {
  const { login } = useAuth();
  const [username, setUsername] = useState('customer1');
  const [password, setPassword] = useState('StrongP@ssw0rd!');

  const canSubmit = patterns.username.test(username) && password.length >= 12;

  return (
    <form onSubmit={(e) => { e.preventDefault(); login(username, password); }}>
      <h2>Login</h2>
      <div>
        <label>Username</label>
        <input value={username} onChange={(e) => setUsername(e.target.value)} />
      </div>
      <div>
        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <button type="submit" disabled={!canSubmit}>Login</button>
    </form>
  );
}

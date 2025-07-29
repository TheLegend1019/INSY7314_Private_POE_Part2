import React, { useState } from 'react';
import Register from './components/Register';
import Login from './components/Login';

function App() {
  const [view, setView] = useState('register');

  return (
    <div style={{ padding: 20 }}>
      <h1>Secure Payments Portal</h1>
      <button onClick={() => setView('register')}>Register</button>
      <button onClick={() => setView('login')}>Login</button>
      <hr />
      {view === 'register' ? <Register /> : <Login />}
    </div>
  );
}

export default App;

import { useState } from 'react';
import { useFaceApi } from './utils/faceApi';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import './App.css';

export default function App() {
  const { ready: faceReady } = useFaceApi();
  const [page, setPage]  = useState('login');   // 'login' | 'register'
  const [user, setUser]  = useState(null);

  if (user) return <Dashboard user={user} onLogout={() => setUser(null)} />;

  return (
    <div className="app">
      <div className="hdr">
        <h1>Face Recognition Auth</h1>
        <p>Laravel · React · face-api.js · MySQL</p>
      </div>
      <div className="bdy">
        <div className="tabs">
          <button className={`tab ${page === 'login' ? 'on' : ''}`} onClick={() => setPage('login')}>Sign in</button>
          <button className={`tab ${page === 'register' ? 'on' : ''}`} onClick={() => setPage('register')}>Register</button>
        </div>
        {page === 'login'
          ? <Login faceReady={faceReady} onLogin={setUser} onSwitch={() => setPage('register')} />
          : <Register onSwitch={() => setPage('login')} onLogin={setUser} />}
      </div>
    </div>
  );
}

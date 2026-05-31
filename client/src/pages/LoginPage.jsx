import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiPost, setToken } from '../lib/api';

export default function LoginPage() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('travelgirl');
  const [password, setPassword] = useState('demo123');
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await apiPost('/auth/login', { identifier, password });
    if (result.success) {
      setToken(result.token);
      localStorage.setItem('sebar_user', JSON.stringify(result.user));
      navigate('/map');
    } else {
      setError(result.error || 'Gagal masuk.');
    }
  };

  return (
    <div className="frosted-card" style={{ padding: 28 }}>
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <h1 className="soft-title">sebar</h1>
        <p style={{ marginTop: 8, color: '#9b6471' }}>travel companion app</p>
      </div>
      <form onSubmit={handleSubmit}>
        <label className="label-text" htmlFor="identifier">Username or Email</label>
        <input
          id="identifier"
          className="input-pill"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder="travelgirl@example.com"
        />
        <label className="label-text" htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          className="input-pill"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
        />
        <div className="flex-row" style={{ marginTop: 8 }}>
          <button type="submit" className="primary-button">Login</button>
          <button type="button" className="secondary-button" onClick={() => navigate('/signup')}>Sign Up</button>
        </div>
      </form>
      {error && <p style={{ color: '#d34f63', marginTop: 16 }}>{error}</p>}
      <p style={{ marginTop: 18, color: '#8f6470', fontSize: 14 }}>
        Demo credentials: <strong>travelgirl / demo123</strong>
      </p>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiPost } from '../lib/api';

export default function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', username: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await apiPost('/auth/signup', {
      email: form.email,
      username: form.username,
      password: form.password,
      full_name: form.username,
    });
    if (result.success) {
      navigate('/login');
    } else {
      setError(result.error || 'Gagal membuat akun.');
    }
  };

  return (
    <div className="frosted-card" style={{ padding: 28 }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <h1 className="soft-title">sebar</h1>
        <p style={{ marginTop: 8, color: '#9b6471' }}>join the journey</p>
      </div>
      <form onSubmit={handleSubmit}>
        <label className="label-text" htmlFor="email">Email Address</label>
        <input id="email" type="email" className="input-pill" value={form.email} onChange={handleChange('email')} />
        <label className="label-text" htmlFor="username">Username</label>
        <input id="username" className="input-pill" value={form.username} onChange={handleChange('username')} />
        <label className="label-text" htmlFor="password">Create Password</label>
        <input id="password" type="password" className="input-pill" value={form.password} onChange={handleChange('password')} />
        <button type="submit" className="primary-button" style={{ width: '100%', marginTop: 8 }}>Sign Up</button>
      </form>
      {error && <p style={{ color: '#d34f63', marginTop: 16 }}>{error}</p>}
    </div>
  );
}

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiGet, apiPatch, logout } from '../lib/api';
import { getInitials } from '../lib/format';

export default function ProfilePage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [form, setForm] = useState({ full_name: '', bio: '', phone: '', city: '', country: '' });

  useEffect(() => {
    const token = localStorage.getItem('sebar_token');
    if (!token) {
      navigate('/login');
      return;
    }
    loadProfile();
  }, [navigate]);

  const loadProfile = async () => {
    const result = await apiGet('/users/me');
    if (result.success) {
      setUser(result.user);
      setForm({
        full_name: result.user.full_name || '',
        bio: result.user.bio || '',
        phone: result.user.phone || '',
        city: result.user.city || '',
        country: result.user.country || '',
      });
    }
  };

  const handleSave = async (event) => {
    event.preventDefault();
    const result = await apiPatch('/users/me', form);
    if (result.success) {
      setUser(result.user);
      localStorage.setItem('sebar_user', JSON.stringify(result.user));
      setEditOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return null;
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <div style={{ display: 'grid', placeItems: 'center', width: 96, height: 96, borderRadius: '50%', background: '#f4a0a0', color: '#fff', fontSize: 28, fontWeight: 700 }}>{getInitials(user.full_name)}</div>
      </div>
      <h1 className="page-title">{user.full_name}</h1>
      <p className="page-subtitle">@{user.username}</p>
      <p style={{ color: '#8f6470', lineHeight: 1.7 }}>{user.bio || 'Bio kosong. Tambahkan cerita singkat perjalananmu.'}</p>

      <div className="list-card" style={{ marginTop: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
          <span>Total Trips</span>
          <strong>—</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
          <span>Language</span>
          <strong>{user.language_preference}</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
          <span>Join Date</span>
          <strong>{new Date(user.join_date).toLocaleDateString('id-ID')}</strong>
        </div>
      </div>

      <div className="list-card" style={{ marginTop: 16 }}>
        <p style={{ margin: '0 0 10px', fontWeight: 700 }}>Info Pribadi</p>
        <p style={{ margin: 0 }}>Email: {user.email}</p>
        <p style={{ margin: 0 }}>Phone: {user.phone || '-'}</p>
        <p style={{ margin: 0 }}>City: {user.city || '-'}</p>
        <p style={{ margin: 0 }}>Country: {user.country || '-'}</p>
      </div>

      <button type="button" className="primary-button" style={{ width: '100%', marginTop: 18 }} onClick={() => setEditOpen(true)}>
        Edit Profile
      </button>
      <button type="button" className="secondary-button" style={{ width: '100%', marginTop: 12 }} onClick={handleLogout}>
        Logout
      </button>

      {editOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(26, 9, 17, 0.24)', display: 'grid', placeItems: 'end center', padding: 16 }}>
          <form onSubmit={handleSave} className="frosted-card" style={{ width: '100%', maxWidth: 430, borderRadius: 32, padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <strong style={{ fontFamily: 'Playfair Display, serif' }}>Edit Profile</strong>
              <button type="button" className="secondary-button" onClick={() => setEditOpen(false)}>Close</button>
            </div>
            <label className="label-text">Full Name</label>
            <input className="input-pill" value={form.full_name} onChange={(e) => setForm((prev) => ({ ...prev, full_name: e.target.value }))} />
            <label className="label-text">Bio</label>
            <textarea className="textarea-pill" rows="3" value={form.bio} onChange={(e) => setForm((prev) => ({ ...prev, bio: e.target.value }))} />
            <label className="label-text">Phone</label>
            <input className="input-pill" value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} />
            <label className="label-text">City</label>
            <input className="input-pill" value={form.city} onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))} />
            <label className="label-text">Country</label>
            <input className="input-pill" value={form.country} onChange={(e) => setForm((prev) => ({ ...prev, country: e.target.value }))} />
            <button type="submit" className="primary-button" style={{ width: '100%', marginTop: 10 }}>Save Changes</button>
          </form>
        </div>
      )}
    </div>
  );
}

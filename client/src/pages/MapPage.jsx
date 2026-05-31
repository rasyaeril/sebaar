import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function MapPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('sebar_user');
    if (!stored) {
      navigate('/login');
      return;
    }
    setUser(JSON.parse(stored));
  }, [navigate]);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 46, height: 46, borderRadius: '50%', background: '#f4a0a0', color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 700 }}>
            {user ? user.avatar_initials : 'SB'}
          </div>
          <div>
            <div style={{ fontSize: 12, color: '#9b6471' }}>Welcome back</div>
            <div style={{ fontWeight: 700 }}>{user ? user.full_name : ''}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <button type="button" className="secondary-button" style={{ minWidth: 'auto', padding: '12px' }}>🔔</button>
          <button type="button" className="secondary-button" style={{ minWidth: 'auto', padding: '12px' }}>👥</button>
        </div>
      </div>
      <h1 className="page-title">Discover</h1>
      <p className="page-subtitle">Explore destinations with your Sebar travel community.</p>
      <div className="frosted-card" style={{ overflow: 'hidden', borderRadius: 28, minHeight: 320 }}>
        <iframe
          title="OpenStreetMap"
          style={{ width: '100%', border: 0, minHeight: 320 }}
          src="https://www.openstreetmap.org/export/embed.html?bbox=106.7117%2C-6.3176%2C106.9800%2C-6.0884&layer=mapnik"
        />
      </div>
      <button type="button" className="fab" onClick={() => navigate('/trips')}>+</button>
    </div>
  );
}

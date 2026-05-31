import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiGet, apiPost } from '../lib/api';
import { formatDate, formatIDR } from '../lib/format';

const tabOptions = [
  { value: '', label: 'All' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'ongoing', label: 'Ongoing' },
  { value: 'completed', label: 'Completed' },
];

export default function TripsPage() {
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);
  const [counts, setCounts] = useState({});
  const [filter, setFilter] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ title: '', destination: '', start_date: '', end_date: '', status: 'upcoming', budget: '', notes: '', cover_emoji: '✈️' });
  const [toast, setToast] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('sebar_token');
    if (!token) {
      navigate('/login');
      return;
    }
    loadTrips(filter);
  }, [navigate, filter]);

  const loadTrips = async (status) => {
    const result = await apiGet(`/trips${status ? `?status=${status}` : ''}`);
    if (result.success) {
      setTrips(result.trips);
      setCounts(result.counts);
    }
  };

  const handleAddTrip = async (event) => {
    event.preventDefault();
    const result = await apiPost('/trips', { ...form, budget: Number(form.budget) || 0 });
    if (result.success) {
      setToast('Trip berhasil ditambahkan.');
      setModalOpen(false);
      setForm({ title: '', destination: '', start_date: '', end_date: '', status: 'upcoming', budget: '', notes: '', cover_emoji: '✈️' });
      loadTrips(filter);
      setTimeout(() => setToast(''), 2500);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div>
          <h1 className="page-title">My Trips</h1>
          <p className="page-subtitle">{trips.length} trips · {counts.upcoming || 0} Upcoming</p>
        </div>
      </div>
      <div className="frosted-card card-block" style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
          {tabOptions.map((tab) => (
            <button
              key={tab.value}
              type="button"
              className={`secondary-button${filter === tab.value ? ' primary-button' : ''}`}
              style={{ flex: 1, minWidth: 88 }}
              onClick={() => setFilter(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      {trips.length === 0 ? (
        <div className="frosted-card card-block" style={{ textAlign: 'center' }}>
          <p style={{ margin: 0, fontSize: 18 }}>🌸 Belum ada perjalanan</p>
          <p style={{ color: '#8f6470', marginTop: 10 }}>Tambahkan trip pertama kamu untuk mulai mencatat rencana perjalanan.</p>
        </div>
      ) : (
        trips.map((trip) => (
          <div key={trip.id} className="list-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ fontSize: 28 }}>{trip.cover_emoji}</div>
              <span className={`status-badge status-${trip.status}`}>{trip.status}</span>
            </div>
            <h2 style={{ margin: '0 0 8px' }}>{trip.title}</h2>
            <p style={{ margin: 0, color: '#8f6470' }}>{trip.destination}</p>
            <p style={{ margin: '10px 0 0', fontSize: 14 }}>{formatDate(trip.start_date)} — {formatDate(trip.end_date)}</p>
            <div style={{ marginTop: 14, height: 10, borderRadius: 10, background: '#ffd6de' }}>
              <div style={{ width: `${Math.min(100, Math.round((trip.spent / (trip.budget || 1)) * 100))}%`, height: '100%', borderRadius: 10, background: '#c97a8a' }} />
            </div>
            <p style={{ margin: '10px 0 0', color: '#8f6470', fontSize: 13 }}>{formatIDR(trip.spent)} / {formatIDR(trip.budget)}</p>
          </div>
        ))
      )}
      <button type="button" className="fab" onClick={() => setModalOpen(true)}>+</button>

      {modalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(26, 9, 17, 0.28)', display: 'grid', placeItems: 'end center', padding: 16 }}>
          <form onSubmit={handleAddTrip} className="frosted-card" style={{ width: '100%', maxWidth: 430, borderRadius: 32, padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <strong style={{ fontFamily: 'Playfair Display, serif' }}>Add Trip</strong>
              <button type="button" className="secondary-button" onClick={() => setModalOpen(false)}>Close</button>
            </div>
            <label className="label-text">Cover Emoji</label>
            <input className="input-pill" value={form.cover_emoji} onChange={(e) => setForm((prev) => ({ ...prev, cover_emoji: e.target.value }))} />
            <label className="label-text">Title</label>
            <input className="input-pill" value={form.title} onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))} />
            <label className="label-text">Destination</label>
            <input className="input-pill" value={form.destination} onChange={(e) => setForm((prev) => ({ ...prev, destination: e.target.value }))} />
            <div style={{ display: 'flex', gap: 10 }}>
              <div style={{ flex: 1 }}>
                <label className="label-text">Start</label>
                <input type="date" className="input-pill" value={form.start_date} onChange={(e) => setForm((prev) => ({ ...prev, start_date: e.target.value }))} />
              </div>
              <div style={{ flex: 1 }}>
                <label className="label-text">End</label>
                <input type="date" className="input-pill" value={form.end_date} onChange={(e) => setForm((prev) => ({ ...prev, end_date: e.target.value }))} />
              </div>
            </div>
            <label className="label-text">Status</label>
            <select className="select-pill" value={form.status} onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}>
              <option value="upcoming">Upcoming</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <label className="label-text">Budget (IDR)</label>
            <input type="number" className="input-pill" value={form.budget} onChange={(e) => setForm((prev) => ({ ...prev, budget: e.target.value }))} />
            <label className="label-text">Notes</label>
            <textarea className="textarea-pill" rows="4" value={form.notes} onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))} />
            <button type="submit" className="primary-button" style={{ width: '100%', marginTop: 10 }}>Save Trip</button>
          </form>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

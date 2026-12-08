import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import { ParcelCard } from '../components/ParcelCard';

const API = import.meta.env.VITE_API_URL;

export function MyParcelsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const r = await fetch(`${API}/parcels/my`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (r.status === 401) {
          logout();
          navigate('/');
          return;
        }

        if (!r.ok) throw new Error();

        const d = await r.json();
        if (active) setParcels(d.parcels || []);
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [token, logout, navigate]);

  async function cancel(trackingId) {
    const parcel = parcels.find((item) => item.trackingId === trackingId);
    if (!parcel) return;
    const id = parcel._id;
    try {
      const r = await fetch(`${API}/parcels/${id}/cancel`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      });

      const d = await r.json();

      if (r.status === 401) {
        logout();
        navigate('/');
        return;
      }

      if (!r.ok) throw new Error(d.message);

      setParcels((old) =>
        old.map((p) => (p._id === id ? d.parcel : p))
      );
    } catch (e) {
      window.alert(e.message || 'Could not cancel parcel');
    }
  }

  const shown = useMemo(
    () =>
      filter === 'All'
        ? parcels
        : parcels.filter((p) => p.status === filter),
    [parcels, filter]
  );

  if (loading) {
    return (
      <div className="mp-page">
        <h1>My Parcels</h1>
        <p>Track and manage all your shipments in one place.</p>
        <div className="mp-loading">Loading your parcels…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mp-page">
        <h1>My Parcels</h1>
        <p>Track and manage all your shipments in one place.</p>
        <div className="error-card" role="alert">
          Unable to load your parcels. Please try again.
        </div>
      </div>
    );
  }

  return (
    <div className="mp-page">
      <h1>My Parcels</h1>
      <p>Track and manage all your shipments in one place.</p>

      <div className="mp-filter-bar">
        <label htmlFor="status-filter" className="mp-filter-label">
          Filter by status
        </label>
        <select
          id="status-filter"
          className="sp-input"
          style={{ maxWidth: '200px' }}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>booked</option>
          <option>in-transit</option>
          <option>out-for-delivery</option>
          <option>delivered</option>
          <option>cancelled</option>
        </select>
      </div>

      {shown.length > 0 ? (
        <div className="mp-list">
          {shown.map((p) => (
            <ParcelCard
              key={p._id}
              {...p}
              onCancel={cancel}
            />
          ))}
        </div>
      ) : (
        <div className="mp-empty">
          <div style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>📦</div>
          <div>No parcels found.</div>
        </div>
      )}
    </div>
  );
}

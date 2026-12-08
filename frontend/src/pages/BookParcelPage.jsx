import { useEffect, useState } from 'react';
import { useAuth } from '../components/AuthContext';
import { useNavigate } from 'react-router-dom';

export function BookParcelPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [hubs, setHubs] = useState([]);
  const [form, setForm] = useState({
    destinationCity: '',
    weightKg: '',
    serviceType: 'standard',
    originHubId: '',
  });

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [tracking, setTracking] = useState('');

  const weight = Number(form.weightKg) || 0;
  const estimate = Math.round(
    (50 + 20 * weight) * (form.serviceType === 'express' ? 1.5 : 1)
  );

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/hubs`)
      .then((r) => r.json())
      .then((d) => setHubs((d.hubs || []).filter((h) => h.isOperational)))
      .catch(() => setError('Could not load origin hubs'));
  }, []);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    setTracking('');

    try {
      const r = await fetch(`${import.meta.env.VITE_API_URL}/parcels`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          weightKg: weight,
        }),
      });

      const d = await r.json();

      if (r.status === 401) {
        logout();
        navigate('/');
        return;
      }

      if (!r.ok) {
        throw new Error(
          [d.message, ...(d.errors || [])]
            .filter(Boolean)
            .join(': ')
        );
      }

      setTracking(d.parcel.trackingId);
      setForm({
        destinationCity: '',
        weightKg: '',
        serviceType: 'standard',
        originHubId: '',
      });
    } catch (e) {
      setError(e.message || 'Unable to book parcel');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="bp-page">
      <h1>Book a Parcel</h1>
      <p>Enter your parcel details to get an instant quote and book your shipment.</p>

      <div className="sp-card bp-form-card">
        <form onSubmit={submit}>
          <div className="bp-form-grid">
            <div className="bp-field full-width">
              <label htmlFor="dest-city">Destination city</label>
              <input
                id="dest-city"
                className="sp-input"
                required
                value={form.destinationCity}
                onChange={(e) =>
                  setForm({ ...form, destinationCity: e.target.value })
                }
              />
            </div>

            <div className="bp-field">
              <label htmlFor="weight">Weight (kg)</label>
              <input
                id="weight"
                className="sp-input"
                type="number"
                min="0.1"
                max="30"
                step="0.1"
                required
                value={form.weightKg}
                onChange={(e) =>
                  setForm({ ...form, weightKg: e.target.value })
                }
              />
            </div>

            <div className="bp-field">
              <label htmlFor="service">Service</label>
              <select
                id="service"
                className="sp-input"
                value={form.serviceType}
                onChange={(e) =>
                  setForm({ ...form, serviceType: e.target.value })
                }
              >
                <option value="standard">Standard</option>
                <option value="express">Express</option>
              </select>
            </div>

            <div className="bp-field full-width">
              <label htmlFor="origin-hub">Origin hub</label>
              <select
                id="origin-hub"
                className="sp-input"
                required
                value={form.originHubId}
                onChange={(e) =>
                  setForm({ ...form, originHubId: e.target.value })
                }
              >
                <option value="">Choose a hub</option>
                {hubs.map((h) => (
                  <option key={h._id} value={h._id}>
                    {h.name} — {h.city}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="bp-pricing">
            <div className="bp-pricing-label">Estimated Charge</div>
            <div className="bp-pricing-amount">₹{estimate}</div>
            <div className="bp-pricing-details">
              <div>Service: {form.serviceType}</div>
              {weight > 0 && <div>Weight: {weight} kg</div>}
            </div>
          </div>

          <button
            type="submit"
            disabled={busy}
            className="sp-btn-primary bp-submit-btn"
          >
            {busy ? 'Booking…' : 'Book parcel'}
          </button>
        </form>

        {tracking && (
          <div className="bp-success" role="status">
            <div className="bp-success-heading">Parcel Booked!</div>
            <div className="bp-success-id">Tracking ID: {tracking}</div>
          </div>
        )}

        {error && (
          <div className="sp-error" role="alert">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}

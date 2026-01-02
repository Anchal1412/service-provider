import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function ProviderDashboard() {
  const [bookings, setBookings] = useState([]);
  useEffect(() => {
    api.get('/bookings/provider').then((res) => setBookings(res.data)).catch(() => {});
  }, []);

  const respond = async (id, action) => {
    try {
      await api.post(`/bookings/${id}/respond`, { action });
      setBookings((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div>
      <h2>Provider Bookings</h2>
      <div className="grid" style={{ marginTop: 12 }}>
        {bookings.map((b) => (
          <div key={b._id} className="card">
            <h3>{b.serviceId?.title}</h3>
            <p>User: {b.userId?.name}</p>
            <p>Status: {b.status}</p>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn" onClick={() => respond(b._id, 'accept')}>Accept</button>
              <button className="btn ghost" onClick={() => respond(b._id, 'reject')}>Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

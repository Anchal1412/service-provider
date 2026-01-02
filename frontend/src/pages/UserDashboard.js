import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function UserDashboard() {
  const [bookings, setBookings] = useState([]);
  useEffect(() => {
    api.get('/bookings/user').then((res) => setBookings(res.data)).catch(() => {});
  }, []);

  return (
    <div>
      <h2>My Bookings</h2>
      <div className="grid" style={{ marginTop: 12 }}>
        {bookings.map((b) => (
          <div key={b._id} className="card">
            <h3>{b.serviceId?.title}</h3>
            <p>Date: {new Date(b.bookingDate).toLocaleString()}</p>
            <p>Status: {b.status}</p>
            <p>Payment: {b.paymentStatus}</p>
            {b.paymentStatus === 'pending' && <Link to={`/payment/${b._id}`} className="btn">Pay Now</Link>}
          </div>
        ))}
      </div>
    </div>
  );
}

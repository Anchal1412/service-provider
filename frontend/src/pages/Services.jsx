import React, { useEffect, useState } from 'react';
import serviceClient from '../services/service.service';
import { Link } from 'react-router-dom';

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    serviceClient
      .getServices()
      .then((data) => {
        if (mounted) setServices(data || []);
      })
      .catch(() => {
        if (mounted) setServices([]);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <div><h2>Services</h2><div>Loading services...</div></div>;

  return (
    <div>
      <h2>Services</h2>
      {services.length === 0 ? (
        <div>No services available.</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 12, marginTop: 12 }}>
          {services.map((s) => (
            <div key={s._id} style={{ background: '#fff', padding: 12, borderRadius: 8, boxShadow: '0 6px 14px rgba(20,30,60,0.04)' }}>
              <h3 style={{ margin: '0 0 8px 0' }}>{s.title}</h3>
              <p style={{ margin: 0, color: '#6c757d' }}>{s.category}</p>
              <p style={{ margin: '8px 0' }}>Price: ₹{s.price}</p>
              <p style={{ margin: '8px 0' }}>Duration: {s.duration} mins</p>
              <Link to={`/book/${s._id}`} style={{ display: 'inline-block', marginTop: 8, padding: '8px 10px', background: '#0b5ed7', color: '#fff', borderRadius: 6, textDecoration: 'none' }}>Book Now</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

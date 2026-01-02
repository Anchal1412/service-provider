import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function AdminDashboard() {
  const [services, setServices] = useState([]);
  useEffect(() => {
    api.get('/services').then((res) => setServices(res.data)).catch(() => {});
  }, []);

  return (
    <div>
      <h2>Admin - Services</h2>
      <div className="grid" style={{ marginTop: 12 }}>
        {services.map((s) => (
          <div key={s._id} className="card">
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

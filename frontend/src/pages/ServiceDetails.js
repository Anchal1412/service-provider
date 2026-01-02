import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import Card from '../components/Card';

export default function ServiceDetails() {
  const { id } = useParams();
  const [service, setService] = useState(null);
  useEffect(() => {
    api.get(`/services/${id}`).then((res) => setService(res.data)).catch(() => {});
  }, [id]);
  if (!service) return <div>Loading...</div>;
  return (
    <Card>
      <h2>{service.title}</h2>
      <p>{service.description}</p>
      <p>Price: ₹{service.price}</p>
      <Link to={`/book/${service._id}`} className="btn">Book Now</Link>
    </Card>
  );
}

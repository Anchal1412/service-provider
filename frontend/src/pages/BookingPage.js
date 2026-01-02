import React, { useState, useContext, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import Card from '../components/Card';

export default function BookingPage() {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/services/${id}`).then((res) => setService(res.data)).catch(() => {});
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/bookings', { serviceId: id, bookingDate: date, timeSlot: time });
      navigate(`/payment/${data._id}`);
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  if (!service) return <div>Loading...</div>;
  return (
    <Card>
      <h2>Book: {service.title}</h2>
      <form onSubmit={submit}>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        <input placeholder="Time slot" value={time} onChange={(e) => setTime(e.target.value)} required />
        <button type="submit" className="btn">Book</button>
      </form>
    </Card>
  );
}

import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import Card from '../components/Card';

function loadScript(src) {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function PaymentPage() {
  const { id } = useParams(); // booking id
  const [booking, setBooking] = useState(null);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/bookings/user`).then((res) => {
      const b = res.data.find((x) => x._id === id);
      if (b) setBooking(b);
    }).catch(() => {});
  }, [id]);

  const startPayment = async () => {
    if (!booking) return;
    const loaded = await loadScript('https://checkout.razorpay.com/v1/checkout.js');
    if (!loaded) {
      alert('Razorpay SDK failed to load');
      return;
    }
    try {
      const { data } = await api.post('/payments/order', { bookingId: booking._id });
      const order = data.order;
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID || 'rzp_test_your_key',
        amount: order.amount,
        currency: order.currency,
        name: 'Service Booking',
        description: 'Booking Payment',
        order_id: order.id,
        handler: async function (response) {
          try {
            await api.post('/payments/verify', {
              order_id: response.razorpay_order_id,
              payment_id: response.razorpay_payment_id,
              signature: response.razorpay_signature,
              bookingId: booking._id,
            });
            alert('Payment successful');
            navigate('/dashboard');
          } catch (err) {
            alert(err.response?.data?.message || err.message);
          }
        },
        prefill: {
          name: user?.name,
          email: user?.email,
        },
        theme: { color: '#0b5ed7' },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  if (!booking) return <div>Loading payment details...</div>;

  return (
    <Card>
      <h2>Pay for: {booking.serviceId?.title}</h2>
      <p>Amount: ₹{booking.serviceId?.price}</p>
      <button className="btn" onClick={startPayment}>Pay with Razorpay</button>
    </Card>
  );
}

import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Header() {
  const { user, logout } = useContext(AuthContext);
  return (
    <header className="app-header">
      <div className="nav-inner container">
        <Link to="/" className="brand">Service Booking</Link>
        <nav className="nav-links">
          <Link to="/services">Services</Link>
          {!user && <Link to="/login">Login</Link>}
          {!user && <Link to="/register">Register</Link>}
          {user && user.role === 'user' && <Link to="/dashboard">My Bookings</Link>}
          {user && user.role === 'provider' && <Link to="/provider">Provider</Link>}
          {user && user.role === 'admin' && <Link to="/admin">Admin</Link>}
          {user && <button className="btn" onClick={logout}>Logout</button>}
        </nav>
      </div>
    </header>
  );
}

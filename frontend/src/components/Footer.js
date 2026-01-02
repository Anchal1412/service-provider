import React from 'react';

export default function Footer(){
  return (
    <footer className="footer">
      <div className="container">© {new Date().getFullYear()} Service Booking — Minimal demo</div>
    </footer>
  )
}

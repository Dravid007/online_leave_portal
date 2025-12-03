import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">LeavePortal</Link>
        <div className="nav-links">
          <Link to="/">My Leaves</Link>
          <Link to="/apply">Apply Leave</Link>
        </div>
      </div>
    </nav>
  );
}

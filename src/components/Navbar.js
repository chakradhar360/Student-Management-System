import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="sms-navbar">
      <div className="nav-brand">
        <span className="brand-icon">🎓</span>
        <span className="brand-text">Academia</span>
        <span className="brand-sub">SMS</span>
      </div>
      <div className="nav-links">
        <Link to="/" className={`nav-link-item ${location.pathname === '/' ? 'active' : ''}`}>
          <span className="nav-icon">⬡</span> Dashboard
        </Link>
        <Link to="/students" className={`nav-link-item ${location.pathname === '/students' ? 'active' : ''}`}>
          <span className="nav-icon">⬡</span> Students
        </Link>
      </div>
      <div className="nav-badge">
        <span>Academic Year 2025–26</span>
      </div>
    </nav>
  );
};

export default Navbar;

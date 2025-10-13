import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.clear();
    alert('Logged out successfully!');
    navigate('/login');
  };

  const handleScroll = (event, targetId) => {
    event.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else if (targetId === 'home') {
      navigate('/');
    }
  };

  return (
    <nav className="nv-navbar">
      <div className="nv-container">
        <div className="nv-left">
          <Link to="/" className="nv-logo-link">
            <img src="/nirmaan_logo.png" alt="Nirmaan" className="nv-logo" />
          </Link>
          <Link to="/" className="nv-link">Home</Link>
          
          {token && role === 'volunteer' && (
            <>
              <Link to="/activities" className="nv-link">Activities</Link>
              <Link to="/dashboard" className="nv-link">Dashboard</Link>
              <Link to="/resume-builder" className="nv-link">Resume Builder</Link>
            </>
          )}
          {token && role === 'admin' && (
            <>
              <Link to="/admin" className="nv-link">Dashboard</Link>
              <Link to="/admin/participants" className="nv-link">Participants</Link>
            </>
          )}
        </div>
        <div className="nv-right">
          <Link to="/about" className="nv-link">About Us</Link>
          <Link to="/contact" className="nv-link">Contact Us</Link> 
          <Link to="/profile" className="nv-link">Profile</Link>
          <Link to="/registration" className="nv-registration">
            Registration
          </Link>
          {token && (
            <button onClick={handleLogout} className="nv-logout">Logout</button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

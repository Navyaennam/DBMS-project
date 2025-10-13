import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Registration.css';

const Registration = () => {
  const navigate = useNavigate();

  const handleVolunteerAccess = () => {
    navigate('/volunteer-signup');
  };

  const handleAdminAccess = () => {
    navigate('/admin-signup');
  };

  return (
    <div className="reg-root">
      <div className="reg-container">
        <div className="reg-header">
          <h1 className="reg-title">Choose Your Access Type</h1>
          <p className="reg-subtitle">
            Select the appropriate registration option based on your role
          </p>
        </div>

        <div className="reg-buttons">
          <div className="reg-button-card volunteer" onClick={handleVolunteerAccess}>
            <div className="reg-button-icon">🙋</div>
            <h2 className="reg-button-title">Volunteer Access</h2>
            <p className="reg-button-description">
              Join our community as a volunteer and make a difference in society
            </p>
            <div className="reg-button-arrow">→</div>
          </div>

          <div className="reg-button-card admin" onClick={handleAdminAccess}>
            <div className="reg-button-icon">🛡️</div>
            <h2 className="reg-button-title">Admin Access</h2>
            <p className="reg-button-description">
              Administrative access for organization management and oversight
            </p>
            <div className="reg-button-arrow">→</div>
          </div>
        </div>

        <div className="reg-footer">
          <p className="reg-info">
            Already have an account? 
            <a href="/volunteer-login" className="reg-link"> Volunteer Login</a> | 
            <a href="/admin-login" className="reg-link"> Admin Login</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Registration;

import React, { useState } from 'react';
import './VolunteerLogin.css';


const VolunteerLogin = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await fetch('http://localhost:5000/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    if (!res.ok) return alert(data.message || 'Login failed.');

    // ✅ Only volunteers should login here
    if (data.user.role !== 'volunteer') {
      return alert('Access denied. Not a volunteer account.');
    }

    localStorage.setItem('token', data.token);
    localStorage.setItem('role', data.user.role);
    alert('✅ Volunteer login successful!');
    window.location.href = '/dashboard';
  } catch (err) {
    console.error('❌ Volunteer login failed:', err);
    alert('Something went wrong.');
  }
};

  return (
    <div className="vlp-root">
      <div className="vlp-grid">
        {/* Left: Form */}
        <div className="vlp-form-col">
          <div className="vlp-card">
            <h2 className="vlp-title">Volunteer Login</h2>
            <form onSubmit={handleSubmit} className="vlp-form" noValidate>
              <label className="vlp-label" htmlFor="email">Email</label>
              <input id="email" className="vlp-input" type="email" name="email" value={formData.email} onChange={handleChange} required />

              <label className="vlp-label" htmlFor="password">Password</label>
              <div className="password-wrapper">
                <input
                  id="password"
                  className="vlp-input"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button type="button" className="vlp-toggle" onClick={() => setShowPassword((prev) => !prev)}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <button type="submit" className="vlp-btn">Login</button>
            </form>
          </div>
        </div>

        {/* Right: Image */}
        <div className="vlp-image-col">
          <img src="volunteer.jpeg" alt="Volunteers" className="vlp-image" />
        </div>
      </div>
    </div>
  );
};

export default VolunteerLogin;

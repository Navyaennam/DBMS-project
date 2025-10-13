import React, { useState } from 'react';
import './VolunteerSignup.css';

const VolunteerSignup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    skills: '',
    totalHours: '',
    role: 'volunteer'
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/users/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        alert('Signup successful!');
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.user.role);
        window.location.href = '/dashboard';
      } else {
        alert(data.message || 'Signup failed.');
      }
    } catch (error) {
      alert('Signup failed. Please try again.');
    }
  };

  return (
    <div className="vsp-root">
      <div className="vsp-grid">
        {/* Left: Form */}
        <div className="vsp-form-col">
          <div className="vsp-card">
            <h2 className="vsp-title">Volunteer Signup</h2>
            <form onSubmit={handleSubmit} className="vsp-form" noValidate>
              <label className="vsp-label" htmlFor="name">Full Name</label>
              <input 
                id="name" 
                className="vsp-input" 
                type="text" 
                name="name" 
                placeholder="Your full name"
                value={formData.name} 
                onChange={handleChange} 
                required 
              />

              <label className="vsp-label" htmlFor="email">Email</label>
              <input 
                id="email" 
                className="vsp-input" 
                type="email" 
                name="email" 
                placeholder="you@example.com"
                value={formData.email} 
                onChange={handleChange} 
                required 
              />

              <label className="vsp-label" htmlFor="password">Password</label>
              <div className="password-wrapper">
                <input
                  id="password"
                  className="vsp-input"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button type="button" className="vsp-toggle" onClick={() => setShowPassword((prev) => !prev)}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              <label className="vsp-label" htmlFor="skills">Skills</label>
              <input 
                id="skills" 
                className="vsp-input" 
                type="text" 
                name="skills" 
                placeholder="e.g. React, Event Planning"
                value={formData.skills} 
                onChange={handleChange} 
              />

              <label className="vsp-label" htmlFor="totalHours">Total Hours (Optional)</label>
              <input 
                id="totalHours" 
                className="vsp-input" 
                type="number" 
                name="totalHours" 
                placeholder="Enter total hours you can volunteer"
                value={formData.totalHours} 
                onChange={handleChange} 
              />

              <button type="submit" className="vsp-btn">Sign Up</button>
            </form>
            
            <p className="vsp-login-link">
              Already have an account? <a href="/volunteer-login">Login</a>
            </p>
          </div>
        </div>

        {/* Right: Image */}
        <div className="vsp-image-col">
          <img 
            src="volunteer-signup.jpeg" 
            alt="Volunteer Signup" 
            className="vsp-image" 
          />
        </div>
      </div>
    </div>
  );
};

export default VolunteerSignup;


import React, { useState } from 'react';
import axios from 'axios';
import './surveyorsignup.css';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import logo from './pictures/BLRMS.png';

const SurveyorSignUp = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [securityKey, setSecurityKey] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate(); // Initialize navigate from useNavigate hook
    const validSecurityKey = "123456788";

    const handleSignUp = async (e) => {
        e.preventDefault();

        // Check if security key matches
        if (securityKey !== validSecurityKey) {
            setError('Invalid security key. Please try again.');
            return;
        }

        // Check if passwords match
        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        try {
            // Replace with actual API endpoint and data structure
            const response = await axios.post('/api/surveyor/signup', {
                email,
                password,
                securityKey
            });
            console.log(response.data); // For debugging

            // Use navigate to redirect after successful signup
            navigate('/surveyor/login');
        } catch (error) {
            console.error('Signup error:', error.response.data);
            setError('Failed to sign up. Please try again.');
        }
    };

    return (
        <div>
            <header className="logo_header">
                <img src={logo} className="picture" id="pic" alt="Logo" />
                <h1 className="logo">Land Registration Management</h1>
                <nav className="navigation">
                    <a href="homepage">Home</a>
                    <a href="about">About Us</a>
                    <a href="#">Services</a>
                    <a href="contact">Contact</a>
                </nav>
            </header>

            <div className="wrapper">
                <span className="icon-close" id="closeButton">
                    <ion-icon name="close"></ion-icon>
                </span>
                <div className="form-box signup">
                    <h2>Surveyor Sign Up</h2>
                    <form onSubmit={handleSignUp}>
                        <div className="input-box">
                            <span className="icon"></span>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <label>Email</label>
                        </div>
                        <div className="input-box">
                            <span className="icon"></span>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <label>Password</label>
                        </div>
                        <div className="input-box">
                            <span className="icon"></span>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                            <label>Confirm Password</label>
                        </div>
                        <div className="input-box">
                            <span className="icon"></span>
                            <input
                                type="text"
                                value={securityKey}
                                onChange={(e) => setSecurityKey(e.target.value)}
                                required
                            />
                            <label>Security Key</label>
                        </div>
                        {error && <div className="error">{error}</div>}
                        <button type="submit" className="btn">Sign Up</button>
                        <div className="login-register">
                            <p>Already a surveyor? <Link to="/surveyor/login">Login here</Link></p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SurveyorSignUp;

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import VolunteerSignup from './pages/VolunteerSignup';
import VolunteerLogin from './pages/VolunteerLogin';
import AdminSignup from './pages/AdminSignup';
import AdminLogin from './pages/AdminLogin';
import Registration from './pages/Registration';

import VolunteerDashboard from './pages/VolunteerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Activities from './pages/Activities';
import AdminPanel from './pages/AdminPanel';
import Profile from './pages/Profile';
import About from './pages/About';
import Contact from './pages/Contact';
import ResumeBuilder from './pages/ResumeBuilder';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/volunteer-signup" element={<VolunteerSignup />} />
        <Route path="/volunteer-login" element={<VolunteerLogin />} />
        <Route path="/admin-signup" element={<AdminSignup />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        

        {/* Volunteer-only Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute roles={['volunteer']} element={<VolunteerDashboard />} />
          }
        />
        <Route
          path="/activities"
          element={
            <ProtectedRoute roles={['volunteer']} element={<Activities />} />
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute roles={['volunteer']} element={<Profile />} />
          }
        />
        <Route
          path="/resume-builder"
          element={
            <ProtectedRoute roles={['volunteer']} element={<ResumeBuilder />} />
          }
        />

        {/* Admin-only Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute roles={['admin']} element={<AdminDashboard />} />
          }
        />
        <Route
          path="/admin/participants"
          element={
            <ProtectedRoute roles={['admin']} element={<AdminPanel />} />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;

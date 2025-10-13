import React, { useEffect, useState } from 'react';
import ActivityCard from '../components/ActivityCard';
import './VolunteerDashboard.css';

const VolunteerDashboard = () => {
  const [user, setUser] = useState(null);
  const [joinedActivities, setJoinedActivities] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('You must login first!');
      window.location.href = '/login';
      return;
    }

    setUser({ name: '', role: 'volunteer' });

    const fetchJoinedActivities = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/activities/joined', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        setJoinedActivities(data);
      } catch (err) {
        console.error('Error fetching joined activities:', err);
      }
    };

    fetchJoinedActivities();
  }, []);

  const handleLeave = async (activityId) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/activities/leave/${activityId}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      alert(data.message);

      setJoinedActivities((prev) => prev.filter((a) => a._id !== activityId));
    } catch (err) {
      console.error('❌ Error leaving activity:', err);
      alert('Could not leave the activity');
    }
  };

  const handleMarkAttendance = async (activityId) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/activities/attendance/${activityId}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      alert(data.message);
    } catch (err) {
      console.error("❌ Error marking attendance:", err.message);
      alert("❌ Failed to mark attendance");
    }
  };

  return (
    <div className="volunteer-dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Volunteer Dashboard</h1>
        {user && (
          <div className="welcome-section">
            <p className="welcome-text">Welcome back!</p>
            <span className="role-badge">{user.role}</span>
          </div>
        )}
      </div>

      

      <div className="activities-section">
        <h2 className="section-title">Your Joined Activities</h2>
        
        {joinedActivities.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No Activities Yet</h3>
            <p>You haven't joined any activities yet. Browse available activities to get started!</p>
          </div>
        ) : (
          <div className="activities-grid">
            {joinedActivities.map((act) => (
              <ActivityCard
                key={act._id}
                id={act._id}
                title={act.title}
                description={act.description}
                date={act.date}
                time={act.startTime || act.time}
                location={act.location}
                requiredSkills={act.requiredSkills}
                isJoined={true}
                onLeave={() => handleLeave(act._id)}
                onMarkAttendance={() => handleMarkAttendance(act._id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};


export default VolunteerDashboard;

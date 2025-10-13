import React from 'react';
import axios from 'axios';
import './AvailableActivityCard.css';

const AvailableActivityCard = ({
  id,
  title,
  description,
  date,
  time,
  location,
  requiredSkills,
  isJoined,
  onJoin,
  onLeave,
  onMarkAttendance
}) => {
  const handleJoin = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please log in to join an activity.');
        return;
      }

      const res = await axios.post(
        `http://localhost:5000/api/activities/join/${id}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert(res.data.message || 'Successfully joined!');
      if (onJoin) onJoin();
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to join activity';
      alert(msg);
      console.error('Join error:', error);
    }
  };

  const handleLeave = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/activities/leave/${id}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      alert(data.message);
      if (onLeave) onLeave();
    } catch (err) {
      console.error('❌ Error leaving activity:', err);
      alert('Could not leave the activity');
    }
  };

  const handleMarkAttendance = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/activities/attendance/${id}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      alert(data.message);
      if (onMarkAttendance) onMarkAttendance();
    } catch (err) {
      console.error("❌ Error marking attendance:", err.message);
      alert("❌ Failed to mark attendance");
    }
  };

  // Truncate description to 2-3 lines
  const truncateDescription = (text, maxLength = 100) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  // Format date and time
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    if (!timeString) return 'TBD';
    return timeString;
  };

  // Get image path based on activity title or use default
  const getImagePath = (activityTitle) => {
    const imageMap = {
      'Blood Donation': '/Blood_D.jpg',
      'Community Cleanup': '/swachh_B.webp',
      'Food Drive': '/clothes_B.webp',
      'Teaching': '/career-g.jpg',
      'Elderly Care': '/old_age home.webp',
      'Environmental': '/tree_p.jpg',
      'Healthcare': '/Blood_D.jpg',
      'Education': '/career-g.jpg',
      'Animal Care': '/volunteer.jpeg',
      'Disaster Relief': '/volunteer.jpeg',
      'Plastic': '/plastic.jpg',
      'Cleanup': '/swachh_B.webp',
      'Clothes': '/clothes_B.webp',
      'Career': '/career-g.jpg',
      'Old Age': '/old_age home.webp',
      'Tree': '/tree_p.jpg'
    };
    
    // Try to find matching image by title
    for (const [key, value] of Object.entries(imageMap)) {
      if (activityTitle.toLowerCase().includes(key.toLowerCase())) {
        return value;
      }
    }
    
    // Default image if no match found
    return '/volunteer.jpeg';
  };

  return (
    <div className="available-activity-card">
      {/* Circular Activity Image */}
      <div className="activity-image-container">
        <div className="activity-image">
          <img 
            src={getImagePath(title)} 
            alt={title}
            className="activity-image-img"
            onError={(e) => {
              e.target.src = '/volunteer.jpeg';
            }}
          />
        </div>
      </div>

      {/* Card Content */}
      <div className="card-content">
        <h3 className="activity-title">{title}</h3>
        
        <p className="activity-description">
          {truncateDescription(description)}
        </p>

        {/* Date & Time */}
        <div className="info-section">
          <div className="info-item">
            <span className="info-icon">📅</span>
            <span className="info-text">{formatDate(date)}</span>
          </div>
          <div className="info-item">
            <span className="info-icon">⏰</span>
            <span className="info-text">{formatTime(time)}</span>
          </div>
        </div>

        {/* Location */}
        <div className="info-section">
          <div className="info-item">
            <span className="info-icon">📍</span>
            <span className="info-text">{location || 'TBD'}</span>
          </div>
        </div>

        {/* Required Skills */}
        <div className="skills-section">
          <span className="skills-label">Required Skills:</span>
          <div className="skills-badges">
            {requiredSkills && requiredSkills.length > 0 ? (
              requiredSkills.map((skill, index) => (
                <span key={index} className="skill-badge">
                  {skill}
                </span>
              ))
            ) : (
              <span className="no-skills">No specific skills required</span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="card-actions">
          {isJoined ? (
            <>
              <button onClick={handleLeave} className="btn btn-danger">
                Leave Activity
              </button>
              <button onClick={handleMarkAttendance} className="btn btn-success">
                Mark Attendance
              </button>
            </>
          ) : (
            <button onClick={handleJoin} className="btn btn-primary">
              Join Activity
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AvailableActivityCard;

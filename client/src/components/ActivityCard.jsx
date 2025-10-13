    import React from 'react';
import axios from 'axios';
import './ActivityCard.css';

const ActivityCard = ({
  id,
  title,
  description,
  date,
  time,
  location,
  requiredSkills,
  isJoined,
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
      window.location.reload(); // 👈 refresh to update state (optional)
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to join activity';
      alert(msg);
      console.error('Join error:', error);
    }
  };

  const handleFeedback = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please log in to submit feedback.');
        return;
      }

      const ratingStr = window.prompt('Rate this activity (1-5):');
      if (ratingStr === null) return; // cancelled
      const rating = Number(ratingStr);
      if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
        alert('Please enter a number between 1 and 5.');
        return;
      }

      const comment = window.prompt('Optional comment:') || '';

      await axios.post(
        `http://localhost:5000/api/activities/feedback/${id}`,
        { rating, comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert('Thank you! Your feedback has been recorded.');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to submit feedback';
      alert(msg);
      console.error('Feedback error:', err);
    }
  };

  // Truncate description to 2-3 lines
  const truncateDescription = (text, maxLength = 120) => {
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
    <div className="activity-card">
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
        <div className="info-row">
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
        <div className="info-row">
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
          {onLeave ? (
            <button onClick={onLeave} className="btn btn-danger">
              Leave Activity
            </button>
          ) : isJoined ? (
            <button className="btn btn-disabled" disabled>
              Already Joined
            </button>
          ) : (
            <button onClick={handleJoin} className="btn btn-primary">
              Join Activity
            </button>
          )}

          {isJoined && (
            <button onClick={onMarkAttendance} className="btn btn-success">
              Mark Attendance
            </button>
          )}

          {onMarkAttendance && !isJoined && (
            <button onClick={onMarkAttendance} className="btn btn-success">
              Mark Attendance
            </button>
          )}

          {isJoined && (
            <button onClick={handleFeedback} className="btn btn-secondary">
              Give Feedback
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ActivityCard;

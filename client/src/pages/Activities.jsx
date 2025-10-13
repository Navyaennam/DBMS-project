import React, { useEffect, useState } from 'react';
import AvailableActivityCard from '../components/AvailableActivityCard';
import './Activities.css';

const Activities = () => {
  const [activities, setActivities] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [joinedIds, setJoinedIds] = useState([]);
  const [loading, setLoading] = useState(true);

  // Example dummy activities (used if API is unavailable)
  const DUMMY_ACTIVITIES = [
    {
      _id: 'd1',
      title: 'Community Cleanup at Riverside',
      description: 'Join us to clean the riverside park area and promote environmental awareness.',
      date: new Date().toISOString(),
      time: '10:00 AM',
      location: 'Riverside Park',
      requiredSkills: ['Teamwork', 'Physical Stamina']
    },
    {
      _id: 'd2',
      title: 'Blood Donation Camp',
      description: 'Help organize and support a local blood donation drive.',
      date: new Date().toISOString(),
      time: '02:00 PM',
      location: 'City Hospital',
      requiredSkills: ['Organization', 'Communication']
    },
    {
      _id: 'd3',
      title: 'Teaching Assistance',
      description: 'Assist with after-school tutoring for middle school students.',
      date: new Date().toISOString(),
      time: '04:30 PM',
      location: 'Community Center',
      requiredSkills: ['Teaching', 'Patience']
    }
  ];

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');

        // 1️⃣ Fetch all activities
        const resAll = await fetch('http://localhost:5000/api/activities');
        const allData = await resAll.json();
        setActivities(Array.isArray(allData) ? allData : DUMMY_ACTIVITIES);

        // 2️⃣ Fetch joined activities
        const resJoined = await fetch('http://localhost:5000/api/activities/joined', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const joinedData = await resJoined.json();
        const joinedIdsOnly = joinedData.map((a) => a._id);
        setJoinedIds(joinedIdsOnly);
      } catch (err) {
        console.error('❌ Error fetching activities:', err);
        // Fallback to dummy data for demo
        setActivities(DUMMY_ACTIVITIES);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  const handleJoin = (activityId) => {
    setJoinedIds(prev => [...prev, activityId]);
  };

  const handleLeave = (activityId) => {
    setJoinedIds(prev => prev.filter(id => id !== activityId));
  };

  const handleMarkAttendance = () => {
    // Attendance marking logic is handled in the card component
  };

  const normalized = (text) => (text || '').toString().toLowerCase();
  const filteredActivities = activities.filter((a) => {
    const q = normalized(searchTerm);
    if (!q) return true;
    const inTitle = normalized(a.title).includes(q);
    const inDesc = normalized(a.description).includes(q);
    const skillsText = Array.isArray(a.requiredSkills) ? a.requiredSkills.join(' ') : '';
    const inSkills = normalized(skillsText).includes(q);
    return inTitle || inDesc || inSkills;
  });

  return (
    <div className="activities-page">
      <div className="page-header">
        <h1 className="page-title">Available Activities</h1>
        <p className="page-subtitle">Discover and join volunteer activities in your community</p>
      </div>

      {/* Search Bar */}
      <div className="activities-search">
        <div className="search-bar">
          <span className="search-icon" aria-hidden="true">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search by title, description, or skills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search activities"
          />
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading activities...</p>
        </div>
      ) : activities.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3>No Activities Available</h3>
          <p>There are currently no activities available. Check back later for new opportunities!</p>
        </div>
      ) : (
        <>
          {filteredActivities.length === 0 ? (
            <div className="no-results">No activities found</div>
          ) : (
            <div className="activities-grid">
              {filteredActivities.map((act) => (
                <AvailableActivityCard
                  key={act._id}
                  id={act._id}
                  title={act.title}
                  description={act.description}
                  date={act.date}
                  time={act.startTime || act.time}
                  location={act.location}
                  requiredSkills={act.requiredSkills}
                  isJoined={joinedIds.includes(act._id)}
                  onJoin={() => handleJoin(act._id)}
                  onLeave={() => handleLeave(act._id)}
                  onMarkAttendance={handleMarkAttendance}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Activities;

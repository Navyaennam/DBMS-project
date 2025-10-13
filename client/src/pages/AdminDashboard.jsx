import React, { useState, useEffect } from 'react';
import { differenceInDays } from 'date-fns';

const AdminDashboard = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [skills, setSkills] = useState('');
  const [hours, setHours] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [location, setLocation] = useState('');
  const [editId, setEditId] = useState(null);

  const [activities, setActivities] = useState([]);
  const [analytics, setAnalytics] = useState({
    totalActivities: 0,
    totalParticipants: 0,
    avgParticipants: 0,
    totalVolunteerHours: 0,
    activitiesThisWeek: 0,
    mostPopularActivity: '',
    upcomingActivities: [],
    volunteersWithoutAttendance: [],
    topContributors: [],
  });

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/activities/admin/analytics', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setAnalytics(data);
      setActivities(data.allActivities || []); // use this only if backend sends activities too
    } catch (err) {
      console.error('❌ Failed to fetch analytics:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const activityData = {
      title,
      description,
      date: new Date(date).toISOString(),
      requiredSkills: skills.split(',').map(s => s.trim()),
      hours: Number(hours),
      startTime,
      endTime,
      location,
    };

    try {
      const token = localStorage.getItem('token');
      if (editId) {
        await fetch(`http://localhost:5000/api/activities/${editId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(activityData),
        });
        alert('✅ Activity updated!');
      } else {
        await fetch('http://localhost:5000/api/activities/create', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(activityData),
        });
        alert('✅ Activity created!');
      }

      fetchAnalytics();
      resetForm();
    } catch (err) {
      alert('❌ Failed to submit activity.');
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this activity?')) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/activities/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Delete failed');
      alert(data.message || 'Activity deleted!');
      fetchAnalytics();
    } catch (err) {
      console.error('❌ Could not delete activity', err);
    }
  };

  const handleEdit = (activity) => {
    setEditId(activity._id);
    setTitle(activity.title);
    setDescription(activity.description);
    setDate(activity.date.split('T')[0]);
    setSkills(activity.requiredSkills.join(', '));
    setHours(activity.hours);
    setStartTime(activity.startTime || '');
    setEndTime(activity.endTime || '');
    setLocation(activity.location || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setEditId(null);
    setTitle('');
    setDescription('');
    setDate('');
    setSkills('');
    setHours('');
    setStartTime('');
    setEndTime('');
    setLocation('');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Admin Dashboard</h2>

      {/* 🔍 Analytics */}
      <div style={{ backgroundColor: '#f4f6f9', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
        <h3>📈 Analytics Overview</h3>
        <p><strong>Total Activities:</strong> {analytics.totalActivities}</p>
        <p><strong>Unique Participants:</strong> {analytics.totalParticipants}</p>
        <p><strong>Avg. Participants / Activity:</strong> {analytics.avgParticipants}</p>
        <p><strong>Total Volunteer Hours:</strong> {analytics.totalVolunteerHours}</p>
        <p><strong>Activities This Week:</strong> {analytics.activitiesThisWeek}</p>
        <p><strong>Most Popular Activity:</strong> {analytics.mostPopularActivity || 'N/A'}</p>
      </div>

      {/* 📅 Upcoming */}
      <div style={{ marginBottom: '30px' }}>
        <h4>📅 Upcoming Activities (Next 7 Days)</h4>
        <ul>
          {analytics.upcomingActivities?.length === 0 ? (
            <li>No upcoming activities.</li>
          ) : (
            analytics.upcomingActivities?.map((act) => (
              <li key={act._id}>{act.title} – {new Date(act.date).toDateString()}</li>
            ))
          )}
        </ul>
      </div>

      {/* ❗ No Attendance */}
      <div style={{ marginBottom: '30px' }}>
        <h4>🚨 Volunteers Without Attendance</h4>
        <ul>
          {analytics.volunteersWithoutAttendance?.length === 0 ? (
            <li>All active volunteers have marked attendance.</li>
          ) : (
            analytics.volunteersWithoutAttendance?.map((v) => (
              <li key={v._id}>{v.name} – {v.email}</li>
            ))
          )}
        </ul>
      </div>

      {/* 🏅 Top Contributors */}
      <div style={{ marginBottom: '30px' }}>
        <h4>🏅 Top Contributing Volunteers</h4>
        <ul>
          {analytics.topContributors?.length === 0 ? (
            <li>No contributions yet.</li>
          ) : (
            analytics.topContributors?.map((v) => (
              <li key={v._id}>{v.name} – {v.totalHours} hrs</li>
            ))
          )}
        </ul>
      </div>

      <hr />
      {/* 📝 Form */}
      <h3>Create / Edit Activity</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Activity Title" value={title} onChange={(e) => setTitle(e.target.value)} required /><br /><br />
        <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required /><br /><br />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required /><br /><br />
        <input type="text" placeholder="Required Skills (comma-separated)" value={skills} onChange={(e) => setSkills(e.target.value)} required /><br /><br />
        <input type="number" placeholder="Volunteer Hours" value={hours} onChange={(e) => setHours(e.target.value)} required /><br /><br />
        <input type="time" placeholder="Start Time" value={startTime} onChange={(e) => setStartTime(e.target.value)} required /><br /><br />
        <input type="time" placeholder="End Time" value={endTime} onChange={(e) => setEndTime(e.target.value)} required /><br /><br />
        <input type="text" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} required /><br /><br />

        <button type="submit">{editId ? 'Update Activity' : 'Create Activity'}</button>
        {editId && <button type="button" onClick={resetForm} style={{ marginLeft: '10px' }}>Cancel Edit</button>}
      </form>

      <hr />
      <h3>All Activities</h3>
      <ul>
        {activities.length === 0 ? (
          <p>No activities yet.</p>
        ) : (
          activities.map((a) => (
            <li key={a._id}>
              <strong>{a.title}</strong> – {new Date(a.date).toLocaleDateString()}<br />
              📍 {a.location} | 🕒 {a.startTime} - {a.endTime}<br />
              <small>{a.description}</small><br />
              <button onClick={() => handleEdit(a)} style={{ color: 'blue', marginRight: '10px' }}>✏️ Edit</button>
              <button onClick={() => handleDelete(a._id)} style={{ color: 'red' }}>🗑️ Delete</button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default AdminDashboard;

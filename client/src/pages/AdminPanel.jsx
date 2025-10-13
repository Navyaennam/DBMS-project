import React, { useEffect, useState } from 'react';

const AdminPanel = () => {
  const [activities, setActivities] = useState([]);
  const [selected, setSelected] = useState(null);
  const [participants, setParticipants] = useState([]);

  // Form state for creating activity
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [skills, setSkills] = useState('');

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/activities');
      const data = await res.json();
      setActivities(data);
    } catch (err) {
      console.error('Error fetching activities:', err);
    }
  };

  const viewParticipants = async (activityId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/activities/participants/${activityId}`);
      const data = await res.json();
      setSelected(data.title);
      setParticipants(data.participants);
    } catch (err) {
      console.error('Error fetching participants:', err);
    }
  };

  const handleCreate = async (e) => {
  e.preventDefault();
  try {
    const res = await fetch('http://localhost:5000/api/activities/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title,
        description,
        date: new Date(date).toISOString(),
        requiredSkills: skills.split(',').map((s) => s.trim()),
      }),
    });

    await res.json();
    alert('✅ Activity created!');
    await fetchActivities();

    setTitle('');
    setDescription('');
    setDate('');
    setSkills('');
  } catch (err) {
    alert('Failed to create activity.');
    console.error(err);
  }
};

  return (
    <div style={{ padding: '20px' }}>
      <h2>Admin Panel</h2>

      <a
        href="/admin"
        style={{ marginBottom: '20px', display: 'inline-block', color: '#3498db' }}
      >
        ⬅️ Back to Admin Dashboard
      </a>

      <h3>All Activities</h3>
<ul>
  {activities.map((a) => (
    <li key={a._id} style={{ marginBottom: '20px' }}>
      <strong>{a.title}</strong> – {new Date(a.date).toLocaleDateString()}
      <p><strong>Required Skills:</strong> {a.requiredSkills.join(', ')}</p>
      <p><strong>Volunteer Hours:</strong> {a.hours}</p>
      <p><strong>Participants Joined:</strong> {a.participants.length}</p>
      <p><strong>Attendance Count:</strong> {a.attendance?.length || 0}</p> {/* ✅ This line shows attendance */}
      <button onClick={() => viewParticipants(a._id)}>View Participants</button>
    </li>
  ))}
</ul>


      {selected && (
        <div style={{ marginTop: '30px' }}>
          <h4>Participants for: {selected}</h4>
          {participants.length === 0 ? (
            <p>No one has joined yet.</p>
          ) : (
            <ul>
              {participants.map((p) => (
                <li key={p._id}>{p.name} – {p.email}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      <hr style={{ marginTop: '40px', marginBottom: '20px' }} />
      <h3>Create New Activity</h3>
      <form onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br /><br />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <br /><br />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <br /><br />
        <input
          type="text"
          placeholder="Required Skills (comma separated)"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          required
        />
        <br /><br />
        <button type="submit">Create Activity</button>
      </form>
    </div>
  );
};

export default AdminPanel;

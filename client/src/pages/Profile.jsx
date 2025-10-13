import React, { useEffect, useState } from 'react';
import './Profile.css';

const Profile = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    gender: '',
    nationality: '',
    address: '',
    profilePic: '',
  });
  const [file, setFile] = useState(null); // ✅ file state
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/users/profile', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        if (res.ok) {
          setFormData(data);
        } else {
          alert(data.message || 'Failed to load profile');
        }
      } catch (err) {
        console.error('Error fetching profile:', err);
      }
    };

    fetchProfile();
  }, [token]);

  // ✅ Handle input text changes
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // ✅ Handle file change
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // ✅ Submit form with FormData
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append('name', formData.name);
    // Email is not editable via API; don't send
    data.append('phone', formData.phone);
    data.append('dob', formData.dob);
    data.append('gender', formData.gender);
    data.append('nationality', formData.nationality);
    data.append('address', formData.address);
    if (file) {
      data.append('profilePic', file);
    }

    try {
      const res = await fetch('http://localhost:5000/api/users/profile', {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`, // ✅ don't set Content-Type for FormData
          Accept: 'application/json',
        },
        body: data,
      });

      let result;
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        result = await res.json();
      } else {
        const text = await res.text();
        throw new Error(text.slice(0, 200));
      }

      if (res.ok) {
        alert('✅ Profile updated successfully');
        setFormData(result);
      } else {
        alert(result.message || 'Failed to update profile');
      }
    } catch (err) {
      console.error('Error updating profile:', err);
      alert('An error occurred while updating your profile.');
    }
  };

  return (
    <div className="profile-container">
      <h2>Volunteer Profile – Nirmaan</h2>

      {/* ✅ Display profile pic */}
      <div className="profile-pic-container">
        <img
          src={
            formData.profilePic
              ? `http://localhost:5000${formData.profilePic}`
              : '/default-avatar.png'
          }
          alt="Profile"
          className="profile-pic"
        />
      </div>

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <label>Profile Picture:</label>
        <input type="file" name="profilePic" onChange={handleFileChange} />

        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          disabled // email shouldn’t be editable
        />

        <label>Phone:</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone || ''}
          onChange={handleChange}
        />

        <label>Date of Birth:</label>
        <input
          type="date"
          name="dob"
          value={formData.dob || ''}
          onChange={handleChange}
        />

        <label>Gender:</label>
        <select
          name="gender"
          value={(formData.gender || '').toLowerCase()}
          onChange={handleChange}
        >
          <option value="">Select</option>
          <option value="female">Female</option>
          <option value="male">Male</option>
          <option value="other">Other</option>
        </select>

        <label>Nationality:</label>
        <input
          type="text"
          name="nationality"
          value={formData.nationality || ''}
          onChange={handleChange}
        />

        <label>Address:</label>
        <textarea
          name="address"
          value={formData.address || ''}
          onChange={handleChange}
        ></textarea>

        <button type="submit">Update Profile</button>
      </form>
    </div>
  );
};

export default Profile;

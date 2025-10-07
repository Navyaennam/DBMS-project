import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Header2 from './header2';
import './profilepage.css';

const ProfilePage = () => {
    const [user, setUser] = useState({
        name: "",
        email: "",
        phone: "",
        uid: ""
    });

    useEffect(() => {
        fetchUserData();
    }, []);

    const fetchUserData = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/user');
            const userData = response.data;

            if (userData) {
                setUser({
                    name: `${userData.firstName} ${userData.lastName}`,
                    email: userData.email,
                    phone: userData.phoneNumber,
                    uid: userData.uniqueIdentification
                });
            } else {
                console.error('Empty user data received.');
            }
        } catch (error) {
            console.error('Error fetching user data:', error);
        }
    };

    return (
        <div>
            <Header2 />
            <div className="profile-container">
                <div className="profile-header">
                    <h1 className="user-name">{user.name}</h1>
                </div>
                <div className="profile-details">
                    <div className="profile-section">
                        <h2>Contact Information</h2>
                        <p><strong>Name:</strong> {user.name}</p>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Phone:</strong> {user.phone}</p>
                        <p><strong>Unique Identification Number:</strong> {user.uid}</p>
                    </div>
                    <div className="profile-section">
                        <Link to="/wishlist"><button className="btn">Wishlist</button></Link>
                    </div>
                    <div className="profile-section">
                        <h2>Land Bought</h2>
                        <ul>
                            <li><img src="https://via.placeholder.com/150" alt="Land 1" className="land-1" /></li>
                            <li><img src="https://via.placeholder.com/150" alt="Land 2" className="land-2" /></li>
                            <li><img src="https://via.placeholder.com/150" alt="Land 3" className="land-3" /></li>
                        </ul>
                    </div>
                    <div className="profile-section">
                        <h2>Land Sold</h2>
                        <ul>
                            <li><img src="https://via.placeholder.com/150" alt="Land 4" className="land-4" /></li>
                            <li><img src="https://via.placeholder.com/150" alt="Land 5" className="land-5" /></li>
                            <li><img src="https://via.placeholder.com/150" alt="Land 6" className="land-6" /></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProfilePage;

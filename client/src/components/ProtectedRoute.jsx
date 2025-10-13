import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ roles, element }) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  if (!token || !roles.includes(role)) {
    return <Navigate to="/" />;
  }

  return element;
};

export default ProtectedRoute;
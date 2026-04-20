import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const admin = JSON.parse(sessionStorage.getItem("admin"));

    if (!admin || !admin.isLoggedIn) {
        return <Navigate to="/admin/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
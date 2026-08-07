import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import Loader from "../Loader/Loader";

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const location = useLocation();

    // Show loading spinner page if token validity check is in-progress
    if (loading) {
        return <Loader />;
    }

    // Redirect to login preserving navigation state if user session is missing
    if (!user) {
        if (location.state) {
            try {
                localStorage.setItem("pendingTripState", JSON.stringify(location.state));
            } catch (e) {
                console.warn("[ProtectedRoute] Could not preserve location state in localStorage:", e);
            }
        }
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
};

export default ProtectedRoute;

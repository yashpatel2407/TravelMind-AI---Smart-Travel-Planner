import React, { createContext, useState, useEffect } from "react";
import authService from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Verify token on mount to restore user session
    useEffect(() => {
        const checkAuth = async () => {
            const storedUser = localStorage.getItem("travelmind_user");
            if (storedUser) {
                try {
                    const parsed = JSON.parse(storedUser);
                    setUser(parsed);
                    
                    // Fetch fresh profile from backend to ensure token validity
                    const profileData = await authService.getProfile();
                    const updatedUser = { ...parsed, ...profileData.data };
                    setUser(updatedUser);
                    localStorage.setItem("travelmind_user", JSON.stringify(updatedUser));
                } catch (err) {
                    console.error("Session restore failed, clearing credentials:", err.message);
                    logout();
                }
            }
            setLoading(false);
        };
        checkAuth();
    }, []);

    // Login action
    const login = async (email, password) => {
        setLoading(true);
        setError(null);
        try {
            const res = await authService.login(email, password);
            if (res.success) {
                setUser(res.data);
                localStorage.setItem("travelmind_user", JSON.stringify(res.data));
                setLoading(false);
                return true;
            }
            setLoading(false);
            return false;
        } catch (err) {
            setLoading(false);
            const errMsg = err.response?.data?.message || "Invalid email or password";
            setError(errMsg);
            throw new Error(errMsg);
        }
    };

    // Google login action
    const googleLogin = async (credential) => {
        setLoading(true);
        setError(null);
        try {
            const res = await authService.googleLogin(credential);
            if (res.success) {
                setUser(res.data);
                localStorage.setItem("travelmind_user", JSON.stringify(res.data));
                setLoading(false);
                return true;
            }
            setLoading(false);
            return false;
        } catch (err) {
            setLoading(false);
            const errMsg = err.response?.data?.message || "Google authentication failed";
            setError(errMsg);
            throw new Error(errMsg);
        }
    };

    // Register action
    const register = async (name, email, password, phone) => {
        setLoading(true);
        setError(null);
        try {
            const res = await authService.register(name, email, password, phone);
            if (res.success) {
                setUser(res.data);
                localStorage.setItem("travelmind_user", JSON.stringify(res.data));
                setLoading(false);
                return true;
            }
            setLoading(false);
            return false;
        } catch (err) {
            setLoading(false);
            const errMsg = err.response?.data?.message || "Registration failed. Try again.";
            setError(errMsg);
            throw new Error(errMsg);
        }
    };

    // Logout action
    const logout = () => {
        setUser(null);
        localStorage.removeItem("travelmind_user");
    };

    // Update profile metadata
    const updateProfile = async (profileData) => {
        try {
            const res = await authService.updateProfile(profileData);
            if (res.success) {
                const storedUser = localStorage.getItem("travelmind_user");
                if (storedUser) {
                    const parsed = JSON.parse(storedUser);
                    const updatedUser = { ...parsed, ...res.data };
                    setUser(updatedUser);
                    localStorage.setItem("travelmind_user", JSON.stringify(updatedUser));
                }
                return true;
            }
            return false;
        } catch (err) {
            const errMsg = err.response?.data?.message || "Failed to update profile";
            setError(errMsg);
            throw new Error(errMsg);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                error,
                login,
                googleLogin,
                register,
                logout,
                updateProfile,
                setError,
                setUser
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

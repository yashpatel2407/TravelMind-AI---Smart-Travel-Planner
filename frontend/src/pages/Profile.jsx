import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import axiosInstance from "../utils/axiosConfig";

const Profile = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [completedTrips, setCompletedTrips] = useState([]);
    const [preferences] = useState(["Beach", "Nature", "Heritage"]);
    const [successMsg, setSuccessMsg] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const fetchCompletedTrips = async () => {
        try {
            const res = await axiosInstance.get("/trips?limit=10");
            if (res.data.success && res.data.data.trips) {
                const completed = res.data.data.trips.filter(t => t.status === "Completed");
                setCompletedTrips(completed);
            }
        } catch (error) {
            console.error("Failed to load travel history:", error.message);
        }
    };

    useEffect(() => {
        fetchCompletedTrips();
    }, []);

    const handleDeleteAccount = async () => {
        if (!window.confirm("WARNING: Are you sure you want to permanently delete your account? This action cannot be undone.")) return;
        setErrorMsg("");
        setSuccessMsg("");

        try {
            const res = await axiosInstance.delete("/auth/profile");
            if (res.data.success) {
                setSuccessMsg("Account deleted successfully. Logging out...");
                setTimeout(() => {
                    logout();
                    navigate("/");
                }, 2000);
            }
        } catch (error) {
            setErrorMsg(error.response?.data?.message || "Failed to delete account.");
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 pb-12">
            <main className="app-container py-8 space-y-6 max-w-4xl">
                
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                            User Profile Account
                        </h1>
                        <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">
                            Manage account information, phone number, and travel history
                        </p>
                    </div>

                    <Link
                        to="/edit-profile"
                        className="btn-primary !py-2 !px-4 text-xs"
                    >
                        Edit Profile
                    </Link>
                </div>

                {successMsg && <p className="text-xs font-bold text-emerald-600 bg-emerald-50 p-3 rounded-xl border border-emerald-100">{successMsg}</p>}
                {errorMsg && <p className="text-xs font-bold text-rose-600 bg-rose-50 p-3 rounded-xl border border-rose-100">{errorMsg}</p>}

                {user && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        
                        {/* Profile Info Card */}
                        <div className="md:col-span-1 app-card p-6 text-center space-y-4">
                            <div className="w-20 h-20 rounded-full bg-blue-600 text-white text-3xl font-black flex items-center justify-center mx-auto uppercase shadow-sm">
                                {user.name ? user.name[0] : "U"}
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-base font-black text-slate-900">{user.name}</h3>
                                <span className="px-2.5 py-0.5 bg-blue-50 text-blue-600 border border-blue-100 text-[10px] font-black uppercase rounded-md">
                                    {user.role}
                                </span>
                            </div>
                            
                            <div className="pt-4 border-t border-slate-100 text-left text-xs font-semibold text-slate-500 space-y-3">
                                <div>
                                    <span className="text-[9px] text-slate-400 uppercase font-black block">Email Address</span>
                                    <span className="text-slate-900 font-bold block mt-0.5">{user.email}</span>
                                </div>
                                <div>
                                    <span className="text-[9px] text-slate-400 uppercase font-black block">Phone Number</span>
                                    <span className="text-slate-900 font-bold block mt-0.5">{user.phone || "+91 8733986613"}</span>
                                </div>
                            </div>
                        </div>

                        {/* History & Controls */}
                        <div className="md:col-span-2 space-y-6">
                            
                            {/* Travel Preferences */}
                            <div className="app-card p-6 space-y-3">
                                <h3 className="text-sm font-black text-slate-900">✈️ Travel Preferences</h3>
                                <div className="flex flex-wrap gap-2">
                                    {preferences.map((pref, idx) => (
                                        <span key={idx} className="px-3 py-1 bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-lg">
                                            📌 {pref}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Completed Trips */}
                            <div className="app-card p-6 space-y-3">
                                <h3 className="text-sm font-black text-slate-900">🗺️ Travel History</h3>
                                {completedTrips.length === 0 ? (
                                    <p className="text-xs text-slate-400 font-semibold">No completed trips logged yet.</p>
                                ) : (
                                    <div className="space-y-2">
                                        {completedTrips.map(trip => (
                                            <div key={trip._id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center text-xs font-bold">
                                                <div>
                                                    <h4 className="font-extrabold text-slate-900">{trip.tripTitle}</h4>
                                                    <p className="text-[10px] text-slate-400">Duration: {trip.numberOfDays} Days | Budget: ₹{trip.budget}</p>
                                                </div>
                                                <span className="text-emerald-600 font-bold text-[10px]">✓ Visited</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Delete Account */}
                            <div className="p-6 border border-rose-200 bg-rose-50/50 rounded-2xl space-y-3">
                                <h3 className="text-xs font-black text-rose-600 uppercase tracking-wider">Danger Zone</h3>
                                <p className="text-xs text-slate-500 font-medium leading-relaxed">
                                    Permanently delete your account and all saved itineraries, expenses, and blog posts.
                                </p>
                                <button
                                    onClick={handleDeleteAccount}
                                    className="btn-danger !py-2 !px-4 text-xs"
                                >
                                    Delete Account
                                </button>
                            </div>

                        </div>

                    </div>
                )}

            </main>
        </div>
    );
};

export default Profile;

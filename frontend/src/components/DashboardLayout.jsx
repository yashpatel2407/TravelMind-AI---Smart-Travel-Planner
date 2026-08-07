import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const DashboardLayout = ({ children }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const menuItems = [
        { name: "Overview", path: "/dashboard", icon: "📊" },
        { name: "My Trips", path: "/my-trips", icon: "🧳" },
        { name: "Expense Tracker", path: "/dashboard/expense-tracker", icon: "💰" },
        { name: "Travel Map", path: "/map", icon: "🗺️" },
        { name: "Weather Advisory", path: "/weather", icon: "⛅" },
        { name: "AI Recommendations", path: "/recommendations", icon: "✈️" },
        { name: "ML Predictions", path: "/ml-predictions", icon: "🤖" },
        { name: "Global Search", path: "/global-search", icon: "🔍" },
        { name: "My Profile", path: "/profile", icon: "👤" }
    ];

    const isActive = (path) => location.pathname === path;

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row text-slate-800">
            
            {/* Mobile Header bar */}
            <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 shrink-0">
                <Link to="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white text-xs font-black shadow-sm">
                        TM
                    </div>
                    <span className="text-sm font-black tracking-tight text-slate-900">TravelMind AI</span>
                </Link>
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg focus:outline-none text-xs font-bold"
                >
                    Menu ☰
                </button>
            </div>

            {/* Sidebar Navigation Panel */}
            <aside className={`fixed md:sticky top-0 left-0 z-40 w-64 h-screen bg-white border-r border-slate-200 p-5 flex flex-col justify-between transition-transform duration-300 shrink-0 ${
                sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
            }`}>
                <div className="space-y-5">
                    {/* Brand Header */}
                    <div className="flex items-center justify-between">
                        <Link to="/" className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white text-sm font-black shadow-md shadow-blue-500/20">
                                ✈️
                            </div>
                            <span className="text-base font-black tracking-tight text-slate-900">
                                TravelMind <span className="text-blue-600">AI</span>
                            </span>
                        </Link>
                        <button
                            className="md:hidden p-1.5 text-slate-400 hover:text-slate-600 focus:outline-none"
                            onClick={() => setSidebarOpen(false)}
                        >
                            ✕
                        </button>
                    </div>

                    {/* User Profile Badge */}
                    <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-sm uppercase shadow-sm">
                            {user?.name ? user.name[0] : "U"}
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs font-black text-slate-900 truncate leading-snug">{user?.name || "Explorer"}</p>
                            <span className="text-[10px] text-slate-400 font-bold uppercase">{user?.role || "User"} Account</span>
                        </div>
                    </div>

                    {/* Navigation Menu */}
                    <nav className="space-y-1 overflow-y-auto max-h-[calc(100vh-260px)] pr-1">
                        {menuItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setSidebarOpen(false)}
                                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                                    isActive(item.path)
                                        ? "bg-blue-600 text-white shadow-sm shadow-blue-500/20"
                                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                }`}
                            >
                                <span className="text-sm">{item.icon}</span>
                                <span>{item.name}</span>
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Footer Actions */}
                <div className="space-y-2 pt-3 border-t border-slate-100">
                    {user?.role === "Admin" && (
                        <Link
                            to="/admin"
                            onClick={() => setSidebarOpen(false)}
                            className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
                        >
                            <span className="text-sm">🛠️</span>
                            <span>Admin Console</span>
                        </Link>
                    )}

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition-colors text-left"
                    >
                        <span className="text-sm">🚪</span>
                        <span>Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Backdrop Overlay for Mobile Drawer */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/20 backdrop-blur-xs z-30 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                ></div>
            )}

            {/* Main Content Area */}
            <div className="flex-grow min-w-0 flex flex-col">
                <main className="flex-grow">
                    {children}
                </main>
            </div>

        </div>
    );
};

export default DashboardLayout;

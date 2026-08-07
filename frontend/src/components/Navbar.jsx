import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    // Force global light theme on mount
    useEffect(() => {
        document.documentElement.classList.remove("dark");
    }, []);

    const handleLogout = () => {
        logout();
        navigate("/");
        setIsOpen(false);
    };

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Destinations", path: "/explorer" },
        { name: "AI Planner", path: "/planner" },
        { name: "About", path: "/about" },
        { name: "Contact", path: "/contact" }
    ];

    const isActive = (path) => {
        if (path === "/") {
            return location.pathname === "/";
        }
        return location.pathname.startsWith(path);
    };

    const isDashboardActive = () => {
        const dashboardPaths = ["/dashboard", "/my-trips", "/expenses", "/map", "/tracker", "/weather", "/ml-predictions", "/global-search", "/recommendations", "/admin"];
        return dashboardPaths.some(path => location.pathname.startsWith(path));
    };

    return (
        <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    
                    {/* Brand Logo */}
                    <div className="flex-shrink-0">
                        <Link to="/" className="flex items-center gap-2.5 group">
                            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/20 group-hover:scale-105 transition-transform duration-300">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                                </svg>
                            </div>
                            <span className="text-lg font-black text-slate-900 tracking-tight">
                                TravelMind <span className="text-blue-600 font-extrabold">AI</span>
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                                    isActive(link.path)
                                        ? "text-blue-600 bg-blue-50/80"
                                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                                }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        
                        {/* Dashboard Dropdown for Authenticated Users */}
                        {user && (
                            <div 
                                className="relative"
                                onMouseEnter={() => setDropdownOpen(true)}
                                onMouseLeave={() => setDropdownOpen(false)}
                            >
                                <button
                                    onClick={() => navigate("/dashboard")}
                                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-1.5 focus:outline-none ${
                                        isDashboardActive()
                                            ? "text-blue-600 bg-blue-50/80"
                                            : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                                    }`}
                                >
                                    <span>Dashboard</span>
                                    <span className="text-[10px] opacity-70">▼</span>
                                </button>
                                
                                {dropdownOpen && (
                                    <div className="absolute left-0 mt-1 w-52 rounded-2xl bg-white border border-slate-200 shadow-xl p-2 z-50 space-y-0.5 animate-fade-in">
                                        <Link to="/dashboard" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            📊 Overview Index
                                        </Link>
                                        <Link to="/my-trips" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            🧳 My Saved Trips
                                        </Link>
                                        <Link to="/dashboard/expense-tracker" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            💰 Expense Tracker
                                        </Link>
                                        <Link to="/map" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            🗺️ Travel Map
                                        </Link>
                                        <Link to="/weather" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            ⛅ Weather Advisory
                                        </Link>
                                        <Link to="/recommendations" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            ✈️ AI Recommendations
                                        </Link>
                                        <Link to="/ml-predictions" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            🤖 ML Predictions
                                        </Link>
                                        <Link to="/global-search" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            🔍 Global Search
                                        </Link>
                                        {user.role === "Admin" && (
                                            <Link to="/admin" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-extrabold text-rose-600 hover:bg-rose-50 transition-colors border-t border-slate-100 pt-2 mt-1">
                                                🛠️ Admin Console
                                            </Link>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Right Side Options */}
                    <div className="hidden md:flex items-center gap-3">
                        {user ? (
                            <div className="flex items-center gap-2.5">
                                <Link to="/profile" className="text-slate-700 hover:text-blue-600 font-bold text-xs px-3 py-2 transition-colors flex items-center gap-2 bg-slate-100/70 hover:bg-slate-100 rounded-xl">
                                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-[10px] font-black flex items-center justify-center">
                                        {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                                    </span>
                                    <span>{user.name || "Profile"}</span>
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="btn-danger !py-2 !px-3.5 text-xs"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Link
                                    to="/login"
                                    className="text-slate-700 hover:text-blue-600 font-bold text-xs px-3.5 py-2 transition-colors"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="btn-primary !py-2 !px-4 text-xs"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Toggle Button */}
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                {isOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                                )}
                            </svg>
                        </button>
                    </div>

                </div>
            </div>

            {/* Mobile Drawer Menu */}
            {isOpen && (
                <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto animate-fade-in">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={`block px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                                isActive(link.path)
                                    ? "text-blue-600 bg-blue-50"
                                    : "text-slate-700 hover:bg-slate-50"
                            }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    
                    {/* Mobile Dashboard Panel Sub-Links */}
                    {user && (
                        <div className="space-y-1 pt-3 border-t border-slate-100">
                            <span className="block px-4 text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">
                                User Dashboard
                            </span>
                            <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50">📊 Overview Index</Link>
                            <Link to="/my-trips" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50">🧳 My Saved Trips</Link>
                            <Link to="/map" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50">🗺️ Travel Map</Link>
                            <Link to="/tracker" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50">💸 Expense Tracker</Link>
                            <Link to="/weather" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50">⛅ Weather Advisory</Link>
                            <Link to="/recommendations" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50">✈️ AI Recommendations</Link>
                            <Link to="/ml-predictions" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50">🤖 ML Predictions</Link>
                            <Link to="/global-search" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50">🔍 Global Search</Link>
                            {user.role === "Admin" && (
                                <Link to="/admin" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50">🛠️ Admin Console</Link>
                            )}
                        </div>
                    )}

                    <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                        {user ? (
                            <>
                                <Link
                                    to="/profile"
                                    onClick={() => setIsOpen(false)}
                                    className="w-full text-center text-slate-700 font-bold px-4 py-2 rounded-xl border border-slate-200 text-xs block"
                                >
                                    Profile Details
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="w-full text-center btn-danger text-xs !py-2 block"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    onClick={() => setIsOpen(false)}
                                    className="w-full text-center text-slate-700 font-bold px-4 py-2 rounded-xl border border-slate-200 text-xs block"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    onClick={() => setIsOpen(false)}
                                    className="w-full text-center btn-primary text-xs !py-2 block"
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;

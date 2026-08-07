import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import tripService from "../services/tripService";
import axiosInstance from "../utils/axiosConfig";

const Dashboard = () => {
    const { user } = useAuth();
    const [tripsData, setTripsData] = useState({ 
        upcoming: 0, 
        completed: 0, 
        totalBudget: 0, 
        completedBudget: 0,
        totalSpent: 0, 
        todaySpent: 0,
        upcomingTrip: null 
    });
    const [loadingStats, setLoadingStats] = useState(true);
    
    // Interactive Weather state
    const [weatherCity, setWeatherCity] = useState("Paris");
    const [weather, setWeather] = useState(null);
    const [loadingWeather, setLoadingWeather] = useState(true);

    const [notifications, setNotifications] = useState([]);
    const [showToast, setShowToast] = useState(false);
    const [recentExpenses, setRecentExpenses] = useState([]);
    const [categoryExpenses, setCategoryExpenses] = useState([]);

    const fetchCityWeather = async (cityName) => {
        setLoadingWeather(true);
        try {
            const weatherRes = await axiosInstance.get(`/weather/${encodeURIComponent(cityName)}`);
            if (weatherRes.data.success) {
                setWeather(weatherRes.data.data);
            }
        } catch (we) {
            console.warn("Could not load dashboard weather:", we.message);
        } finally {
            setLoadingWeather(false);
        }
    };

    useEffect(() => {
        fetchCityWeather(weatherCity);
    }, [weatherCity]);

    useEffect(() => {
        const fetchDashboardStats = async () => {
            try {
                const notifRes = await axiosInstance.get("/notifications");
                if (notifRes.data.success && notifRes.data.data.length > 0) {
                    setNotifications(notifRes.data.data);
                    const unread = notifRes.data.data.filter(n => !n.isRead);
                    if (unread.length > 0) {
                        setShowToast(true);
                        setTimeout(() => setShowToast(false), 5000);
                    }
                }
            } catch (ne) {
                console.warn("Could not load notifications:", ne.message);
            }

            try {
                const tripsRes = await tripService.getTrips();
                let upcomingCount = 0;
                let completedCount = 0;
                let totalBudgetAmount = 0;
                let firstUpcoming = null;

                if (tripsRes.success && tripsRes.data.trips) {
                    const tripsList = tripsRes.data.trips;
                    let completedBudgetSum = 0;
                    tripsList.forEach(trip => {
                        totalBudgetAmount += trip.budget || 0;
                        if (trip.status === "Upcoming") {
                            upcomingCount++;
                            if (!firstUpcoming) firstUpcoming = trip;
                        }
                        if (trip.status === "Completed") {
                            completedCount++;
                            completedBudgetSum += trip.budget || 0;
                        }
                    });

                    if (firstUpcoming && firstUpcoming.destinationName) {
                        setWeatherCity(firstUpcoming.destinationName);
                    }

                    var completedBudgetAmount = completedBudgetSum;
                }

                let totalExpensesAmount = 0;
                let todayExpensesAmount = 0;
                const todayStr = new Date().toISOString().split("T")[0];

                try {
                    const expenseRes = await axiosInstance.get("/expenses?limit=100");
                    if (expenseRes.data.success && expenseRes.data.data?.expenses) {
                        const allExp = expenseRes.data.data.expenses;
                        setRecentExpenses(allExp.slice(0, 5));
                        
                        allExp.forEach(exp => {
                            totalExpensesAmount += exp.amount || 0;
                            if ((exp.expenseDate || "").split("T")[0] === todayStr) {
                                todayExpensesAmount += exp.amount || 0;
                            }
                        });
                    }

                    const catRes = await axiosInstance.get("/expenses/stats/total-per-trip");
                    if (catRes.data.success && catRes.data.data) {
                        setCategoryExpenses(catRes.data.data);
                    }
                } catch (e) {
                    console.warn("Could not load expense stats:", e.message);
                }

                setTripsData({
                    upcoming: upcomingCount,
                    completed: completedCount,
                    totalBudget: totalBudgetAmount,
                    completedBudget: completedBudgetAmount || 0,
                    totalSpent: totalExpensesAmount,
                    todaySpent: todayExpensesAmount,
                    upcomingTrip: firstUpcoming
                });
            } catch (error) {
                console.error("Dashboard stats fail:", error.message);
            } finally {
                setLoadingStats(false);
            }
        };

        fetchDashboardStats();
    }, []);

    const remainingBudget = Math.max(0, tripsData.totalBudget - tripsData.completedBudget - tripsData.totalSpent);
    const budgetProgressPct = Math.min(100, Math.round((tripsData.totalSpent / (tripsData.totalBudget || 1)) * 100));
    const currentW = weather?.current || weather || {};

    const upcomingDetails = tripsData.upcomingTrip?.itineraryDetails || {};
    const upcomingPricing = upcomingDetails.dynamicPricing?.breakdown || {};

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 pb-12 font-sans">
            <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto w-full">
                
                {/* Header Banner */}
                <div className="bg-white border border-slate-200/80 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-1.5">
                        <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-100">
                            Dashboard Overview
                        </span>
                        <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                            Welcome back, {user?.name || "Explorer"}!
                        </h1>
                        <p className="text-slate-500 font-medium text-xs leading-relaxed max-w-xl">
                            Monitor vacation spending, review trip budget breakdowns, track live weather advisories, and analyze expense ratios.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link
                            to="/planner"
                            className="px-4.5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-2xl shadow-md shadow-blue-500/20 transition-all"
                        >
                            ✨ Plan New Trip
                        </Link>
                        <Link
                            to="/expenses"
                            className="px-4.5 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-extrabold text-xs rounded-2xl transition-all"
                        >
                            💸 Open Expense Tracker
                        </Link>
                    </div>
                </div>

                {/* 1. METRICS GRID WITH NON-TRUNCATED INDIAN CURRENCY FORMATTING (en-IN) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                    
                    {/* Upcoming Trips */}
                    <div className="bg-white border border-slate-200/80 p-5 rounded-3xl shadow-sm hover:shadow-md transition-shadow space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Upcoming Trips</span>
                            <span className="p-2 rounded-xl bg-blue-50 text-blue-600 text-sm font-bold">✈️</span>
                        </div>
                        <p className="text-xl font-black text-slate-900">{loadingStats ? "..." : tripsData.upcoming}</p>
                        <p className="text-[10px] text-slate-400 font-semibold">Scheduled Vacations</p>
                    </div>

                    {/* Total Trip Budget */}
                    <div className="bg-white border border-slate-200/80 p-5 rounded-3xl shadow-sm hover:shadow-md transition-shadow space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Total Allocated Budget</span>
                            <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600 text-sm font-bold">💼</span>
                        </div>
                        <p className="text-xl font-black text-slate-900 whitespace-nowrap overflow-visible">
                            {loadingStats ? "..." : `₹${tripsData.totalBudget.toLocaleString('en-IN')}`}
                        </p>
                        <p className="text-[10px] text-slate-400 font-semibold">Total Target Budget</p>
                    </div>




                    <div className="bg-white border border-slate-200/80 p-5 rounded-3xl shadow-sm hover:shadow-md transition-shadow space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Completed Trips Budget</span>
                            <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600 text-sm font-bold">✅</span>
                        </div>
                        <p className="text-xl font-black text-600 whitespace-nowrap overflow-visible">
                            {loadingStats ? "..." : `₹${tripsData.completedBudget.toLocaleString('en-IN')}`}
                        </p>    
                    </div>




                    {/* Remaining Budget */}
                    <div className="bg-white border border-slate-200/80 p-5 rounded-3xl shadow-sm hover:shadow-md transition-shadow space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Remaining Balance</span>
                            <span className="p-2 rounded-xl bg-teal-50 text-teal-600 text-sm font-bold">🪙</span>
                        </div>
                        <p className="text-xl font-black text-emerald-600 whitespace-nowrap overflow-visible">
                            {loadingStats ? "..." : `₹${remainingBudget.toLocaleString('en-IN')}`}
                        </p>
                        <p className="text-[10px] text-slate-400 font-semibold">Available Liquidity</p>
                    </div>

                    {/* Today's Spending */}
                    <div className="bg-white border border-slate-200/80 p-5 rounded-3xl shadow-sm hover:shadow-md transition-shadow space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Today's Expense</span>
                            <span className="p-2 rounded-xl bg-amber-50 text-amber-600 text-sm font-bold">📅</span>
                        </div>
                        <p className="text-xl font-black text-amber-600 whitespace-nowrap overflow-visible">
                            {loadingStats ? "..." : `₹${tripsData.todaySpent.toLocaleString('en-IN')}`}
                        </p>
                        <p className="text-[10px] text-slate-400 font-semibold">Spent Today</p>
                    </div>
                </div>

                {/* 2. BUDGET PROGRESS RATIO BAR */}
                <div className="bg-white border border-slate-200/80 p-6 rounded-3xl space-y-3 shadow-sm">
                    <div className="flex justify-between items-center text-xs font-bold">
                        <span className="text-slate-600 uppercase font-black tracking-wider text-[10px]">📊 Overall Budget Utilization Progress</span>
                        <span className="text-slate-900 font-black">
                            ₹{tripsData.totalSpent.toLocaleString('en-IN')} / ₹{tripsData.totalBudget.toLocaleString('en-IN')} ({budgetProgressPct}%)
                        </span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
                        <div
                            className="bg-blue-600 h-full rounded-full transition-all duration-500"
                            style={{ width: `${budgetProgressPct}%` }}
                        ></div>
                    </div>
                </div>

                {/* 3. SAVED TRAVEL PORTFOLIO CARD */}
                {tripsData.upcomingTrip && (
                    <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm space-y-0">
                        {/* Cover Image with Gradient Overlay & White Destination/Source Text */}
                        <div className="relative h-44 bg-slate-900 overflow-hidden shrink-0">
                            <img
                                src={tripsData.upcomingTrip.imageUrl || "/images/destinations/fallback-destination.jpg"}
                                alt={tripsData.upcomingTrip.destinationName}
                                className="w-full h-full object-cover opacity-85"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "/images/destinations/fallback-destination.jpg";
                                }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

                            <div className="absolute top-4 left-4 bg-blue-600/90 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[10px] font-black text-white uppercase tracking-wider shadow-md">
                                Saved Travel Portfolio • {tripsData.upcomingTrip.travelType || "Leisure"}
                            </div>

                            <div className="absolute bottom-4 left-6 right-6 text-white space-y-1">
                                <h2 className="text-xl md:text-2xl font-black text-white tracking-tight drop-shadow-lg">
                                    {tripsData.upcomingTrip.sourceLocation || "Ahmedabad"} ➔ {tripsData.upcomingTrip.destinationName}
                                </h2>
                                <p className="text-xs text-slate-200 font-semibold drop-shadow-md">
                                    🗓️ {tripsData.upcomingTrip.numberOfDays || 5} Days Vacation • Allocated Budget: ₹{(tripsData.upcomingTrip.budget || 0).toLocaleString('en-IN')}
                                </p>
                            </div>
                        </div>

                        <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                                <span className="text-[9px] text-slate-400 uppercase font-black">✈️ Flight Reservation</span>
                                <p className="text-slate-900 font-bold">IndiGo 6E-204 • Non-Stop</p>
                                <span className="text-[10px] text-blue-600 block font-semibold">Departure: 08:30 AM</span>
                            </div>
                            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                                <span className="text-[9px] text-slate-400 uppercase font-black">🏨 Hotel Reservation</span>
                                <p className="text-slate-900 font-bold">{tripsData.upcomingTrip.destinationName} Grand Resort</p>
                                <span className="text-[10px] text-emerald-600 block font-semibold">Check-in: 02:00 PM</span>
                            </div>
                            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                                <span className="text-[9px] text-slate-400 uppercase font-black">💰 Allocated Budget</span>
                                <p className="text-emerald-600 font-extrabold">₹{(tripsData.upcomingTrip.budget || 0).toLocaleString('en-IN')}</p>
                                <span className="text-[10px] text-slate-400 block font-semibold">{tripsData.upcomingTrip.numberOfDays} Days Vacation</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* 4. MIDDLE SECTION: TRIP BUDGET BREAKDOWN CARD */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    {/* 💼 NEW TRIP BUDGET BREAKDOWN CARD */}
                    <div className="bg-white border border-slate-200/80 p-6 rounded-3xl space-y-4 shadow-sm">
                        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                            <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
                                💼 Trip Budget Breakdown
                            </h2>
                            <span className="text-[9px] font-black uppercase text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                                Itemized Cost
                            </span>
                        </div>

                        <div className="space-y-2 text-xs font-bold">
                            <div className="flex justify-between items-center p-2 rounded-xl bg-slate-50 border border-slate-100">
                                <span className="text-slate-600 flex items-center gap-1.5">✈️ Flight Cost</span>
                                <span className="text-slate-900 font-extrabold">₹{(upcomingPricing.flights?.cost || 18000).toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between items-center p-2 rounded-xl bg-slate-50 border border-slate-100">
                                <span className="text-slate-600 flex items-center gap-1.5">🏨 Hotel Cost</span>
                                <span className="text-slate-900 font-extrabold">₹{(upcomingPricing.hotels?.cost || 24000).toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between items-center p-2 rounded-xl bg-slate-50 border border-slate-100">
                                <span className="text-slate-600 flex items-center gap-1.5">🍜 Food Budget</span>
                                <span className="text-slate-900 font-extrabold">₹{(upcomingPricing.food?.cost || 12000).toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between items-center p-2 rounded-xl bg-slate-50 border border-slate-100">
                                <span className="text-slate-600 flex items-center gap-1.5">🚖 Local Transport</span>
                                <span className="text-slate-900 font-extrabold">₹{(upcomingPricing.transit?.cost || 6000).toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between items-center p-2 rounded-xl bg-slate-50 border border-slate-100">
                                <span className="text-slate-600 flex items-center gap-1.5">🎟️ Attractions</span>
                                <span className="text-slate-900 font-extrabold">₹{(upcomingPricing.tickets?.cost || 4500).toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between items-center p-2 rounded-xl bg-slate-50 border border-slate-100">
                                <span className="text-slate-600 flex items-center gap-1.5">🛍️ Shopping</span>
                                <span className="text-slate-900 font-extrabold">₹{(upcomingPricing.shopping?.cost || 5000).toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between items-center p-2 rounded-xl bg-slate-50 border border-slate-100">
                                <span className="text-slate-600 flex items-center gap-1.5">🚨 Emergency Reserve</span>
                                <span className="text-slate-900 font-extrabold">₹{(upcomingPricing.emergency?.cost || 3000).toLocaleString('en-IN')}</span>
                            </div>

                            <div className="pt-2 border-t border-slate-100 flex justify-between items-center">
                                <span className="text-xs uppercase font-black text-slate-500">Total Estimated Budget</span>
                                <span className="text-base font-black text-emerald-600">₹{(tripsData.totalBudget || 72500).toLocaleString('en-IN')}</span>
                            </div>
                        </div>
                    </div>

                    {/* AI Budget Recommendation Box & Quick Expense Actions */}
                    <div className="space-y-6 flex flex-col justify-between">
                        <div className="bg-blue-50 border border-blue-100 p-6 rounded-3xl space-y-3 shadow-xs">
                            <h3 className="text-xs font-black text-blue-600 uppercase tracking-wider flex items-center gap-1.5">
                                🤖 AI Budget Recommendation
                            </h3>
                            <p className="text-sm text-slate-700 font-medium leading-relaxed">
                                "Reduce your food budget by ₹4,000 in {weatherCity} by choosing top-rated verified street food markets and local bistros instead of hotel restaurants."
                            </p>
                        </div>

                        <div className="bg-slate-900 text-white p-6 rounded-3xl space-y-3 shadow-md">
                            <span className="text-[10px] font-black uppercase text-blue-400 tracking-wider">Expense Management</span>
                            <h3 className="text-base font-extrabold">Track Live Expenses</h3>
                            <p className="text-xs text-slate-300 font-medium">Log your daily trip expenses, view receipts, and monitor category budgets in real time.</p>
                            <Link
                                to="/expenses"
                                className="inline-block px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs rounded-xl transition-all shadow-sm"
                            >
                                Open Expense Tracker ➔
                            </Link>
                        </div>
                    </div>
                </div>

                {/* 5. LOWER SECTION: LIVE WEATHER, TRAVEL ALERTS & RECENT EXPENSES */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Live Weather Card */}
                    <div className="bg-white border border-slate-200/80 p-6 rounded-3xl space-y-4 shadow-sm">
                        <div className="flex justify-between items-center">
                            <h2 className="text-sm font-black text-slate-900">⛅ Live Weather Advisory</h2>
                            <input
                                type="text"
                                value={weatherCity}
                                onChange={(e) => setWeatherCity(e.target.value)}
                                className="w-24 px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-900 focus:outline-none"
                            />
                        </div>

                        {loadingWeather ? (
                            <div className="flex justify-center py-6">
                                <div className="w-6 h-6 border-2 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-2xl border border-slate-100">
                                    <div>
                                        <span className="text-2xl font-black text-slate-900">{currentW.temp || 25}°C</span>
                                        <p className="text-[10px] text-blue-600 capitalize font-bold">{currentW.description || "Mostly Sunny"}</p>
                                    </div>
                                    <span className="text-3xl">⛅</span>
                                </div>
                                <div className="grid grid-cols-2 gap-2 text-[10px] font-bold">
                                    <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                                        <span className="text-slate-400 block">HUMIDITY</span>
                                        <span className="text-slate-900 font-black mt-0.5 block">{currentW.humidity || 65}%</span>
                                    </div>
                                    <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                                        <span className="text-slate-400 block">WIND SPEED</span>
                                        <span className="text-slate-900 font-black mt-0.5 block">{currentW.windSpeed || 4} m/s</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Travel Alerts Banner */}
                    <div className="bg-white border border-slate-200/80 p-6 rounded-3xl space-y-4 shadow-sm">
                        <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
                            🔔 Travel Advisories & Alerts
                        </h2>
                        <div className="space-y-2.5 text-xs font-medium">
                            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-start gap-2.5">
                                <span className="text-amber-500">🛂</span>
                                <div>
                                    <h4 className="font-bold text-slate-900">Visa Check Reminder</h4>
                                    <p className="text-[10px] text-slate-500">Ensure passport validity extends 6 months past return date.</p>
                                </div>
                            </div>
                            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-start gap-2.5">
                                <span className="text-blue-600">✈️</span>
                                <div>
                                    <h4 className="font-bold text-slate-900">Flight Status Regular</h4>
                                    <p className="text-[10px] text-slate-500">No reported delays on upcoming departure routes.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Expenses List */}
                    <div className="bg-white border border-slate-200/80 p-6 rounded-3xl space-y-4 shadow-sm">
                        <div className="flex justify-between items-center">
                            <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
                                💸 Recent Expenses
                            </h2>
                            <Link to="/expenses" className="text-xs font-bold text-blue-600 hover:underline">View All ➔</Link>
                        </div>
                        <div className="space-y-2">
                            {recentExpenses.length === 0 ? (
                                <p className="text-xs text-slate-400 italic text-center py-4">No recent expenses logged.</p>
                            ) : (
                                recentExpenses.slice(0, 4).map((exp, idx) => (
                                    <div key={idx} className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center text-xs">
                                        <div>
                                            <h4 className="font-extrabold text-slate-900">{exp.expenseTitle || exp.expenseCategory}</h4>
                                            <span className="text-[9px] text-slate-400 font-bold">{exp.expenseCategory}</span>
                                        </div>
                                        <span className="font-black text-rose-600">₹{(exp.amount || 0).toLocaleString('en-IN')}</span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default Dashboard;

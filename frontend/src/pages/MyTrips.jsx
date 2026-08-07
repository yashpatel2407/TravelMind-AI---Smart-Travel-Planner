import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosConfig";
import { exportToIcsCalendar, printItineraryPdf } from "../utils/exporter";

const MyTrips = () => {
    const navigate = useNavigate();
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedTrip, setSelectedTrip] = useState(null);

    const fetchMyTrips = async () => {
        setLoading(true);
        try {
            const response = await axiosInstance.get("/trips?limit=50");
            if (response.data.success) {
                setTrips(response.data.data.trips);
            }
        } catch (error) {
            console.error("Failed to fetch user trips:", error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMyTrips();
    }, []);



    const handleCompleteTrip = async (id) => {
        if (!window.confirm("Are you sure you want to mark this trip as completed?")) return;
        try {
            const res = await axiosInstance.put(`/trips/${id}`, { status: "Completed" });
            if (res.data.success) {
                setTrips(trips.map(t => t._id === id ? { ...t, status: "Completed" } : t));
                if (selectedTrip && selectedTrip._id === id) {
                    setSelectedTrip(prev => prev ? { ...prev, status: "Completed" } : null);
                }
            }
        } catch (error) {
            console.error("Complete trip failed:", error.message);
        }
    };



    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this trip itinerary?")) return;
        try {
            const res = await axiosInstance.delete(`/trips/${id}`);
            if (res.data.success) {
                setTrips(trips.filter(t => t._id !== id));
                if (selectedTrip && selectedTrip._id === id) {
                    setSelectedTrip(null);
                }
            }
        } catch (error) {
            console.error("Delete failed:", error.message);
        }
    };

    const handleDuplicate = async (trip) => {
        try {
            const payload = {
                destinationName: trip.destinationName,
                sourceLocation: trip.sourceLocation || "Ahmedabad",
                startDate: new Date().toISOString().split("T")[0],
                endDate: new Date(Date.now() + (trip.numberOfDays || 3) * 86400000).toISOString().split("T")[0],
                numberOfDays: trip.numberOfDays || 3,
                budget: trip.budget || 15000,
                travelType: trip.travelType || "Leisure",
                notes: `Duplicated from ${trip.destinationName} trip`,
                itineraryDetails: trip.itineraryDetails || {},
                imageUrl: trip.imageUrl
            };

            const res = await axiosInstance.post("/trips", payload);
            if (res.data.success) {
                fetchMyTrips();
            }
        } catch (error) {
            console.error("Duplicate failed:", error.message);
        }
    };

    const formatDate = (d) => {
        if (!d) return "N/A";
        return new Date(d).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" });
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 pb-12">
            <main className="app-container py-8 space-y-6">
                
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                            My Saved Travel Portfolio
                        </h1>
                        <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">
                            Review your saved itinerary plans, day breakdowns, hotel stays, transit options, and expense details
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/planner")}
                        className="btn-primary !py-2.5 text-xs self-start sm:self-auto shrink-0 shadow-sm"
                    >
                        + Create New Trip Plan
                    </button>
                </div>

                {/* Content Grid */}
                {loading ? (
                    <div className="flex justify-center items-center py-24">
                        <div className="w-8 h-8 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
                    </div>
                ) : trips.length === 0 ? (
                    <div className="app-card p-12 text-center space-y-4 max-w-md mx-auto my-12">
                        <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-2xl mx-auto font-black">
                            🗺️
                        </div>
                        <h3 className="text-lg font-black text-slate-900">No Saved Trips Yet</h3>
                        <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                            You haven't saved any trip plans to your portfolio. Use the AI Planner to generate custom itineraries and save them here!
                        </p>
                        <button
                            onClick={() => navigate("/planner")}
                            className="btn-primary !py-2.5 text-xs inline-block"
                        >
                            Generate First Itinerary →
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {trips.map((trip) => {
                            const destName = trip.destinationName || trip.destinationId?.destinationName || "Custom Destination";
                            const imgPath = trip.imageUrl || trip.destinationId?.image || `/images/destinations/${destName.toLowerCase().replace(/\s+/g, '-')}.jpg`;

                            return (
                                <div key={trip._id} className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
                                    {/* Cover Image */}
                                    <div className="relative h-44 bg-slate-100 overflow-hidden shrink-0">
                                        <img
                                            src={imgPath}
                                            alt={destName}
                                            loading="lazy"
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.src = "/images/destinations/fallback-destination.jpg";
                                            }}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>

                                        <div className="absolute top-3 left-3 bg-blue-600/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-white uppercase tracking-wider shadow-md">
                                            {trip.travelType || "Leisure"}
                                        </div>

                                        <div className="absolute bottom-3 left-4 right-4 text-white">
                                            <h3 className="text-lg font-black text-white tracking-tight leading-snug drop-shadow-lg">
                                                {trip.sourceLocation || "Ahmedabad"} ➔ {destName}
                                            </h3>
                                        </div>
                                    </div>

                                    {/* Content Info */}
                                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                                        <div className="space-y-3">
                                            <div className="flex justify-between items-center text-xs font-bold text-slate-500">
                                                <span>🗓️ {formatDate(trip.startDate)} - {formatDate(trip.endDate)} ({trip.numberOfDays || 5}D)</span>
                                                <span className="text-emerald-600 font-extrabold">₹{(trip.budget || 0).toLocaleString('en-IN')}</span>
                                            </div>

                                            {/* Budget vs Expenses Progress Bar */}
                                            <div className="space-y-1">
                                                <div className="flex justify-between text-[10px] font-extrabold text-slate-500">
                                                    <span>Spent: ₹{(trip.spent || 0).toLocaleString('en-IN')}</span>
                                                    <span>Remaining: ₹{Math.max(0, (trip.budget || 0) - (trip.spent || 0)).toLocaleString('en-IN')}</span>
                                                </div>
                                                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                                                    <div
                                                        className="bg-blue-600 h-full rounded-full transition-all"
                                                        style={{ width: `${Math.min(100, ((trip.spent || 0) / (trip.budget || 1)) * 100)}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </div>


                                      
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-3 border-t border-slate-100 text-xs font-extrabold">
                                            {trip.status === "Completed" ? (
                                                <button
                                                    disabled
                                                    className="py-2.5 bg-emerald-100 text-emerald-800 rounded-xl cursor-not-allowed text-center font-extrabold flex items-center justify-center gap-1"
                                                >
                                                    Completed
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => {
                                                        localStorage.removeItem("plannerSession");
                                                        navigate("/planner", {
                                                            state: {
                                                                autoSubmit: true,
                                                                destination: destName,
                                                                sourceLocation: trip.sourceLocation || "Ahmedabad",
                                                                days: trip.numberOfDays || 5,
                                                                timestamp: Date.now()
                                                            }
                                                        });
                                                    }}
                                                    className="py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-xs transition-all text-center"
                                                >
                                                    Continue Trip ➔
                                                </button>
                                            )}
                                            <button
                                                onClick={() => navigate("/expenses", { state: { tripId: trip._id } })}
                                                className="py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-xl transition-colors text-center"
                                            >
                                                Expense Tracker
                                            </button>
                                            {trip.status === "Completed" ? (
                                                <button
                                                    disabled
                                                    className="py-2.5 bg-emerald-100 text-emerald-800 rounded-xl cursor-not-allowed text-center flex items-center justify-center gap-1 opacity-70"
                                                >
                                                     Complete Trip
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => handleCompleteTrip(trip._id)}
                                                    className="py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition-colors text-center shadow-xs flex items-center justify-center gap-1"
                                                >
                                                     Complete Trip
                                                </button>
                                            )}
                                            <button
                                                onClick={() => printItineraryPdf(trip.itineraryDetails || trip, trip.sourceLocation, trip.startDate, trip.endDate)}
                                                className="py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors text-center"
                                            >
                                                Export PDF 📄
                                            </button>
                                            <button
                                                onClick={() => handleDelete(trip._id)}
                                                className="py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl transition-colors text-center"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Inspection Full Details Modal */}
                {selectedTrip && (() => {
                    const details = selectedTrip.itineraryDetails || {};
                    const destName = selectedTrip.destinationName || details.destination || "Destination";
                    const srcName = selectedTrip.sourceLocation || details.sourceLocation || "Ahmedabad";
                    const dailyTimeline = details.dailyPlan || selectedTrip.itinerary || [];
                    const imgPath = selectedTrip.imageUrl || details.imageUrl || `/images/destinations/${destName.toLowerCase().replace(/\s+/g, '-')}.jpg`;
                    const hotelsList = details.hotels || [];
                    const restaurantsList = details.restaurants || [];
                    const placesList = details.places || [];
                    const packingList = details.packingList || ["Weather-appropriate clothing", "Comfortable footwear", "Sunscreen & Sunglasses", "Camera", "Documents"];
                    const tips = details.tips || {};

                    return (
                        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
                            <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 space-y-6 border border-slate-200 shadow-2xl relative animate-fade-in">
                                
                                <button
                                    onClick={() => setSelectedTrip(null)}
                                    className="absolute right-5 top-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-sm font-black transition-colors z-20"
                                >
                                    ✕
                                </button>

                                {/* Cover Banner Header */}
                                <div className="relative h-48 rounded-2xl overflow-hidden bg-slate-900 shrink-0">
                                    <img
                                        src={imgPath}
                                        alt={destName}
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = "/images/destinations/fallback-destination.jpg";
                                        }}
                                        className="w-full h-full object-cover opacity-80"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                                    <div className="absolute bottom-4 left-6 right-6 text-white space-y-1">
                                        <span className="px-3 py-1 bg-blue-600 rounded-full text-[10px] font-black uppercase tracking-wider">
                                            {selectedTrip.travelType || "Leisure"} Itinerary
                                        </span>
                                        <h2 className="text-2xl md:text-3xl font-black">
                                            {srcName} ➔ {destName}
                                        </h2>
                                        <p className="text-xs text-slate-300 font-semibold">
                                            🗓️ {formatDate(selectedTrip.startDate)} – {formatDate(selectedTrip.endDate)} ({selectedTrip.numberOfDays} Days) • Total Budget: ₹{(selectedTrip.budget || 15000).toLocaleString()}
                                        </p>
                                    </div>
                                </div>

                                {/* Detailed Itinerary Day-by-Day Breakdown */}
                                <div className="space-y-4 pt-2">
                                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                                        🗓️ All Day Plans ({dailyTimeline.length} Days)
                                    </h3>

                                    <div className="space-y-4">
                                        {dailyTimeline.map((day, idx) => {
                                            const dayStr = String(day.day || idx + 1);
                                            const dayTitle = dayStr.startsWith("Day") ? dayStr : `Day ${dayStr}`;
                                            return (
                                                <div key={idx} className="p-5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-3">
                                                    <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                                                        <div className="flex items-center gap-2">
                                                            <span className="px-2.5 py-0.5 bg-blue-600 text-white text-[10px] font-black rounded-lg">
                                                                {dayTitle}
                                                            </span>
                                                            <h4 className="text-xs font-black text-slate-900">{day.theme || "Sightseeing"}</h4>
                                                        </div>
                                                        {day.estimatedDailyCost && (
                                                            <span className="text-xs font-black text-emerald-600">
                                                                Est. Daily Cost: ₹{day.estimatedDailyCost}
                                                            </span>
                                                        )}
                                                    </div>

                                                    {/* Timeline Slots */}
                                                    {day.timeline && day.timeline.length > 0 ? (
                                                        <div className="space-y-2 pl-2 border-l-2 border-slate-300 ml-1">
                                                            {day.timeline.map((slot, si) => (
                                                                <div key={si} className="relative pl-4 text-xs space-y-0.5">
                                                                    <div className="absolute -left-[9px] top-1.5 w-3 h-3 rounded-full bg-blue-500 border-2 border-white"></div>
                                                                    <div className="flex justify-between items-baseline text-[10px] font-black text-blue-600">
                                                                        <span>{slot.time}</span>
                                                                        {slot.entryFee && <span className="text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">{slot.entryFee}</span>}
                                                                    </div>
                                                                    <p className="text-slate-800 font-extrabold text-[11px]">{slot.title || slot.description?.slice(0, 40)}</p>
                                                                    <p className="text-slate-500 text-[11px] font-medium leading-relaxed">{slot.description}</p>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    ) : (
                                                        <p className="text-xs text-slate-600 font-medium leading-relaxed">
                                                            {day.description || day.summary || `Explore top attractions and local sights in ${destName}.`}
                                                        </p>
                                                    )}

                                                    {/* Day Attractions */}
                                                    {day.attractions && day.attractions.length > 0 && (
                                                        <div className="pt-2 border-t border-slate-200/60 text-xs font-bold text-slate-600 space-y-1">
                                                            <span className="text-[9px] uppercase tracking-wider font-black text-slate-400">Tourist Places:</span>
                                                            <div className="flex gap-2 flex-wrap text-[10px]">
                                                                {day.attractions.map((a, ai) => (
                                                                    <span key={ai} className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-slate-800 font-bold">
                                                                        📍 {a.name} ({a.entryFee || "Free"})
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Tourist Places, Hotels & Restaurants Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-bold pt-2">
                                    {placesList.length > 0 && (
                                        <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-2">
                                            <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">📍 Tourist Places</h4>
                                            {placesList.slice(0, 4).map((p, pi) => (
                                                <div key={pi} className="flex justify-between text-[11px] border-b border-slate-100 last:border-0 pb-1">
                                                    <span className="text-slate-800 font-extrabold">{p.name}</span>
                                                    <span className="text-slate-500">{p.entryFee || "Free"}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {hotelsList.length > 0 && (
                                        <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-2">
                                            <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">🏨 Hotels</h4>
                                            {hotelsList.slice(0, 3).map((h, hi) => (
                                                <div key={hi} className="flex justify-between text-[11px] border-b border-slate-100 last:border-0 pb-1">
                                                    <span className="text-slate-800 font-extrabold">{h.name}</span>
                                                    <span className="text-blue-600">{h.price}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {restaurantsList.length > 0 && (
                                        <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-2">
                                            <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">🍽️ Restaurants & Food</h4>
                                            {restaurantsList.slice(0, 3).map((r, ri) => (
                                                <div key={ri} className="flex justify-between text-[11px] border-b border-slate-100 last:border-0 pb-1">
                                                    <span className="text-slate-800 font-extrabold">{r.name}</span>
                                                    <span className="text-emerald-600">{r.price}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Transport & Packing List */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold pt-2">
                                    <div className="p-4 bg-blue-50/60 border border-blue-100 rounded-2xl space-y-2">
                                        <h4 className="text-xs font-black text-blue-900 uppercase tracking-wider">🚌 Transport Options</h4>
                                        <p className="text-slate-700 font-medium leading-relaxed">
                                            {tips.localTransport || "Local taxis, auto-rickshaws, rental bikes, and intercity buses."}
                                        </p>
                                        <p className="text-[10px] text-blue-700 font-bold">
                                            Emergency Contact: {tips.emergencyNumbers || "Police: 100, Ambulance: 108"}
                                        </p>
                                    </div>

                                    <div className="p-4 bg-amber-50/60 border border-amber-100 rounded-2xl space-y-2">
                                        <h4 className="text-xs font-black text-amber-900 uppercase tracking-wider">🎒 Packing List</h4>
                                        <div className="flex flex-wrap gap-1.5">
                                            {packingList.map((item, pki) => (
                                                <span key={pki} className="px-2 py-1 bg-white border border-amber-200 text-amber-900 text-[10px] font-bold rounded-lg">
                                                    ✓ {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-slate-200 flex flex-wrap justify-between items-center gap-3">
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => printItineraryPdf(details, srcName, selectedTrip.startDate, selectedTrip.endDate)}
                                            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-xs rounded-xl border border-slate-200 transition-colors flex items-center gap-1.5"
                                        >
                                            📄 Export PDF
                                        </button>
                                        <button
                                            onClick={() => exportToIcsCalendar(details, selectedTrip.startDate)}
                                            className="px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 font-extrabold text-xs rounded-xl border border-blue-200 transition-colors flex items-center gap-1.5"
                                        >
                                            📅 Export Calendar (.ics)
                                        </button>
                                    </div>
                                    <button
                                        onClick={() => setSelectedTrip(null)}
                                        className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs rounded-xl shadow-md transition-colors"
                                    >
                                        Close Inspection
                                    </button>
                                </div>

                            </div>
                        </div>
                    );
                })()}

            </main>
        </div>
    );
};

export default MyTrips;

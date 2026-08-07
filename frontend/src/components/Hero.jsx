import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import LocationSelect from "./LocationSelect";

const Hero = () => {
    const navigate = useNavigate();
    const todayStr = new Date().toISOString().split("T")[0];
    const defaultReturnStr = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];

    const [searchData, setSearchData] = useState({
        currentLocation: "Ahmedabad",
        destination: "",
        departureDate: todayStr,
        returnDate: defaultReturnStr,
        budget: "medium",
        type: "adventure"
    });

    const handleChange = (e) => {
        setSearchData({
            ...searchData,
            [e.target.name]: e.target.value
        });
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (!searchData.destination) return;

        let days = 5;
        if (searchData.departureDate && searchData.returnDate) {
            const start = new Date(searchData.departureDate);
            const end = new Date(searchData.returnDate);
            const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
            days = diff >= 1 ? diff : 1;
        }

        const budgetMap = {
            economy: "Low",
            medium: "Medium",
            luxury: "Luxury"
        };

        const tripStatePayload = {
            autoSubmit: true,
            destination: searchData.destination,
            sourceLocation: searchData.currentLocation || "Ahmedabad",
            days: days,
            budget: budgetMap[searchData.budget] || "Medium",
            travelers: "2 Adults",
            category: searchData.type || "sightseeing",
            departureDate: searchData.departureDate,
            returnDate: searchData.returnDate,
            timestamp: Date.now()
        };

        // Invalidate old session cache & store pending state for seamless login redirect
        localStorage.removeItem("plannerSession");
        localStorage.setItem("pendingTripState", JSON.stringify(tripStatePayload));

        // Redirect to AI Planner page with fresh state payload
        navigate("/planner", { state: tripStatePayload });
    };

    return (
        <section className="relative min-h-[85vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-tr from-blue-50 via-sky-50 to-teal-50 animate-hero-bg overflow-hidden border-b border-slate-200/50">
            {/* Visual background shapes */}
            <div className="absolute top-1/4 left-1/12 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/12 w-80 h-80 bg-teal-400/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                
                {/* Visual Title Left Side */}
                <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/15 text-blue-650 font-black text-[10px] uppercase tracking-wider">
                        ✨ Next-Gen AI Travel platform
                    </div>
                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-tight">
                        Plan Your Next <br />
                        Vacation with <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">TravelMind AI</span>
                    </h1>
                    <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto lg:mx-0 font-semibold leading-relaxed">
                        Input your travel specifications below and let our custom ML and ChatGPT/Gemini API engines organize dates, transit, lodging rates, and sightseeing options instantly.
                    </p>

                    {/* Feature badges row */}
                    <div className="hidden sm:flex flex-wrap gap-4 pt-4 justify-center lg:justify-start">
                        <div className="bg-white/80 backdrop-blur-md px-4 py-3 rounded-2xl border border-slate-100 flex items-center gap-2.5 shadow-sm">
                            <span className="text-base">🤖</span>
                            <div className="text-left text-xs font-bold">
                                <p className="text-slate-400">ML Predictions</p>
                                <p className="text-slate-800 font-extrabold">Linear & RF Models</p>
                            </div>
                        </div>
                        <div className="bg-white/80 backdrop-blur-md px-4 py-3 rounded-2xl border border-slate-100 flex items-center gap-2.5 shadow-sm">
                            <span className="text-base">💸</span>
                            <div className="text-left text-xs font-bold">
                                <p className="text-slate-400">Expense Caps</p>
                                <p className="text-slate-800 font-extrabold">Real-time ledgers</p>
                            </div>
                        </div>
                        <div className="bg-white/80 backdrop-blur-md px-4 py-3 rounded-2xl border border-slate-100 flex items-center gap-2.5 shadow-sm">
                            <span className="text-base">🗺️</span>
                            <div className="text-left text-xs font-bold">
                                <p className="text-slate-400">Live Routes</p>
                                <p className="text-slate-800 font-extrabold">Transit maps active</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Search Form Block Right Side */}
                <div className="lg:col-span-5 w-full animate-fade-in">
                    <div className="bg-white border border-slate-200/60 rounded-3xl p-6 sm:p-7 shadow-xl shadow-slate-200/50 backdrop-blur-md">
                        <h3 className="text-xl font-black text-slate-900 mb-5">
                            Search Travel Packages
                        </h3>
                        <form onSubmit={handleSearchSubmit} className="space-y-4">
                            
                            {/* Locations grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {/* Origin Location */}
                                <div>
                                    <LocationSelect
                                        label="Current Location"
                                        value={searchData.currentLocation}
                                        onChange={(val) => setSearchData((prev) => ({ ...prev, currentLocation: val }))}
                                        placeholder="Starting city in India..."
                                        icon="📍"
                                        isDark={false}
                                        allowCurrentLocation={true}
                                    />
                                </div>
                                {/* Destination Location */}
                                <div>
                                    <LocationSelect
                                        label="Where to?"
                                        value={searchData.destination}
                                        onChange={(val) => setSearchData((prev) => ({ ...prev, destination: val }))}
                                        placeholder="Destination in India..."
                                        icon="🏁"
                                        isDark={false}
                                    />
                                </div>
                            </div>

                            {/* Dates grid */}
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-[9px] font-black uppercase tracking-wider text-slate-450 mb-1.5">
                                        Departure Date
                                    </label>
                                    <input
                                        type="date"
                                        name="departureDate"
                                        min={todayStr}
                                        required
                                        value={searchData.departureDate}
                                        onChange={handleChange}
                                        className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none text-xs font-semibold"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[9px] font-black uppercase tracking-wider text-slate-450 mb-1.5">
                                        Return Date
                                    </label>
                                    <input
                                        type="date"
                                        name="returnDate"
                                        min={searchData.departureDate || todayStr}
                                        required
                                        value={searchData.returnDate}
                                        onChange={handleChange}
                                        className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none text-xs font-semibold"
                                    />
                                </div>
                            </div>

                            {/* Options grid */}
                            <div className="grid grid-cols-2 gap-3">
                                {/* Budget Choice */}
                                <div>
                                    <label className="block text-[9px] font-black uppercase tracking-wider text-slate-450 mb-1.5">
                                        Budget Tier
                                    </label>
                                    <select
                                        name="budget"
                                        value={searchData.budget}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none text-xs font-semibold cursor-pointer"
                                    >
                                        <option value="economy">Economy (₹)</option>
                                        <option value="medium">Standard (₹₹)</option>
                                        <option value="luxury">Luxury (₹₹₹)</option>
                                    </select>
                                </div>

                                {/* Travel type category */}
                                <div>
                                    <label className="block text-[9px] font-black uppercase tracking-wider text-slate-450 mb-1.5">
                                        Travel Type
                                    </label>
                                    <select
                                        name="type"
                                        value={searchData.type}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none text-xs font-semibold cursor-pointer"
                                    >
                                        <option value="adventure">🧗 Adventure</option>
                                        <option value="beach">🏖️ Beach</option>
                                        <option value="nature">🍃 Nature</option>
                                        <option value="historical">🏛️ Historical</option>
                                        <option value="luxury">💎 Luxury</option>
                                        <option value="family">👨‍👩‍👧‍👦 Family</option>
                                        <option value="couple">💖 Couple</option>
                                    </select>
                                </div>
                            </div>

                            {/* Submit planning button */}
                            <button
                                type="submit"
                                className="w-full min-h-[48px] py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                            >
                                🚀 Plan My Trip
                            </button>

                        </form>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;

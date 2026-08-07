import React, { useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../utils/axiosConfig";
import LocationSelect from "../components/LocationSelect";

const GlobalSearch = () => {
    const [query, setQuery] = useState("");
    const [originCity, setOriginCity] = useState("Ahmedabad");
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState("");

    const handleQueryChange = async (val) => {
        setQuery(val);
        if (!val || !val.trim()) {
            setResults(null);
            return;
        }

        try {
            const res = await axiosInstance.get(`/search/global?q=${val}`);
            if (res.data.success) {
                setResults(res.data.data);
            }
        } catch (error) {
            console.warn("Live search failed:", error.message);
        }
    };

    const handleSearch = async (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (!query.trim()) return;
        setLoading(true);
        setMsg("");
        setResults(null);

        try {
            const res = await axiosInstance.get(`/search/global?q=${query}`);
            if (res.data.success) {
                setResults(res.data.data);
            }
        } catch (error) {
            setMsg(error.response?.data?.message || "Search failed.");
        } finally {
            setLoading(false);
        }
    };

    const getAlternativeRoutes = () => {
        const destination = query.trim() || "Goa";
        const seed = destination.length + originCity.length;
        const flightPrice = 3800 + (seed * 120) % 2500;
        const trainPrice = 850 + (seed * 40) % 800;

        return {
            flight: {
                airline: "IndiGo / Air India Express",
                price: flightPrice,
                duration: "2h 20m",
                from: `${originCity} Airport (AMD)`,
                to: `${destination} Airport`
            },
            train: {
                trainName: "Express Superfast Special",
                price: trainPrice,
                duration: "13h 45m",
                from: `${originCity} Jn`,
                to: `${destination} Station`
            }
        };
    };

    const altRoutes = getAlternativeRoutes();

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 pb-12">
            <main className="app-container py-8 space-y-6">
                
                {/* Header */}
                <div>
                    <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Global Index Search</h1>
                    <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">
                        Instant lookups indexing destinations, landmarks, user trips, and review records worldwide
                    </p>
                </div>

                {/* Search Inputs Card */}
                <div className="app-card p-5">
                    <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                        <div className="md:col-span-7">
                            <LocationSelect
                                label="Search Keyword / Destination / Landmark"
                                value={query}
                                onChange={(val) => handleQueryChange(val)}
                                placeholder="Search worldwide city, landmark (e.g. Taj Mahal, Gir, Tokyo)..."
                                icon="🌍"
                                isDark={false}
                            />
                        </div>

                        <div className="md:col-span-3">
                            <LocationSelect
                                label="Origin Location"
                                value={originCity}
                                onChange={(val) => setOriginCity(val)}
                                placeholder="Starting origin city..."
                                icon="📍"
                                isDark={false}
                            />
                        </div>

                        <div className="md:col-span-2">
                            <button
                                type="submit"
                                className="btn-primary !py-3 w-full shrink-0 shadow-md flex items-center justify-center gap-1.5"
                            >
                                🔍 Search Index
                            </button>
                        </div>
                    </form>
                </div>

                {msg && <p className="text-xs font-bold text-rose-600">{msg}</p>}

                {loading ? (
                    <div className="flex justify-center items-center py-16">
                        <div className="w-8 h-8 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
                    </div>
                ) : (
                    results && (
                        <div className="space-y-6 animate-fade-in">
                            
                            {/* Matching Destinations */}
                            <div className="app-card p-6 space-y-4">
                                <h3 className="text-base font-black text-slate-900 border-b border-slate-100 pb-2.5 flex items-center gap-2">
                                    🌍 Matching Destinations ({results.destinations.length})
                                </h3>
                                {results.destinations.length === 0 ? (
                                    <p className="text-xs text-slate-400 font-semibold italic">No destinations matched this keyword.</p>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {results.destinations.map(d => (
                                            <div key={d._id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center text-xs font-semibold">
                                                <div>
                                                    <h4 className="font-black text-sm text-slate-900">{d.destinationName}</h4>
                                                    <span className="text-[10px] text-slate-400 mt-0.5 block">{d.state}, {d.country}</span>
                                                </div>
                                                <Link to={`/destination/${d._id}`} className="text-blue-600 font-bold hover:underline text-xs">Explore →</Link>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Matching Trips */}
                            <div className="app-card p-6 space-y-4">
                                <h3 className="text-base font-black text-slate-900 border-b border-slate-100 pb-2.5 flex items-center gap-2">
                                    ✈️ Matching Trips ({results.trips.length})
                                </h3>
                                {results.trips.length === 0 ? (
                                    <div className="space-y-4">
                                        <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl">
                                            <p className="text-xs text-rose-600 font-bold">
                                                ⚠️ No pre-planned trip itineraries matched your search parameters.
                                            </p>
                                        </div>

                                        {/* Alternative Transit Pricing */}
                                        <div className="space-y-3">
                                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                                                🌐 Alternative Transit Options from {originCity}
                                            </h4>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {/* Flight Option */}
                                                <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl space-y-2">
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <span className="px-2 py-0.5 bg-blue-600 text-white rounded text-[8px] font-black uppercase">Flight</span>
                                                            <h5 className="font-black text-xs text-slate-900 mt-1">{altRoutes.flight.airline}</h5>
                                                        </div>
                                                        <span className="text-sm font-black text-emerald-600">₹{altRoutes.flight.price.toLocaleString()}</span>
                                                    </div>
                                                    <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
                                                        Direct flight connection from <b>{altRoutes.flight.from}</b> to <b>{altRoutes.flight.to}</b>. Est. duration: {altRoutes.flight.duration}.
                                                    </p>
                                                </div>

                                                {/* Train Option */}
                                                <div className="p-4 bg-teal-50 border border-teal-100 rounded-xl space-y-2">
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <span className="px-2 py-0.5 bg-teal-600 text-white rounded text-[8px] font-black uppercase">Train</span>
                                                            <h5 className="font-black text-xs text-slate-900 mt-1">{altRoutes.train.trainName}</h5>
                                                        </div>
                                                        <span className="text-sm font-black text-emerald-600">₹{altRoutes.train.price.toLocaleString()}</span>
                                                    </div>
                                                    <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
                                                        Express rail service from <b>{altRoutes.train.from}</b> to <b>{altRoutes.train.to}</b>. Est. duration: {altRoutes.train.duration}.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {results.trips.map(t => (
                                            <div key={t._id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center text-xs font-semibold">
                                                <div>
                                                    <h4 className="font-black text-slate-900">{t.tripTitle}</h4>
                                                    <span className="text-[10px] text-slate-400 mt-0.5 block">Days: {t.numberOfDays} | Budget: ₹{t.budget.toLocaleString()}</span>
                                                </div>
                                                <Link to="/my-trips" className="text-blue-600 font-bold hover:underline">View Portfolio →</Link>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                        </div>
                    )
                )}

            </main>
        </div>
    );
};

export default GlobalSearch;

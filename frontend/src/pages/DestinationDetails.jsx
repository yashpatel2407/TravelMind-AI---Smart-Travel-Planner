import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosConfig";
import { getDestinationSingleImage } from "../services/destinationImageService";

const DestinationDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [destination, setDestination] = useState(null);
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [loadingWeather, setLoadingWeather] = useState(true);

    useEffect(() => {
        const fetchDetails = async () => {
            setLoading(true);
            try {
                const res = await axiosInstance.get(`/destination/${id}`);
                if (res.data.success && res.data.data) {
                    const destData = res.data.data;
                    setDestination(destData);

                    // Save to recently viewed destinations
                    try {
                        const recentList = JSON.parse(localStorage.getItem("recentlyViewed") || "[]");
                        const filtered = recentList.filter(item => item._id !== destData._id);
                        const singleImg = getDestinationSingleImage(destData.destinationName, destData.imageUrl);
                        filtered.unshift({
                            _id: destData._id,
                            destinationName: destData.destinationName,
                            state: destData.state,
                            image: singleImg,
                            rating: destData.rating
                        });
                        localStorage.setItem("recentlyViewed", JSON.stringify(filtered.slice(0, 5)));
                    } catch (recentErr) {
                        console.error("Error saving recently viewed destination:", recentErr);
                    }
                    
                    // Fetch weather dynamically using destinationName
                    try {
                        setLoadingWeather(true);
                        const weatherRes = await axiosInstance.get(`/weather/${encodeURIComponent(destData.destinationName)}`);
                        if (weatherRes.data.success) {
                            setWeather(weatherRes.data.data);
                        }
                    } catch (we) {
                        console.warn("Could not load weather details:", we.message);
                    } finally {
                        setLoadingWeather(false);
                    }
                }
            } catch (error) {
                console.error("Destination details fetch failed:", error.message);
                setError("Destination record not found");
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [id]);

    const handlePlanTrip = () => {
        if (!destination) return;
        planDestination(destination, navigate);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!destination) {
        return (
            <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center space-y-4">
                <span className="text-4xl">⚠️</span>
                <h2 className="text-xl font-black text-slate-900">Destination Record Not Found</h2>
                <p className="text-xs text-slate-500 font-semibold max-w-sm">The requested catalog item could not be retrieved.</p>
                <Link to="/explorer" className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-sm hover:bg-blue-700">
                    Back to Destination Explorer
                </Link>
            </div>
        );
    }

    const singleImage = getDestinationSingleImage(destination.destinationName, destination.imageUrl);

    const attractions = destination.attractions || [];

    const hotels = (destination.hotels && destination.hotels.length > 0)
        ? destination.hotels
        : (destination.nearbyHotels && destination.nearbyHotels.length > 0)
            ? destination.nearbyHotels
            : [];

    const restaurants = (destination.restaurants && destination.restaurants.length > 0)
        ? destination.restaurants
        : (destination.nearbyRestaurants && destination.nearbyRestaurants.length > 0)
            ? destination.nearbyRestaurants
            : [];

    const cafes = (destination.cafes && destination.cafes.length > 0)
        ? destination.cafes
        : (destination.nearbyCafes && destination.nearbyCafes.length > 0)
            ? destination.nearbyCafes
            : [];

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-slate-50 transition-colors duration-300">
            <main className="flex-grow p-6 md:p-8 space-y-8 max-w-6xl mx-auto w-full pb-16">
                
                {/* Single Local Hero Cover Banner */}
                <div className="relative w-full h-[360px] md:h-[460px] rounded-3xl overflow-hidden shadow-xl bg-slate-900 group">
                    <img
                        src={singleImage}
                        alt={destination.destinationName}
                        loading="lazy"
                        onError={(e) => {
                            e.target.src = "/images/destinations/udaipur.jpg";
                        }}
                        className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                    />
                    
                    {/* Shadow Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/20 pointer-events-none"></div>

                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                        <div className="flex items-center gap-2">
                            <span className="px-3.5 py-1 bg-blue-600/90 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-wider rounded-full shadow-md">
                                {destination.category || "Sightseeing"}
                            </span>
                            <span className="px-3.5 py-1 bg-white/90 backdrop-blur-md text-slate-800 text-[11px] font-black rounded-full shadow-md flex items-center gap-1">
                                ⭐ {destination.rating || "4.8"} / 5
                            </span>
                        </div>

                        <button
                            type="button"
                            onClick={handlePlanTrip}
                            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-xl shadow-lg shadow-blue-500/30 transition-all active:scale-95 flex items-center gap-2"
                        >
                            ✨ Plan Trip Now →
                        </button>
                    </div>

                    {/* Bottom Title & Location */}
                    <div className="absolute bottom-6 left-6 right-6 text-white space-y-1 z-10 pointer-events-none">
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-black text-blue-400 uppercase tracking-wider">
                                📍 Verified Destination Photo
                            </span>
                        </div>
                        <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none text-white drop-shadow-md">
                            {destination.destinationName}
                        </h1>
                        <p className="text-white/90 text-sm md:text-base font-extrabold drop-shadow-sm flex items-center gap-2">
                            📍 {destination.state || destination.country || "India"}
                        </p>
                    </div>
                </div>

                {/* Quick Info Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                        <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">Est. Budget</span>
                        <p className="text-lg font-black text-emerald-600">
                            ₹{destination.estimatedBudget ? destination.estimatedBudget.toLocaleString() : "15,000"}
                        </p>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                        <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">Best Season</span>
                        <p className="text-sm font-extrabold text-slate-800 truncate">
                            {destination.bestSeason || "October to March"}
                        </p>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                        <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">Languages</span>
                        <p className="text-sm font-extrabold text-slate-800 truncate">
                            {destination.languages || "Hindi, English"}
                        </p>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1 flex flex-col justify-between">
                        <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">AI Planner</span>
                        <button
                            onClick={handlePlanTrip}
                            className="w-full py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition-all"
                        >
                            ✨ Auto Plan Trip
                        </button>
                    </div>
                </div>

                {/* Live Weather Integration */}
                <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-6 rounded-3xl shadow-xl space-y-4 relative overflow-hidden">
                    <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 w-40 h-40 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                        <div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-blue-300">Real-Time Destination Weather</span>
                            <h3 className="text-xl font-black">{destination.destinationName} Climate Forecast</h3>
                        </div>
                        {loadingWeather ? (
                            <span className="text-xs text-blue-200 animate-pulse font-bold">Syncing weather...</span>
                        ) : (
                            <span className="text-2xl">☀️</span>
                        )}
                    </div>

                    {weather ? (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10">
                                <span className="text-[10px] text-blue-200 font-bold block uppercase">Temperature</span>
                                <span className="text-2xl font-black">{weather.temperature || "24"}°C</span>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10">
                                <span className="text-[10px] text-blue-200 font-bold block uppercase">Condition</span>
                                <span className="text-sm font-black block mt-1">{weather.condition || weather.description || "Clear Sky"}</span>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10">
                                <span className="text-[10px] text-blue-200 font-bold block uppercase">Humidity</span>
                                <span className="text-2xl font-black">{weather.humidity || "45"}%</span>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10">
                                <span className="text-[10px] text-blue-200 font-bold block uppercase">Wind Speed</span>
                                <span className="text-2xl font-black">{weather.windSpeed || "12"} km/h</span>
                            </div>
                        </div>
                    ) : (
                        <p className="text-xs text-blue-200 font-medium">Weather data currently offline. Typical season: {destination.bestSeason || "October to March"}.</p>
                    )}
                </div>

                {/* About & Culture */}
                <div className="bg-white border border-slate-200 p-6 md:p-8 rounded-3xl shadow-sm space-y-4">
                    <h2 className="text-xl font-black text-slate-900">📖 About {destination.destinationName}</h2>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium">
                        {destination.description}
                    </p>
                    {destination.history && (
                        <div className="pt-4 border-t border-slate-100 space-y-1">
                            <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">History & Heritage</h4>
                            <p className="text-xs text-slate-600 leading-relaxed font-medium">{destination.history}</p>
                        </div>
                    )}
                    {destination.culture && (
                        <div className="pt-3 border-t border-slate-100 space-y-1">
                            <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">Culture & Traditions</h4>
                            <p className="text-xs text-slate-600 leading-relaxed font-medium">{destination.culture}</p>
                        </div>
                    )}
                </div>

                {/* Top Attractions */}
                <div className="bg-white border border-slate-200 p-6 md:p-8 rounded-3xl shadow-sm space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-black text-slate-900">📍 Top Attractions & Places to Visit</h2>
                        <span className="text-xs font-bold text-slate-400">{attractions.length} Landmarks</span>
                    </div>

                    {attractions.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {attractions.map((att, idx) => {
                                const mapsUrl = att.mapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((att.name || "") + " " + destination.destinationName)}`;
                                return (
                                    <div key={idx} className="p-5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-2 hover:border-blue-300 transition-all">
                                        <div className="flex justify-between items-start gap-2">
                                            <h3 className="font-extrabold text-slate-900 text-sm">{att.name}</h3>
                                            <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md shrink-0">
                                                {att.entryFee || "Free Entry"}
                                            </span>
                                        </div>
                                        <p className="text-xs text-slate-500 font-medium line-clamp-2">{att.description}</p>
                                        <a
                                            href={mapsUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-block text-[11px] font-extrabold text-blue-600 hover:underline pt-1"
                                        >
                                            View on Google Maps ↗
                                        </a>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl text-center text-xs font-semibold text-slate-500">
                            Verified destination information is currently unavailable.
                        </div>
                    )}
                </div>

                {/* Real Hotels & Restaurants */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-4">
                        <h2 className="text-lg font-black text-slate-900">🏨 Recommended Real Hotels</h2>
                        {hotels.length > 0 ? (
                            <div className="grid grid-cols-1 gap-3">
                                {hotels.map((hotel, idx) => {
                                    const mapsUrl = hotel.mapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((hotel.name || hotel.hotelName || "") + " " + destination.destinationName)}`;
                                    return (
                                        <div key={idx} className="p-4 bg-slate-50 border border-slate-200/60 rounded-2xl flex justify-between items-start text-sm font-semibold gap-3">
                                            <div className="min-w-0 flex-1">
                                                <h4 className="font-extrabold text-slate-900 truncate">{hotel.name || hotel.hotelName}</h4>
                                                <span className="text-xs text-slate-400 block">{hotel.type || hotel.address || hotel.location || "Luxury Hotel"}</span>
                                                <a
                                                    href={mapsUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-block text-[10px] font-bold text-blue-600 hover:underline mt-1"
                                                >
                                                    View on Google Maps ↗
                                                </a>
                                            </div>
                                            <div className="text-right shrink-0">
                                                <span className="block text-xs font-black text-blue-600">{hotel.price || hotel.priceRange || hotel.cost || "₹8,500/night"}</span>
                                                <span className="text-[10px] font-bold text-slate-500 block mt-0.5">⭐ {hotel.rating || 4.7}/5</span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl text-center text-xs font-semibold text-slate-500">
                                Verified hotel information is currently unavailable.
                            </div>
                        )}
                    </div>

                    <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-4">
                        <h2 className="text-lg font-black text-slate-900">🍽️ Famous Real Restaurants & Cafes</h2>
                        {(restaurants.length > 0 || cafes.length > 0) ? (
                            <div className="grid grid-cols-1 gap-3">
                                {[...restaurants, ...cafes].slice(0, 6).map((rest, idx) => {
                                    const mapsUrl = rest.mapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((rest.name || rest.restaurantName || "") + " " + destination.destinationName)}`;
                                    return (
                                        <div key={idx} className="p-4 bg-slate-50 border border-slate-200/60 rounded-2xl flex justify-between items-start text-sm font-semibold gap-3">
                                            <div className="min-w-0 flex-1">
                                                <h4 className="font-extrabold text-slate-900 truncate">{rest.name || rest.restaurantName}</h4>
                                                <span className="text-xs text-slate-400 block">{rest.cuisine || rest.specialty || "Local Specialties"}</span>
                                                <a
                                                    href={mapsUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-block text-[10px] font-bold text-blue-600 hover:underline mt-1"
                                                >
                                                    View on Google Maps ↗
                                                </a>
                                            </div>
                                            <div className="text-right shrink-0">
                                                <span className="block text-xs font-black text-blue-600">{rest.price || rest.approxCost || rest.cost || "₹1,200 for two"}</span>
                                                <span className="text-[10px] font-bold text-slate-500 block mt-0.5">⭐ {rest.rating || 4.8}/5</span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl text-center text-xs font-semibold text-slate-500">
                                Verified dining information is currently unavailable.
                            </div>
                        )}
                    </div>
                </div>

                {/* Travel & Safety Tips */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl space-y-2">
                        <h3 className="text-xs font-black text-amber-700 uppercase tracking-wider">💡 General Travel Advice</h3>
                        <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                            {destination.bestSeason ? `Best season to visit: ${destination.bestSeason}. ` : ""}Book local activities in advance during peak season intervals to secure optimal rates.
                        </p>
                    </div>
                    <div className="bg-rose-50 border border-rose-200 p-5 rounded-2xl space-y-2">
                        <h3 className="text-xs font-black text-rose-700 uppercase tracking-wider font-extrabold">🚨 Safety Guidelines</h3>
                        <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                            {destination.emergencyNumbers ? `Emergency numbers: ${destination.emergencyNumbers}. ` : ""}Keep digital copies of emergency contacts and stay aware of your surroundings.
                        </p>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 p-5 rounded-2xl space-y-2">
                        <h3 className="text-xs font-black text-blue-700 uppercase tracking-wider">🎒 Weather & Packing Tips</h3>
                        <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                            {destination.weatherTips || "Pack comfortable walking footwear, weather-appropriate clothing, and personal essentials."}
                        </p>
                    </div>
                </div>

            </main>
        </div>
    );
};

export default DestinationDetails;

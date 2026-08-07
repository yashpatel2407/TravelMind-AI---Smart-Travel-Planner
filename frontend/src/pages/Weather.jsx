import React, { useState, useEffect } from "react";
import axiosInstance from "../utils/axiosConfig";

import LocationSelect from "../components/LocationSelect";

const Weather = () => {
    const [city, setCity] = useState("Goa");
    const [weather, setWeather] = useState(null);
    const [noticeMessage, setNoticeMessage] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [forecast, setForecast] = useState([]);
    const [loading, setLoading] = useState(true);
    const [validationError, setValidationError] = useState("");

    const fetchWeather = async (targetCity) => {
        setLoading(true);
        setValidationError("");
        setNoticeMessage("");
        setSuggestions([]);
        try {
            const res = await axiosInstance.get(`/weather/${encodeURIComponent(targetCity)}`);
            if (res.data.success && res.data.data) {
                const payload = res.data.data;
                setWeather(payload);
                setNoticeMessage(res.data.noticeMessage || payload.noticeMessage || "");
                setSuggestions(res.data.suggestions || payload.suggestions || []);
                setForecast(payload.forecast || []);
            }
        } catch (error) {
            console.error("Weather fetching error:", error.message);
            const msg = error.response?.data?.message || "Unable to fetch live weather.";
            const suggs = error.response?.data?.suggestions || [];
            setValidationError(msg);
            setSuggestions(suggs);
            setWeather(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWeather(city);
    }, []);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (city.trim()) {
            fetchWeather(city);
        }
    };

    const handleSuggestionClick = (sugg) => {
        const cleanName = sugg.split(",")[0].trim();
        setCity(cleanName);
        fetchWeather(cleanName);
    };

    return (
        <div className="min-h-screen bg-slate-50 pb-12 text-slate-800">
            <main className="p-6 md:p-8 space-y-6 max-w-6xl mx-auto w-full">
                
                {/* Title Section */}
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Real-Time OpenWeather Forecast</h1>
                    <p className="text-sm font-semibold text-slate-500 mt-1">
                        Search destinations to check live temperatures, humidity, wind speeds, UV index, and smart packing suggestions
                    </p>
                </div>

                {/* City Search Form */}
                <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm space-y-3">
                    <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3 items-end">
                        <div className="flex-1 w-full">
                            <LocationSelect
                                value={city}
                                onChange={(selectedName) => {
                                    setCity(selectedName);
                                    fetchWeather(selectedName);
                                }}
                                placeholder="Enter city name (e.g. Kathlal, Kathmandu, Tokyo, Paris)..."
                                icon="🌤️"
                                isDark={false}
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl shadow-sm text-xs transition-colors shrink-0"
                        >
                            Get Live Weather
                        </button>
                    </form>

                    {/* Fuzzy Search Notice Message Banner */}
                    {noticeMessage && (
                        <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2">
                            <span>💡</span> {noticeMessage}
                        </div>
                    )}
                </div>

                {/* Validation & Suggestions UI */}
                {validationError && (
                    <div className="bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-2xl text-xs font-bold space-y-2">
                        <div className="flex items-center gap-2">
                            <span>⚠️</span> <span>{validationError}</span>
                        </div>
                        {suggestions.length > 0 && (
                            <div className="flex items-center gap-2 pt-1">
                                <span className="text-[11px] font-black uppercase text-slate-500">Did you mean:</span>
                                <div className="flex flex-wrap gap-2">
                                    {suggestions.map((sugg, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => handleSuggestionClick(sugg)}
                                            className="px-3 py-1 bg-white border border-rose-300 hover:bg-rose-100 text-rose-800 rounded-lg text-xs font-black transition-colors"
                                        >
                                            {sugg}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="w-8 h-8 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
                    </div>
                ) : (
                    weather && (
                        <div className="space-y-8 animate-fade-in">
                            
                            {/* Card Row: Current main weather info & atmospheric metrics */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                
                                {/* Current main weather card */}
                                <div className="lg:col-span-1 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between space-y-6">
                                    <div className="space-y-1">
                                        <span className="px-2.5 py-0.5 bg-blue-500/10 text-blue-600 rounded-full text-[9px] font-black uppercase tracking-wider">
                                            Current Conditions
                                        </span>
                                        <h2 className="text-2xl font-black text-slate-900 capitalize mt-2">
                                            {weather.city}, {weather.state}
                                        </h2>
                                        <p className="text-[10px] text-slate-400 font-bold">
                                            📍 {weather.country} • Updated at {weather.lastUpdated}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-6">
                                        <span className="text-5xl font-black text-slate-900 tracking-tight">
                                            {weather.temp}°C
                                        </span>
                                        <div className="w-16 h-16 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center text-3xl shadow-inner">
                                            {weather.weatherIcon ? (
                                                <img src={weather.weatherIcon} alt={weather.description} className="w-12 h-12" />
                                            ) : (
                                                weather.emoji || "⛅"
                                            )}
                                        </div>
                                    </div>

                                    <div className="space-y-1.5 text-xs font-semibold">
                                        <p className="text-slate-900 font-extrabold capitalize">{weather.description}</p>
                                        <p className="text-slate-400 text-[10px]">
                                            Feels like: <span className="font-black text-slate-700">{weather.feelsLike}°C</span>
                                        </p>
                                        <p className="text-[10px] text-slate-400 font-bold">
                                            Coordinates: {weather.latitude?.toFixed(4)}, {weather.longitude?.toFixed(4)}
                                        </p>
                                    </div>
                                </div>

                                {/* Atmosphere & Sun Stats */}
                                <div className="lg:col-span-1 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm grid grid-cols-2 gap-4 text-xs font-semibold text-slate-400">
                                    <div>
                                        <span className="uppercase tracking-wider text-[9px]">Humidity</span>
                                        <span className="text-slate-900 text-sm font-black block mt-0.5">{weather.humidity}</span>
                                    </div>
                                    <div>
                                        <span className="uppercase tracking-wider text-[9px]">Wind Speed</span>
                                        <span className="text-slate-900 text-sm font-black block mt-0.5">{weather.windSpeed}</span>
                                    </div>
                                    <div>
                                        <span className="uppercase tracking-wider text-[9px]">Atmospheric Pressure</span>
                                        <span className="text-slate-900 text-sm font-black block mt-0.5">{weather.pressure}</span>
                                    </div>
                                    <div>
                                        <span className="uppercase tracking-wider text-[9px]">Visibility</span>
                                        <span className="text-slate-900 text-sm font-black block mt-0.5">{weather.visibility}</span>
                                    </div>
                                    <div>
                                        <span className="uppercase tracking-wider text-[9px]">Cloud Coverage</span>
                                        <span className="text-slate-900 text-sm font-black block mt-0.5">{weather.cloudPercentage}</span>
                                    </div>
                                    <div>
                                        <span className="uppercase tracking-wider text-[9px]">Sun cycles</span>
                                        <span className="text-slate-900 text-xs font-black block mt-0.5 truncate">🌅 {weather.sunrise} / 🌇 {weather.sunset}</span>
                                    </div>
                                </div>

                                {/* Auto Packing Suggestions */}
                                <div className="lg:col-span-1 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
                                    <div className="space-y-1">
                                        <span className="px-2.5 py-0.5 bg-emerald-500/10 text-emerald-600 rounded-full text-[9px] font-black uppercase tracking-wider">
                                            Smart Packing Suggestions
                                        </span>
                                        <h3 className="text-sm font-black text-slate-900 mt-2">What to pack:</h3>
                                        <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">
                                            Generated dynamically based on real OpenWeather temperature and sky conditions
                                        </p>
                                    </div>

                                    <div className="flex flex-col gap-2 pt-3">
                                        {(weather.packingSuggestions || []).map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-2 text-xs font-bold text-slate-700 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
                                                <span className="text-blue-600 font-bold">✓</span>
                                                <span>{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                            </div>

                            {/* 5-Day Forecast Grid */}
                            {forecast && forecast.length > 0 && (
                                <div className="space-y-4">
                                    <h3 className="text-base font-black text-slate-900">📅 5-Day OpenWeather Forecast</h3>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                                        {forecast.map((f, idx) => (
                                            <div key={idx} className="bg-white border border-slate-200/80 p-4.5 rounded-2xl text-center space-y-3 shadow-sm flex flex-col items-center hover:shadow-md transition-shadow">
                                                <span className="text-xs font-black text-slate-600 block">{f.day}</span>
                                                <div className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-xl shadow-inner">
                                                    {f.icon ? (
                                                        <img src={f.icon} alt={f.description} className="w-8 h-8" />
                                                    ) : (
                                                        "⛅"
                                                    )}
                                                </div>
                                                <div>
                                                    <span className="text-sm font-black text-slate-900 block">{f.temp}°C</span>
                                                    <span className="text-[10px] text-slate-400 font-bold block truncate capitalize max-w-full mt-0.5">{f.description}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                        </div>
                    )
                )}

            </main>
        </div>
    );
};

export default Weather;

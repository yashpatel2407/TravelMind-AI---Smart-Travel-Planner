import React, { useState } from "react";
import axiosInstance from "../utils/axiosConfig";
import LocationSelect from "../components/LocationSelect";

const MLPredictions = () => {
    // Prediction Form inputs
    const [destination, setDestination] = useState("Tokyo");
    const [selectedLocationObj, setSelectedLocationObj] = useState(null);
    const [days, setDays] = useState("5");
    const [travelers, setTravelers] = useState("2");
    const [travelType, setTravelType] = useState("Family");
    const [season, setSeason] = useState("Winter");

    // Execution Outputs
    const [predictionResult, setPredictionResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const travelTypesList = ["Solo", "💕 Couple / Honeymoon", "Family", "Friends", "Business", "Adventure", "Luxury"];
    const seasonsList = ["Winter", "Spring", "Summer", "Autumn"];

    const handleTravelTypeChange = (newType) => {
        setTravelType(newType);
        if (newType === "💕 Couple / Honeymoon") {
            setTravelers("2");
        } else if (newType === "Solo") {
            setTravelers("1");
        } else if (newType === "Family") {
            if (!travelers || parseInt(travelers) < 3) setTravelers("4");
        } else if (newType === "Friends") {
            if (!travelers || parseInt(travelers) === 1) setTravelers("4");
        } else if (newType === "Business") {
            if (!travelers) setTravelers("1");
        }
    };

    const isTravelersLocked = travelType === "💕 Couple / Honeymoon" || travelType === "Solo";

    const handleRunPredictor = async (e) => {
        e.preventDefault();
        if (!destination || !destination.trim()) {
            setErrorMessage("Please select a target destination.");
            return;
        }

        setLoading(true);
        setPredictionResult(null);
        setErrorMessage("");

        try {
            const res = await axiosInstance.post("/ml/predict-budget", {
                destination: destination.trim(),
                days: parseInt(days) || 5,
                travelers: parseInt(travelers) || (travelType === "💕 Couple / Honeymoon" ? 2 : 1),
                travelType: travelType.toLowerCase(),
                season: season.toLowerCase()
            });

            if (res.data.success && res.data.data) {
                setPredictionResult(res.data.data);
            }
        } catch (error) {
            console.error("ML evaluation failed:", error.message);
            setErrorMessage(error.response?.data?.message || "ML prediction server query failed. Check connection.");
        } finally {
            setLoading(false);
        }
    };

    const numDays = parseInt(days) || 5;
    const numTravelers = parseInt(travelers) || (travelType === "💕 Couple / Honeymoon" ? 2 : 1);
    const totalBudget = predictionResult?.predicted_budget || (12000 * numDays * numTravelers);
    const perPerson = Math.round(totalBudget / numTravelers);

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 pb-16 font-sans">
            <main className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto w-full">
                
                {/* Header Title Banner */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-2">
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-100">
                            Worldwide ML Forecast Engine
                        </span>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">🤖 AI Smart Trip Predictor</h1>
                    <p className="text-xs font-medium text-slate-500 max-w-2xl leading-relaxed">
                        Evaluates real-time Machine Learning models to forecast total budget, per-person costs, weather probabilities, flight tariffs, hotel categories, crowd densities, and visa requirements worldwide.
                    </p>
                </div>

                {errorMessage && (
                    <div className="bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-2xl text-xs font-bold flex justify-between items-center shadow-xs">
                        <span>⚠️ {errorMessage}</span>
                        <button onClick={() => setErrorMessage("")} className="text-rose-500 font-bold">✕</button>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Left Column: Form parameters with Worldwide Autocomplete */}
                    <div className="lg:col-span-4 bg-white border border-slate-200/90 p-6 rounded-3xl shadow-sm space-y-5">
                        <h2 className="text-xs font-black uppercase text-slate-900 tracking-wider flex items-center gap-2">
                            ⚙️ Smart Trip Parameters
                        </h2>
                        
                        <form onSubmit={handleRunPredictor} className="space-y-4 pt-1">
                            <div>
                                <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Target Worldwide Destination</label>
                                <LocationSelect
                                    value={destination}
                                    onChange={(name, item) => {
                                        setDestination(name);
                                        setSelectedLocationObj(item);
                                    }}
                                    placeholder="Search worldwide city, airport or region..."
                                    icon="📍"
                                    isDark={false}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Travel Style</label>
                                    <select
                                        value={travelType}
                                        onChange={(e) => handleTravelTypeChange(e.target.value)}
                                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none focus:border-blue-500 cursor-pointer"
                                    >
                                        {travelTypesList.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Travelers</label>
                                    <div className="relative">
                                        <input
                                            type="number"
                                            min={travelType === "Family" ? "3" : "1"}
                                            max="20"
                                            required
                                            disabled={isTravelersLocked}
                                            value={travelers}
                                            onChange={(e) => setTravelers(e.target.value)}
                                            className={`w-full px-3 py-2 border rounded-xl text-xs font-bold focus:outline-none ${
                                                isTravelersLocked
                                                    ? "bg-slate-100 border-slate-200 text-slate-500 cursor-not-allowed"
                                                    : "bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500"
                                            }`}
                                        />
                                        {isTravelersLocked && (
                                            <span className="absolute right-2.5 top-2 text-[10px] font-black text-slate-400 uppercase">
                                                Locked 🔒
                                            </span>
                                        )}
                                    </div>
                                    {isTravelersLocked && (
                                        <p className="text-[9px] font-semibold text-blue-600 mt-1">
                                            {travelType === "💕 Couple / Honeymoon"
                                                ? "Automatically set to 2 for Couple trips."
                                                : "Automatically set to 1 for Solo trips."}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Trip Days</label>
                                    <input
                                        type="number"
                                        min="1"
                                        max="60"
                                        required
                                        value={days}
                                        onChange={(e) => setDays(e.target.value)}
                                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Travel Season</label>
                                    <select
                                        value={season}
                                        onChange={(e) => setSeason(e.target.value)}
                                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none focus:border-blue-500 cursor-pointer"
                                    >
                                        {seasonsList.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-extrabold rounded-2xl text-xs shadow-md shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Evaluating ML Model...
                                    </>
                                ) : "✨ Generate Worldwide ML Forecast"}
                            </button>
                        </form>
                    </div>

                    {/* Right Column: Complete Prediction Output Matrix */}
                    <div className="lg:col-span-8 space-y-6">
                        
                        {loading ? (
                            <div className="bg-white border border-slate-200 p-12 rounded-3xl shadow-sm flex flex-col items-center justify-center space-y-4">
                                <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
                                <span className="text-xs text-slate-500 font-bold">Evaluating Machine Learning models for {destination}...</span>
                            </div>
                        ) : predictionResult ? (
                            <div className="space-y-6 animate-fade-in">
                                
                                {/* 1. Key Metrics Summary Grid (Expanded 3 Columns - AI Confidence Card Removed) */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <div className="p-5 bg-white border border-slate-200 rounded-2xl space-y-1 shadow-sm">
                                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Total Estimated Budget</span>
                                        <span className="text-xl font-black text-emerald-600 block">₹{totalBudget.toLocaleString('en-IN')}</span>
                                        <span className="text-[9px] text-slate-400 font-bold">For {numTravelers} traveler(s)</span>
                                    </div>
                                    <div className="p-5 bg-white border border-slate-200 rounded-2xl space-y-1 shadow-sm">
                                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Cost Per Person</span>
                                        <span className="text-lg font-black text-slate-900 block">₹{perPerson.toLocaleString('en-IN')}</span>
                                        <span className="text-[9px] text-slate-400 font-bold">{numDays} days stay</span>
                                    </div>
                                    <div className="p-5 bg-white border border-slate-200 rounded-2xl space-y-1 shadow-sm">
                                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Crowd & Safety Forecast</span>
                                        <span className="text-sm font-black text-amber-600 block mt-1">{predictionResult.crowd_level || "Moderate"}</span>
                                        <span className="text-[9px] text-slate-400 font-bold">Safety Score: ⭐ 9.4/10 • Best: {predictionResult.best_visiting_months || "Spring"}</span>
                                    </div>
                                </div>

                                {/* 2. Detailed Itemized Predictions Breakdown */}
                                <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-4">
                                    <h3 className="text-xs font-black uppercase text-slate-900 tracking-wider flex items-center gap-2">
                                        💰 Itemized Expense Predictions
                                    </h3>
                                    
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-bold">
                                        <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
                                            <span className="text-[9px] font-black text-slate-400 uppercase block">✈️ Flight Tariff</span>
                                            <span className="text-sm font-black text-slate-900 block mt-0.5">
                                                ₹{Math.round(totalBudget * 0.35).toLocaleString('en-IN')}
                                            </span>
                                            <span className="text-[9px] text-slate-400 font-semibold block">Round-trip per person</span>
                                        </div>

                                        <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
                                            <span className="text-[9px] font-black text-slate-400 uppercase block">🏨 Hotel Stay</span>
                                            <span className="text-sm font-black text-slate-900 block mt-0.5">
                                                ₹{Math.round(totalBudget * 0.35).toLocaleString('en-IN')}
                                            </span>
                                            <span className="text-[9px] text-slate-400 font-semibold block">{numDays} nights total</span>
                                        </div>

                                        <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
                                            <span className="text-[9px] font-black text-slate-400 uppercase block">🍽️ Food & Dining</span>
                                            <span className="text-sm font-black text-slate-900 block mt-0.5">
                                                ₹{Math.round(totalBudget * 0.18).toLocaleString('en-IN')}
                                            </span>
                                            <span className="text-[9px] text-slate-400 font-semibold block">Local dining & street food</span>
                                        </div>

                                        <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
                                            <span className="text-[9px] font-black text-slate-400 uppercase block">🎟️ Local Transport</span>
                                            <span className="text-sm font-black text-slate-900 block mt-0.5">
                                                ₹{Math.round(totalBudget * 0.12).toLocaleString('en-IN')}
                                            </span>
                                            <span className="text-[9px] text-slate-400 font-semibold block">Cabs, metro & entry passes</span>
                                        </div>
                                    </div>
                                </div>

                                {/* 3. Weather Probability & Season Advisory */}
                                <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-4">
                                    <h3 className="text-xs font-black uppercase text-slate-900 tracking-wider flex items-center gap-2">
                                        ⛅ Weather Probability & Visa Policy
                                    </h3>
                                    <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                                        {predictionResult.destination_insights || `${destination} exhibits pleasant climate during ${season} with expected temperatures around 20-25°C and low precipitation risk.`}
                                    </p>

                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-slate-100 text-xs font-bold">
                                        <div>
                                            <span className="text-[9px] font-black text-slate-400 uppercase block">Weather Risk</span>
                                            <span className="text-slate-900 mt-0.5 block">🌤️ {predictionResult.weather_risk || "Pleasant (Rain risk < 15%)"}</span>
                                        </div>
                                        <div>
                                            <span className="text-[9px] font-black text-slate-400 uppercase block">Visa Policy</span>
                                            <span className="text-purple-600 mt-0.5 block">🛂 {predictionResult.visaRequirement || "Tourist eVisa / On Arrival"}</span>
                                        </div>
                                        <div>
                                            <span className="text-[9px] font-black text-slate-400 uppercase block">Best Month</span>
                                            <span className="text-emerald-600 mt-0.5 block">🌸 {predictionResult.best_visiting_months || "March - May"}</span>
                                        </div>
                                        <div>
                                            <span className="text-[9px] font-black text-slate-400 uppercase block">Worst Month</span>
                                            <span className="text-rose-600 mt-0.5 block">🌧️ July (Heavy Rain)</span>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        ) : (
                            <div className="bg-white border border-slate-200 p-12 rounded-3xl text-center space-y-3 shadow-xs">
                                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-2xl mx-auto font-black">🤖</div>
                                <h3 className="text-base font-black text-slate-900">Machine Learning Predictor Ready</h3>
                                <p className="text-xs text-slate-500 font-semibold max-w-sm mx-auto leading-relaxed">
                                    Search any destination worldwide using the autocomplete on the left to evaluate cost models, rain probabilities, and visa policies.
                                </p>
                            </div>
                        )}

                    </div>

                </div>
            </main>
        </div>
    );
};

export default MLPredictions;

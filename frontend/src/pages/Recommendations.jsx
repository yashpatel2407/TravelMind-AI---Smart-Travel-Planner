import React, { useState, useEffect, useRef } from "react";
import axiosInstance from "../utils/axiosConfig";
import LocationSelect from "../components/LocationSelect";

const interestOptions = [
    "Nature", "Beaches", "Museums", "History", "Food", "Shopping", "Nightlife",
    "Hiking", "Wildlife", "Photography", "Festivals", "Architecture", "Anime", "Skiing", "Diving", "Local Culture"
];

const Recommendations = () => {
    // Smart Filter States
    const [destination, setDestination] = useState("Tokyo");
    const [budgetTier, setBudgetTier] = useState("Standard");
    const [travelType, setTravelType] = useState("Couple");
    const [ageGroup, setAgeGroup] = useState("26-35");
    const [selectedInterests, setSelectedInterests] = useState(["Nature", "Food", "Architecture"]);
    const [weather, setWeather] = useState("Moderate");
    const [season, setSeason] = useState("Spring");
    const [durationDays, setDurationDays] = useState(5);
    const [travelersCount, setTravelersCount] = useState(2);

    // Data States
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    // Comparison State (Up to 3 destinations)
    const [selectedForCompare, setSelectedForCompare] = useState([]);
    const [showCompareModal, setShowCompareModal] = useState(false);

    // Active Section Tab
    const [activeTab, setActiveTab] = useState("all");
    const [selectedDetailDrawerItem, setSelectedDetailDrawerItem] = useState(null);

    // Sync travelers count with travelType rules
    useEffect(() => {
        if (travelType === "Couple" || travelType === "Honeymoon") {
            setTravelersCount(2);
        } else if (travelType === "Solo") {
            setTravelersCount(1);
        } else if (travelType === "Family") {
            setTravelersCount(prev => Math.max(3, prev));
        } else if (travelType === "Friends") {
            setTravelersCount(prev => Math.max(2, prev));
        } else if (travelType === "Group") {
            setTravelersCount(prev => Math.max(4, prev));
        }
    }, [travelType]);

    // Leaflet Map Ref
    const mapRef = useRef(null);
    const mapInstanceRef = useRef(null);

    // Request tracking refs to prevent stale responses
    const currentRequestIdRef = useRef(0);
    const abortControllerRef = useRef(null);

    const toggleInterest = (tag) => {
        if (selectedInterests.includes(tag)) {
            setSelectedInterests(selectedInterests.filter(t => t !== tag));
        } else {
            setSelectedInterests([...selectedInterests, tag]);
        }
    };

    const generateRecommendations = async (targetDest = destination) => {
        const reqId = ++currentRequestIdRef.current;

        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
        abortControllerRef.current = new AbortController();

        setResults(null);
        setLoading(true);
        setErrorMessage("");

        try {
            const res = await axiosInstance.post("/planner/recommendations", {
                destination: targetDest,
                budgetTier,
                travelType,
                ageGroup,
                interests: selectedInterests,
                weather,
                season,
                durationDays,
                travelersCount
            }, {
                signal: abortControllerRef.current.signal
            });

            if (reqId === currentRequestIdRef.current && res.data.success && res.data.data) {
                setResults(res.data.data);
            }
        } catch (error) {
            if (error.name === "CanceledError" || error.name === "AbortError" || axiosInstance.isCancel?.(error)) {
                return;
            }
            if (reqId === currentRequestIdRef.current) {
                console.error("AI Recommendations failed:", error.message);
                setErrorMessage("Failed to calculate AI recommendations. Check server connection.");
            }
        } finally {
            if (reqId === currentRequestIdRef.current) {
                setLoading(false);
            }
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            generateRecommendations(destination);
        }, 300);
        return () => clearTimeout(timer);
    }, [destination, budgetTier, travelType, ageGroup, selectedInterests, weather, season, durationDays, travelersCount]);

    // Handle Leaflet Map Initialization
    useEffect(() => {
        if (!results || !mapRef.current) return;
        
        if (typeof window.L === "undefined") {
            const link = document.createElement("link");
            link.rel = "stylesheet";
            link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
            document.head.appendChild(link);

            const script = document.createElement("script");
            script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
            script.onload = () => initLeafletMap();
            document.body.appendChild(script);
        } else {
            initLeafletMap();
        }
    }, [results]);

    const initLeafletMap = () => {
        if (!window.L || !mapRef.current || !results) return;
        if (mapInstanceRef.current) {
            mapInstanceRef.current.remove();
        }

        const centerLat = results.lat || results.coords?.[0] || results.primaryRecommendation?.lat || 20.5937;
        const centerLng = results.lng || results.coords?.[1] || results.primaryRecommendation?.lng || 78.9629;

        const map = window.L.map(mapRef.current).setView([centerLat, centerLng], 13);
        window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);

        mapInstanceRef.current = map;

        const createMarkerPopup = (icon, name, category, dist, lat, lng) => {
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
            return `
                <div style="font-family: sans-serif; font-size: 11px; padding: 2px;">
                    <b style="font-size: 12px; color: #0f172a;">${icon} ${name}</b><br/>
                    <span style="color: #64748b; font-weight: 600;">${category}</span> • <span style="color: #059669; font-weight: 700;">${dist || "Nearby"}</span><br/>
                    <div style="margin-top: 6px; padding-top: 4px; border-top: 1px solid #e2e8f0;">
                        <a href="${mapsUrl}" target="_blank" rel="noreferrer" style="color: #2563eb; font-weight: 800; text-decoration: none;">
                            📍 Open in Google Maps ➔
                        </a>
                    </div>
                </div>
            `;
        };

        // Center Destination Marker
        window.L.marker([centerLat, centerLng])
            .addTo(map)
            .bindPopup(`<b>🚩 Destination: ${results.targetCity}</b><br/>Country: ${results.country}`)
            .openPopup();

        // 🎡 Attractions
        (results.attractions || []).forEach(a => {
            const aLat = a.lat || a.latitude || (centerLat + (Math.random() - 0.5) * 0.04);
            const aLng = a.lng || a.longitude || (centerLng + (Math.random() - 0.5) * 0.04);
            window.L.marker([aLat, aLng])
                .addTo(map)
                .bindPopup(createMarkerPopup("🎡", a.name, a.category || "Attraction", a.distance, aLat, aLng));
        });

        // 🏨 Hotels
        (results.hotels || []).forEach(h => {
            const hLat = h.lat || h.latitude || (centerLat + (Math.random() - 0.5) * 0.04);
            const hLng = h.lng || h.longitude || (centerLng + (Math.random() - 0.5) * 0.04);
            window.L.marker([hLat, hLng])
                .addTo(map)
                .bindPopup(createMarkerPopup("🏨", h.name, h.type || "Hotel", h.distance || h.price, hLat, hLng));
        });

        // 🍴 Restaurants
        (results.restaurants || []).forEach(r => {
            const rLat = r.lat || r.latitude || (centerLat + (Math.random() - 0.5) * 0.04);
            const rLng = r.lng || r.longitude || (centerLng + (Math.random() - 0.5) * 0.04);
            window.L.marker([rLat, rLng])
                .addTo(map)
                .bindPopup(createMarkerPopup("🍴", r.name, r.cuisine || "Restaurant", r.distance, rLat, rLng));
        });

        // 🚉 Railway Station
        if (results.nearestRailway && results.nearestRailway.coords) {
            const [rLat, rLng] = results.nearestRailway.coords;
            window.L.marker([rLat, rLng])
                .addTo(map)
                .bindPopup(createMarkerPopup("🚉", results.nearestRailway.name, "Railway Station", results.nearestRailway.distance, rLat, rLng));
        }

        // ✈️ Airport
        if (results.nearestAirport && results.nearestAirport.coords) {
            const [apLat, apLng] = results.nearestAirport.coords;
            window.L.marker([apLat, apLng])
                .addTo(map)
                .bindPopup(createMarkerPopup("✈️", results.nearestAirport.name, "Airport", results.nearestAirport.distance, apLat, apLng));
        }

        // 🚌 Bus Station
        if (results.nearestBus && results.nearestBus.coords) {
            const [bLat, bLng] = results.nearestBus.coords;
            window.L.marker([bLat, bLng])
                .addTo(map)
                .bindPopup(createMarkerPopup("🚌", results.nearestBus.name, "Bus Terminal", results.nearestBus.distance, bLat, bLng));
        }

        // 🏥 Hospitals
        (results.hospitals || []).forEach(hp => {
            if (hp.lat && hp.lng) {
                window.L.marker([hp.lat, hp.lng])
                    .addTo(map)
                    .bindPopup(createMarkerPopup("🏥", hp.name, "Hospital & Emergency Care", hp.distance, hp.lat, hp.lng));
            }
        });

        // 🅿️ Parking
        (results.parking || []).forEach(pk => {
            if (pk.lat && pk.lng) {
                window.L.marker([pk.lat, pk.lng])
                    .addTo(map)
                    .bindPopup(createMarkerPopup("🅿️", pk.name, "Parking Facility", pk.distance, pk.lat, pk.lng));
            }
        });

        // ⛽ Fuel
        (results.fuel || []).forEach(fl => {
            if (fl.lat && fl.lng) {
                window.L.marker([fl.lat, fl.lng])
                    .addTo(map)
                    .bindPopup(createMarkerPopup("⛽", fl.name, "Fuel Station", fl.distance, fl.lat, fl.lng));
            }
        });
    };

    const handleBookmark = async (itemType, itemData) => {
        try {
            const res = await axiosInstance.post("/planner/bookmark", {
                itemType,
                title: itemData.name || itemData.targetCity,
                destinationName: results?.targetCity || destination,
                metadata: itemData
            });

            if (res.data.success) {
                setSuccessMessage(`🔖 Saved '${itemData.name || itemData.targetCity}' to MongoDB Bookmarks!`);
                setTimeout(() => setSuccessMessage(""), 4000);
            }
        } catch (err) {
            console.error("Bookmark failed:", err.message);
            setErrorMessage("Failed to bookmark item. Make sure you are logged in.");
        }
    };

    const toggleCompareSelection = (destObj) => {
        const exists = selectedForCompare.some(d => d.name === destObj.name);
        if (exists) {
            setSelectedForCompare(selectedForCompare.filter(d => d.name !== destObj.name));
        } else {
            if (selectedForCompare.length >= 3) {
                alert("You can compare up to 3 destinations at a time.");
                return;
            }
            setSelectedForCompare([...selectedForCompare, destObj]);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 pb-16 font-sans">
            <main className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto w-full">
                
                {/* Header Banner */}
                <div className="bg-white border border-slate-200/80 rounded-3xl p-6 md:p-8 shadow-sm space-y-3">
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-100">
                            Worldwide AI Recommendation Engine
                        </span>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                        🧠 Smart AI Travel Advisor
                    </h1>
                    <p className="text-slate-500 font-medium text-xs leading-relaxed max-w-2xl">
                        Search naturally or customize smart filters. The AI engine dynamically calculates match scores, itemized stays, local dining, and safety metrics for any destination worldwide.
                    </p>
                </div>

                {/* Notifications */}
                {errorMessage && (
                    <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold px-6 py-3 rounded-2xl flex justify-between items-center shadow-xs">
                        <span>⚠️ {errorMessage}</span>
                        <button onClick={() => setErrorMessage("")} className="text-rose-500 font-bold">✕</button>
                    </div>
                )}
                {successMessage && (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold px-6 py-3 rounded-2xl flex justify-between items-center shadow-xs">
                        <span>{successMessage}</span>
                        <button onClick={() => setSuccessMessage("")} className="text-emerald-500 font-bold">✕</button>
                    </div>
                )}

                {/* DYNAMIC SMART FILTERS CONTROL PANEL */}

                {/* 2. SMART FILTERS CONTROL PANEL */}
                <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm space-y-6">
                    <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                        <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                            🎛️ Dynamic Smart Filters
                        </h3>
                        <span className="text-[10px] font-extrabold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                            Updates Results Instantly
                        </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 text-xs font-semibold text-slate-700">
                        {/* Destination */}
                        <div className="col-span-1 sm:col-span-2">
                            <LocationSelect
                                label="Target City / Country"
                                value={destination}
                                onChange={(val) => setDestination(val)}
                                placeholder="Tokyo, Paris, Manali..."
                                icon="📍"
                                isDark={false}
                            />
                        </div>

                        {/* Budget */}
                        <div>
                            <label className="block mb-1 text-[9px] uppercase text-slate-400 font-black">Budget Tier</label>
                            <select value={budgetTier} onChange={(e) => setBudgetTier(e.target.value)} className="w-full px-2.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none focus:border-blue-500">
                                <option value="Budget">💵 Budget</option>
                                <option value="Standard">💳 Standard</option>
                                <option value="Premium">💎 Premium</option>
                                <option value="Luxury">👑 Luxury</option>
                            </select>
                        </div>

                        {/* Travel Type */}
                        <div>
                            <label className="block mb-1 text-[9px] uppercase text-slate-400 font-black">Travel Style</label>
                            <select value={travelType} onChange={(e) => setTravelType(e.target.value)} className="w-full px-2.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none focus:border-blue-500">
                                <option value="Solo">🎒 Solo</option>
                                <option value="Couple / Honeymoon">💕 Couple / Honeymoon</option>
                                <option value="Family">👨‍👩‍👧 Family</option>
                                <option value="Friends">👯 Friends</option>
                                <option value="Adventure">🧗 Adventure</option>
                                <option value="Luxury">👑 Luxury</option>
                            </select>
                        </div>

                        {/* Age Group */}
                        <div>
                            <label className="block mb-1 text-[9px] uppercase text-slate-400 font-black">Age Group</label>
                            <select value={ageGroup} onChange={(e) => setAgeGroup(e.target.value)} className="w-full px-2.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none focus:border-blue-500">
                                <option value="Under 18">Under 18</option>
                                <option value="18-25">18-25</option>
                                <option value="26-35">26-35</option>
                                <option value="36-50">36-50</option>
                                <option value="50+">50+</option>
                            </select>
                        </div>

                        {/* Weather */}
                        <div>
                            <label className="block mb-1 text-[9px] uppercase text-slate-400 font-black">Weather</label>
                            <select value={weather} onChange={(e) => setWeather(e.target.value)} className="w-full px-2.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none focus:border-blue-500">
                                <option value="Sunny">☀️ Sunny</option>
                                <option value="Cold">❄️ Cold</option>
                                <option value="Rain">🌧️ Rain</option>
                                <option value="Snow">🏔️ Snow</option>
                                <option value="Moderate">🌤️ Moderate</option>
                            </select>
                        </div>

                        {/* Season */}
                        <div>
                            <label className="block mb-1 text-[9px] uppercase text-slate-400 font-black">Season</label>
                            <select value={season} onChange={(e) => setSeason(e.target.value)} className="w-full px-2.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none focus:border-blue-500">
                                <option value="Spring">🌸 Spring</option>
                                <option value="Summer">☀️ Summer</option>
                                <option value="Autumn">🍁 Autumn</option>
                                <option value="Winter">❄️ Winter</option>
                            </select>
                        </div>

                        {/* Duration Days */}
                        <div>
                            <label className="block mb-1 text-[9px] uppercase text-slate-400 font-black">Duration: {durationDays} Days</label>
                            <input
                                type="range"
                                min="1"
                                max="30"
                                value={durationDays}
                                onChange={(e) => setDurationDays(parseInt(e.target.value))}
                                className="w-full accent-blue-600 cursor-pointer py-2"
                            />
                        </div>

                        {/* Travelers */}
                        <div>
                            <label className="block mb-1 text-[9px] uppercase text-slate-400 font-black flex justify-between">
                                <span>Travelers: {travelersCount}</span>
                                {(travelType === "Couple" || travelType === "Honeymoon" || travelType === "Solo") && (
                                    <span className="text-[8px] text-blue-600 font-extrabold uppercase">Locked ({travelType})</span>
                                )}
                            </label>
                            <input
                                type="range"
                                min="1"
                                max="20"
                                value={travelersCount}
                                disabled={travelType === "Couple" || travelType === "Honeymoon" || travelType === "Solo"}
                                onChange={(e) => setTravelersCount(parseInt(e.target.value))}
                                className="w-full accent-blue-600 cursor-pointer py-2 disabled:opacity-50"
                            />
                        </div>
                    </div>

                    {/* Multi-Select Interests Chips */}
                    <div className="space-y-2">
                        <label className="block text-[9px] uppercase text-slate-400 font-black">Multi-Select Interests & Activities</label>
                        <div className="flex flex-wrap gap-2">
                            {interestOptions.map((tag) => {
                                const isSelected = selectedInterests.includes(tag);
                                return (
                                    <button
                                        key={tag}
                                        onClick={() => toggleInterest(tag)}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all border ${
                                            isSelected
                                                ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                                                : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                                        }`}
                                    >
                                        {isSelected ? "✓ " : "+ "}{tag}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Compare Float Trigger Bar */}
                {selectedForCompare.length > 0 && (
                    <div className="bg-slate-900 border border-slate-800 text-white p-4 rounded-2xl flex justify-between items-center shadow-2xl animate-bounce-subtle">
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-extrabold text-blue-400">⚖️ Comparing {selectedForCompare.length} Destinations:</span>
                            <span className="text-xs font-bold text-slate-300">{selectedForCompare.map(d => d.name).join(", ")}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setShowCompareModal(true)}
                                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-black shadow-md shadow-blue-500/20"
                            >
                                Open Comparison Matrix 📊
                            </button>
                            <button
                                onClick={() => setSelectedForCompare([])}
                                className="text-slate-400 hover:text-white text-xs font-bold px-2"
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                )}

                {/* RESULTS SECTION */}
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 h-96 shadow-sm">
                                <div className="h-44 bg-slate-200 rounded-2xl w-full"></div>
                                <div className="h-6 bg-slate-200 rounded-xl w-3/4"></div>
                                <div className="h-4 bg-slate-200 rounded-xl w-1/2"></div>
                                <div className="h-12 bg-slate-100 rounded-xl w-full"></div>
                            </div>
                        ))}
                    </div>
                ) : results && (
                    <div className="space-y-8">
                        
                        {/* 3. PRIMARY AI RECOMMENDATION CARD & WHY EXPLANATION */}
                        {results.primaryRecommendation && (
                            <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
                                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-3">
                                            <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-100">
                                                🏆 Top AI Recommendation Match
                                            </span>
                                            <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-black border border-blue-100">
                                                {results.primaryRecommendation.matchScore}% Match
                                            </span>
                                        </div>
                                        <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                                            {results.primaryRecommendation.name}, {results.primaryRecommendation.country}
                                        </h2>
                                        <p className="text-slate-600 font-medium text-xs leading-relaxed max-w-2xl">
                                            {results.primaryRecommendation.description}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                                        <button
                                            onClick={() => toggleCompareSelection(results.primaryRecommendation)}
                                            className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold border transition-all ${
                                                selectedForCompare.some(d => d.name === results.primaryRecommendation.name)
                                                    ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                                                    : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                                            }`}
                                        >
                                            {selectedForCompare.some(d => d.name === results.primaryRecommendation.name) ? "✓ Added to Compare" : "+ Compare"}
                                        </button>
                                        <button
                                            onClick={() => handleBookmark("destination", results.primaryRecommendation)}
                                            className="px-4.5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-2xl shadow-md shadow-blue-500/20 transition-all flex items-center gap-2"
                                        >
                                            <span>🔖 Bookmark Destination</span>
                                        </button>
                                    </div>
                                </div>

                                {/* Metrics Summary Bar */}
                                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs font-extrabold">
                                    <div className="space-y-0.5">
                                        <span className="text-[9px] text-slate-400 block uppercase font-bold">Estimated Cost</span>
                                        <span className="text-emerald-600 text-sm font-black">₹{results.primaryRecommendation.totalEstimatedBudget?.toLocaleString('en-IN')}</span>
                                    </div>
                                    <div className="space-y-0.5">
                                        <span className="text-[9px] text-slate-400 block uppercase font-bold">Per Person</span>
                                        <span className="text-slate-900 font-black">₹{results.primaryRecommendation.perPersonCost?.toLocaleString('en-IN')}</span>
                                    </div>
                                    <div className="space-y-0.5">
                                        <span className="text-[9px] text-slate-400 block uppercase font-bold">Flight Distance</span>
                                        <span className="text-slate-800 font-black">{results.primaryRecommendation.distanceKm} km ({results.primaryRecommendation.travelTimeHrs}h)</span>
                                    </div>
                                    <div className="space-y-0.5">
                                        <span className="text-[9px] text-slate-400 block uppercase font-bold">Safety Score</span>
                                        <span className="text-blue-600 font-black">⭐ {results.primaryRecommendation.safetyScore} / 10</span>
                                    </div>
                                    <div className="space-y-0.5">
                                        <span className="text-[9px] text-slate-400 block uppercase font-bold">Crowd Level</span>
                                        <span className="text-amber-600 font-black">{results.primaryRecommendation.crowdLevel}</span>
                                    </div>
                                    <div className="space-y-0.5">
                                        <span className="text-[9px] text-slate-400 block uppercase font-bold">Visa Policy</span>
                                        <span className="text-purple-600 font-black">{results.primaryRecommendation.visaRequirement}</span>
                                    </div>
                                </div>

                                {/* 4. AI EXPLANATION BOX ("WHY WE RECOMMENDED THIS") */}
                                <div className="bg-blue-50/70 border border-blue-100 rounded-2xl p-5 space-y-2.5 text-xs text-blue-950 font-semibold">
                                    <h4 className="font-black text-blue-900 text-sm flex items-center gap-2">
                                        <span>🤖 AI Explanation: Why {results.primaryRecommendation.name}?</span>
                                    </h4>
                                    <p className="text-blue-800 font-bold">{results.primaryRecommendation.whyExplanation?.summary}</p>
                                    <ul className="space-y-1 pl-1">
                                        {results.primaryRecommendation.whyExplanation?.bulletPoints.map((point, idx) => (
                                            <li key={idx} className="text-blue-900 font-semibold">{point}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        )}

                        {/* CONTEXT-AWARE NEARBY EXCURSIONS (50-300 KM) */}
                        <div className="space-y-4">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                                <div>
                                    <h3 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                                        📍 Recommended Nearby Destinations & Excursions
                                    </h3>
                                    <p className="text-xs text-slate-500 font-semibold">
                                        Handpicked tourist places within 50–300 km radius of {results.targetCity} travelers visit together
                                    </p>
                                </div>
                                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-[10px] font-black border border-blue-100">
                                    50–300 km Radius Match
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {(results.nearbyDestinations || results.topRecommendations || []).map((dest) => (
                                    <div key={dest.name} className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                                        {/* Card Top Image Header */}
                                        <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                                            <img
                                                src={dest.photoUrl || dest.imageUrl || `https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600`}
                                                alt={dest.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600"; }}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
                                            <div className="absolute top-3 left-3 flex gap-2">
                                                <span className="px-2.5 py-1 bg-blue-600/90 backdrop-blur-md text-white text-[10px] font-black rounded-full shadow-sm">
                                                    ✨ {dest.matchScore || 95}% AI Match
                                                </span>
                                            </div>
                                            <button
                                                onClick={() => toggleCompareSelection(dest)}
                                                className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-black backdrop-blur-md border transition-all ${
                                                    selectedForCompare.some(d => d.name === dest.name)
                                                        ? "bg-amber-500 text-white border-amber-500"
                                                        : "bg-white/80 border-white/60 text-slate-900 hover:bg-white"
                                                }`}
                                            >
                                                {selectedForCompare.some(d => d.name === dest.name) ? "✓ Added" : "+ Compare"}
                                            </button>
                                            <div className="absolute bottom-3 left-3 right-3 text-white space-y-0.5">
                                                <div className="flex items-center justify-between text-[11px] font-bold text-slate-200">
                                                    <span>📍 {dest.distanceKm ? `${dest.distanceKm} km from ${results.targetCity}` : dest.country}</span>
                                                    <span>⏱️ {dest.travelTime || "1h 30m"}</span>
                                                </div>
                                                <h4 className="text-xl font-black text-white leading-tight drop-shadow-xs">{dest.name}</h4>
                                            </div>
                                        </div>

                                        <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                                            {/* Top Attraction Banner */}
                                            {dest.topAttraction && (
                                                <div className="bg-amber-50 border border-amber-200/70 p-2.5 rounded-xl text-amber-950 text-xs font-bold flex items-center gap-2">
                                                    <span>🏛️</span>
                                                    <span className="break-words">Top: {dest.topAttraction}</span>
                                                </div>
                                            )}

                                            <div className="grid grid-cols-2 gap-2 text-[10px] font-bold text-slate-600">
                                                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                                                    <span className="text-[9px] text-slate-400 block uppercase">Transport</span>
                                                    <span className="text-slate-900 font-black text-xs">{dest.recommendedTransport || "Car / Bus"}</span>
                                                    <span className="text-[8px] text-slate-400 block">Recommended</span>
                                                </div>
                                                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                                                    <span className="text-[9px] text-slate-400 block uppercase">Budget Est.</span>
                                                    <span className="text-emerald-600 font-black text-xs">{dest.budgetEstimate || `₹${dest.totalEstimatedBudget?.toLocaleString('en-IN')}`}</span>
                                                    <span className="text-[8px] text-slate-400 block">Duration: {dest.bestDuration || "1 Day"}</span>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between text-[10px] font-bold pt-1 border-t border-slate-100">
                                                <span className="text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                                                    ⭐ Rating {dest.rating || 4.8} / 5
                                                </span>
                                                <span className="text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
                                                    🔥 {dest.crowdLevel || "Moderate"} Crowd
                                                </span>
                                            </div>

                                            <div className="pt-2 flex flex-wrap gap-2">
                                                <button
                                                    onClick={() => setSelectedDetailDrawerItem(dest)}
                                                    className="flex-1 min-w-[70px] py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold rounded-xl text-[11px] transition-colors"
                                                >
                                                    🔍 View Details
                                                </button>
                                                <a
                                                    href={`/planner?destination=${encodeURIComponent(dest.name)}`}
                                                    className="flex-1 min-w-[85px] py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl text-[11px] text-center transition-colors shadow-xs"
                                                >
                                                    ✨ Add to Trip
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ITEMIZED SECTIONS: HOTELS, RESTAURANTS, ATTRACTIONS */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            
                            {/* 5. RECOMMENDED HOTELS */}
                            <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
                                <div className="flex justify-between items-center">
                                    <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                                        🏨 Recommended Hotels ({results.targetCity})
                                    </h3>
                                    <span className="text-[9px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                                        {budgetTier} Tier
                                    </span>
                                </div>
                                <div className="space-y-3">
                                    {(results.hotels || []).map((h, idx) => (
                                        <div key={idx} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-2 text-xs font-semibold">
                                            <div className="flex justify-between items-start">
                                                <h4 className="font-black text-slate-900 text-sm">{h.name}</h4>
                                                <button
                                                    onClick={() => handleBookmark("hotel", h)}
                                                    className="text-slate-400 hover:text-blue-600 text-sm"
                                                    title="Bookmark Hotel"
                                                >
                                                    🔖
                                                </button>
                                            </div>
                                            <div className="flex items-center gap-2 text-[10px] font-bold">
                                                <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded-md">⭐ {h.rating || 4.8}</span>
                                                <span className="text-emerald-600 font-black text-xs">{h.price}</span>
                                                <span className="text-slate-400">• {h.type || "Hotel"}</span>
                                            </div>
                                            <p className="text-slate-500 text-[10px] font-medium">{h.address}</p>
                                            <div className="flex flex-wrap gap-1 pt-1">
                                                {(h.amenities || ["WiFi", "Breakfast", "AC"]).map((am, ai) => (
                                                    <span key={ai} className="px-2 py-0.5 bg-white border border-slate-200 text-slate-600 rounded-md text-[9px] font-bold">
                                                        {am}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* 6. RECOMMENDED RESTAURANTS */}
                            <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
                                <div className="flex justify-between items-center">
                                    <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                                        🍽️ Recommended Dining ({results.targetCity})
                                    </h3>
                                    <span className="text-[9px] font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100">
                                        Local & Dietary
                                    </span>
                                </div>
                                <div className="space-y-3">
                                    {(results.restaurants || []).map((r, idx) => (
                                        <div key={idx} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-2 text-xs font-semibold">
                                            <div className="flex justify-between items-start">
                                                <h4 className="font-black text-slate-900 text-sm">{r.name}</h4>
                                                <button
                                                    onClick={() => handleBookmark("restaurant", r)}
                                                    className="text-slate-400 hover:text-blue-600 text-sm"
                                                    title="Bookmark Restaurant"
                                                >
                                                    🔖
                                                </button>
                                            </div>
                                            <div className="flex items-center gap-2 text-[10px] font-bold">
                                                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-md">⭐ {r.rating || 4.7}</span>
                                                <span className="text-slate-900 font-black">{r.price}</span>
                                                <span className="text-slate-400">• {r.cuisine}</span>
                                            </div>
                                            <p className="text-slate-500 text-[10px] font-medium">{r.address}</p>
                                            <div className="text-[10px] text-slate-400 font-bold">
                                                🕒 Hours: {r.hours || "11:00 AM - 10:00 PM"}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* 7. RECOMMENDED ATTRACTIONS */}
                            <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
                                <div className="flex justify-between items-center">
                                    <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                                        📍 Sightseeing & Activities ({results.targetCity})
                                    </h3>
                                    <span className="text-[9px] font-black text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-100">
                                        Interest Match
                                    </span>
                                </div>
                                <div className="space-y-3">
                                    {(results.attractions || []).map((a, idx) => (
                                        <div key={idx} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-2 text-xs font-semibold">
                                            <div className="flex justify-between items-start">
                                                <h4 className="font-black text-slate-900 text-sm">{a.name}</h4>
                                                <button
                                                    onClick={() => handleBookmark("attraction", a)}
                                                    className="text-slate-400 hover:text-blue-600 text-sm"
                                                    title="Bookmark Attraction"
                                                >
                                                    🔖
                                                </button>
                                            </div>
                                            <div className="flex items-center gap-2 text-[10px] font-bold">
                                                <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded-md">⭐ {a.rating || 4.8}</span>
                                                <span className="text-purple-600 font-black">{a.category || "Sightseeing"}</span>
                                                <span className="text-slate-400">• Fee: {a.entryFee || "Free"}</span>
                                            </div>
                                            <p className="text-slate-500 text-[10px] font-medium">{a.address}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>

                        {/* 11. INTERACTIVE LEAFLET MAP */}
                        <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
                            <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                                🗺️ Interactive Destination Map ({results.targetCity})
                            </h3>
                            <div ref={mapRef} className="w-full h-80 rounded-2xl overflow-hidden border border-slate-200 shadow-inner"></div>
                        </div>

                    </div>
                )}

                {/* 9. COMPARE DESTINATIONS MODAL */}
                {showCompareModal && selectedForCompare.length > 0 && (
                    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
                        <div className="bg-white border border-slate-200 rounded-3xl max-w-4xl w-full p-6 md:p-8 space-y-6 shadow-2xl overflow-y-auto max-h-[90vh]">
                            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                                <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                                    ⚖️ Destination Comparison Matrix
                                </h3>
                                <button
                                    onClick={() => setShowCompareModal(false)}
                                    className="text-slate-400 hover:text-slate-700 text-xl font-bold"
                                >
                                    ✕
                                </button>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-xs font-semibold border-collapse">
                                    <thead>
                                        <tr className="border-b border-slate-200 text-slate-400 uppercase text-[9px] font-black">
                                            <th className="pb-3">Comparison Parameter</th>
                                            {selectedForCompare.map(d => (
                                                <th key={d.name} className="pb-3 text-slate-900 font-extrabold text-sm">{d.name}, {d.country}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        <tr>
                                            <td className="py-3 font-black text-slate-500">AI Match Score</td>
                                            {selectedForCompare.map(d => (
                                                <td key={d.name} className="py-3 text-blue-600 font-black text-sm">{d.matchScore}% Match</td>
                                            ))}
                                        </tr>
                                        <tr>
                                            <td className="py-3 font-black text-slate-500">Estimated Total Cost</td>
                                            {selectedForCompare.map(d => (
                                                <td key={d.name} className="py-3 text-emerald-600 font-black">₹{d.totalEstimatedBudget?.toLocaleString('en-IN')}</td>
                                            ))}
                                        </tr>
                                        <tr>
                                            <td className="py-3 font-black text-slate-500">Per Person Budget</td>
                                            {selectedForCompare.map(d => (
                                                <td key={d.name} className="py-3 text-slate-900 font-bold">₹{d.perPersonCost?.toLocaleString('en-IN')}</td>
                                            ))}
                                        </tr>
                                        <tr>
                                            <td className="py-3 font-black text-slate-500">Safety Index</td>
                                            {selectedForCompare.map(d => (
                                                <td key={d.name} className="py-3 text-amber-600 font-bold">⭐ {d.safetyScore} / 10</td>
                                            ))}
                                        </tr>
                                        <tr>
                                            <td className="py-3 font-black text-slate-500">Crowd Level</td>
                                            {selectedForCompare.map(d => (
                                                <td key={d.name} className="py-3 text-slate-800 font-bold">{d.crowdLevel}</td>
                                            ))}
                                        </tr>
                                        <tr>
                                            <td className="py-3 font-black text-slate-500">Visa Requirements</td>
                                            {selectedForCompare.map(d => (
                                                <td key={d.name} className="py-3 text-purple-600 font-bold">{d.visaRequirement}</td>
                                            ))}
                                        </tr>
                                        <tr>
                                            <td className="py-3 font-black text-slate-500">Flight Distance</td>
                                            {selectedForCompare.map(d => (
                                                <td key={d.name} className="py-3 text-slate-800 font-bold">{d.distanceKm} km ({d.travelTimeHrs}h)</td>
                                            ))}
                                        </tr>
                                        <tr>
                                            <td className="py-3 font-black text-slate-500">Best Seasons</td>
                                            {selectedForCompare.map(d => (
                                                <td key={d.name} className="py-3 text-slate-800 font-bold">{(d.seasons || []).join(", ")}</td>
                                            ))}
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    onClick={() => setShowCompareModal(false)}
                                    className="px-5 py-2.5 bg-slate-900 text-white text-xs font-black rounded-xl shadow-md"
                                >
                                    Close Comparison Matrix
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
};

export default Recommendations;

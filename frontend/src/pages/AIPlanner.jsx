import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import axiosInstance from "../utils/axiosConfig";
import LocationSelect from "../components/LocationSelect";
import { parseNaturalLanguageIntent } from "../utils/intentParser";
import { printItineraryPdf } from "../utils/exporter";
import { getMultiModalTransports, getTransportItemizedExpenses } from "../utils/transportHelper";

const AIPlanner = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const chatEndRef = useRef(null);
    const mapRef = useRef(null);
    const mapInstance = useRef(null);
    const processedNavKeyRef = useRef(null);
    const currentRequestId = useRef(null);

    // Form Controls State
    const todayStr = new Date().toISOString().split("T")[0];
    const defaultReturnStr = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];

    const [selectedDest, setSelectedDest] = useState("");
    const [sourceLocation, setSourceLocation] = useState("Ahmedabad");
    const [travelInterest, setTravelInterest] = useState("Sightseeing");
    const [budgetTier, setBudgetTier] = useState("Medium");
    const [hotelRating, setHotelRating] = useState("Any");
    const [departureDate, setDepartureDate] = useState(todayStr);
    const [returnDate, setReturnDate] = useState(defaultReturnStr);
    const [travelMode, setTravelMode] = useState("Flight");
    const [tripDays, setTripDays] = useState(5);
    const [travelerCategory, setTravelerCategory] = useState("1 Adult");
    const [travelSpeed, setTravelSpeed] = useState("Moderate");
    const [dietaryPref, setDietaryPref] = useState("Local Specialties");

    // Collapsible Right Drawer State
    const [showRightDrawer, setShowRightDrawer] = useState(false);
    const [drawerTab, setDrawerTab] = useState("hotels"); // hotels, flights, expenses, documents, map, notes

    // Conversational Chat Assistant State (Left Panel Focus)
    const [messages, setMessages] = useState([
        {
            sender: "assistant",
            type: "text",
            text: "Hello! I am your AI Travel Consultant. Type your travel request naturally (e.g., 'Plan 6 days in New York for 2 adults') or select your preferences below!"
        }
    ]);
    const [chatInput, setChatInput] = useState("");
    const [isThinking, setIsThinking] = useState(false);
    const [savedTripsList, setSavedTripsList] = useState([]);

    // Smart Checklist State
    const [customChecklist, setCustomChecklist] = useState([]);
    const [newChecklistItem, setNewChecklistItem] = useState("");

    // Saved Notes State
    const [savedNotes, setSavedNotes] = useState("");

    // Active Itinerary Data State
    const [activeItinerary, setActiveItinerary] = useState(null);
    const [liveWeather, setLiveWeather] = useState(null);
    const [coords, setCoords] = useState(null);
    const [leafletLoaded, setLeafletLoaded] = useState(false);
    const [transportSubTab, setTransportSubTab] = useState("flight");

    const [errorMsg, setErrorMsg] = useState("");
    const [successMsg, setSuccessMsg] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    // Fetch User's Saved Trips Portfolio for Left Bar List
    const fetchSavedTrips = async () => {
        try {
            const res = await axiosInstance.get("/trips?limit=10");
            if (res.data.success && res.data.data?.trips) {
                setSavedTripsList(res.data.data.trips);
            }
        } catch (err) {
            console.warn("Could not load saved trips list:", err.message);
        }
    };

    useEffect(() => {
        fetchSavedTrips();

        // Restore active plannerSession from localStorage on page load
        try {
            const savedSessionStr = localStorage.getItem("plannerSession");
            if (savedSessionStr) {
                const session = JSON.parse(savedSessionStr);
                if (session && session.activeItinerary) {
                    setActiveItinerary(session.activeItinerary);
                    if (session.selectedDest) setSelectedDest(session.selectedDest);
                    if (session.sourceLocation) setSourceLocation(session.sourceLocation);
                    if (session.tripDays) setTripDays(session.tripDays);
                    if (session.budgetTier) setBudgetTier(session.budgetTier);
                    if (session.travelInterest) setTravelInterest(session.travelInterest);
                    if (session.messages) setMessages(session.messages);
                    if (session.customChecklist) setCustomChecklist(session.customChecklist);
                    if (session.savedNotes) setSavedNotes(session.savedNotes);
                    if (session.coords) setCoords(session.coords);
                    if (session.liveWeather) setLiveWeather(session.liveWeather);
                }
            }
        } catch (err) {
            console.warn("Failed to restore plannerSession from localStorage:", err);
        }
    }, []);

    // Auto-save plannerSession to localStorage whenever itinerary or state is updated
    useEffect(() => {
        if (activeItinerary) {
            const sessionPayload = {
                activeItinerary,
                selectedDest,
                sourceLocation,
                tripDays,
                budgetTier,
                travelInterest,
                hotelRating,
                travelMode,
                travelerCategory,
                messages,
                customChecklist,
                savedNotes,
                coords,
                liveWeather,
                timestamp: Date.now()
            };
            localStorage.setItem("plannerSession", JSON.stringify(sessionPayload));
        }
    }, [activeItinerary, customChecklist, savedNotes, messages, selectedDest, sourceLocation, tripDays, budgetTier, travelInterest]);

    // Handle New Session Reset
    const handleNewSession = () => {
        localStorage.removeItem("plannerSession");
        setActiveItinerary(null);
        setSelectedDest("");
        setLiveWeather(null);
        setCoords(null);
        setCustomChecklist([]);
        setSavedNotes("");
        setShowRightDrawer(false);
        setMessages([
            {
                sender: "assistant",
                type: "text",
                text: "Hello! I am your AI Travel Consultant. Type your travel request naturally (e.g., 'Plan 6 days in New York for 2 adults') or select your preferences below!"
            }
        ]);
    };

    // Date Duration Sync
    const handleDepartureChange = (val) => {
        if (!val) return;
        setDepartureDate(val);
        const start = new Date(val);
        const end = new Date(returnDate);
        const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
        if (diff >= 1) {
            setTripDays(Math.min(30, diff));
        } else {
            setTripDays(1);
            const newEnd = new Date(val);
            newEnd.setDate(newEnd.getDate() + 1);
            setReturnDate(newEnd.toISOString().split("T")[0]);
        }
    };

    const handleReturnChange = (val) => {
        if (!val) return;
        setReturnDate(val);
        const start = new Date(departureDate);
        const end = new Date(val);
        const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
        setTripDays(diff >= 1 ? Math.min(30, diff) : 1);
    };

    const handleDaysChange = (val) => {
        const d = Math.min(30, Math.max(1, parseInt(val) || 1));
        setTripDays(d);
        const start = new Date(departureDate);
        start.setDate(start.getDate() + d);
        setReturnDate(start.toISOString().split("T")[0]);
    };

    // Auto-scroll chat thread to bottom
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isThinking]);

    // Handle incoming URL parameters & navigation state (e.g. from Home Page / Explorer / Details / Cards)
    useEffect(() => {
        let destObj = location.state?.destination || location.state;

        // 1. Fallback to plannerData in sessionStorage (Home page & Destination flow)
        if (!destObj) {
            try {
                const planStr = sessionStorage.getItem("plannerData");
                if (planStr) {
                    destObj = JSON.parse(planStr);
                }
            } catch (err) {
                console.warn("[AIPlanner] Could not parse plannerData from sessionStorage:", err);
            }
        }

        // 2. Fallback to selectedDestination in sessionStorage
        if (!destObj) {
            try {
                const sessionStr = sessionStorage.getItem("selectedDestination");
                if (sessionStr) {
                    destObj = JSON.parse(sessionStr);
                }
            } catch (err) {
                console.warn("[AIPlanner] Could not parse selectedDestination from sessionStorage:", err);
            }
        }

        // 3. Fallback to pendingTripState in localStorage
        if (!destObj) {
            try {
                const pendingStr = localStorage.getItem("pendingTripState");
                if (pendingStr) {
                    destObj = JSON.parse(pendingStr);
                }
            } catch (err) {
                console.warn("[AIPlanner] Could not parse pendingTripState from localStorage:", err);
            }
        }

        const searchParams = new URLSearchParams(location.search);
        let rawDest = destObj?.name || destObj?.destinationName || destObj?.destination || searchParams.get("dest") || searchParams.get("destination");

        if (typeof rawDest === "object" && rawDest !== null) {
            rawDest = rawDest.name || rawDest.destinationName || rawDest.destination || "Destination";
        }

        const destQuery = rawDest ? String(rawDest).trim() : null;
        const sourceQuery = destObj?.sourceLocation || searchParams.get("source") || searchParams.get("from");
        const daysQuery = destObj?.days || searchParams.get("days");
        const budgetQuery = destObj?.budget || searchParams.get("budget");
        const travelersQuery = destObj?.travelers || searchParams.get("travelers");
        const categoryQuery = destObj?.category || destObj?.type || searchParams.get("type");

        console.log("Received Planner Data", destObj);
        console.log("Form Before", { targetDestination: selectedDest, budget: budgetTier, days: tripDays });

        if (!destQuery) {
            return;
        }

        const navRequestKey = destObj?.timestamp || `${destQuery}_${sourceQuery || "Ahmedabad"}_${daysQuery || 5}_${budgetQuery || "Medium"}`;

        if (processedNavKeyRef.current === navRequestKey) {
            return;
        }

        processedNavKeyRef.current = navRequestKey;
        console.log("[AIPlanner] Received destination payload:", destObj);
        console.log("[AIPlanner] Triggering auto-itinerary generation for:", destQuery);

        // STRICT STATE CLEARANCE: Wipe all previous session data & local caches
        localStorage.removeItem("plannerSession");
        setActiveItinerary(null);
        setLiveWeather(null);
        setCustomChecklist([]);
        setSavedNotes("");
        setShowRightDrawer(false);
        setErrorMsg("");
        setSuccessMsg("");

        if (destObj?.coordinates?.lat && destObj?.coordinates?.lng) {
            setCoords([destObj.coordinates.lat, destObj.coordinates.lng]);
        } else if (destObj?.latitude && destObj?.longitude) {
            setCoords([destObj.latitude, destObj.longitude]);
        } else {
            setCoords(null);
        }

        // Parse normalized parameters
        const finalSource = sourceQuery || "Ahmedabad";
        const finalDays = Math.max(1, parseInt(daysQuery) || 5);

        let finalBudget = "Medium";
        if (budgetQuery) {
            const bStr = String(budgetQuery).toLowerCase();
            if (bStr.includes("lux")) finalBudget = "Luxury";
            else if (bStr.includes("low") || bStr.includes("econ")) finalBudget = "Low";
            else finalBudget = "Medium";
        }

        const finalTravelers = travelersQuery || "2 Adults";

        let finalInterest = "Sightseeing";
        if (categoryQuery) {
            const cat = String(categoryQuery).toLowerCase();
            if (cat.includes("beach") || cat.includes("nature")) finalInterest = "Nature";
            else if (cat.includes("historical") || cat.includes("culture") || cat.includes("spiritual")) finalInterest = "History";
            else if (cat.includes("adventure") || cat.includes("hillstation")) finalInterest = "Adventure";
        }

        // Synchronize React form controls
        setSelectedDest(destQuery);
        setSourceLocation(finalSource);
        setTripDays(finalDays);
        setBudgetTier(finalBudget);
        setTravelerCategory(finalTravelers);
        setTravelInterest(finalInterest);

        console.log("Form After", { targetDestination: destQuery, budget: finalBudget, days: finalDays, sourceLocation: finalSource });

        setMessages([
            {
                sender: "assistant",
                type: "text",
                text: `✨ Generating fresh trip plan for ${finalSource} ➔ ${destQuery} (${finalDays} Days, ${finalBudget} Tier)...`
            }
        ]);

        // Immediately trigger generation with explicit override parameters
        generateLivePlan(destQuery, {
            destination: destQuery,
            sourceLocation: finalSource,
            days: finalDays,
            budget: finalBudget,
            travelerCategory: finalTravelers,
            travelInterest: finalInterest,
            departureDate: destObj?.departureDate || todayStr,
            returnDate: destObj?.returnDate || defaultReturnStr
        });
    }, [location.state, location.search]);

    // Dynamically inject Leaflet CSS & JS for Interactive Route Map inside Collapsible Drawer
    useEffect(() => {
        if (window.L) {
            setLeafletLoaded(true);
            return;
        }
        const cssLink = document.createElement("link");
        cssLink.rel = "stylesheet";
        cssLink.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(cssLink);

        const jsScript = document.createElement("script");
        jsScript.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
        jsScript.onload = () => setLeafletLoaded(true);
        document.head.appendChild(jsScript);
    }, []);

    // Render Leaflet Route Map inside Drawer for Transport Routes and Itinerary Places
    useEffect(() => {
        if (!leafletLoaded || !mapRef.current || !activeItinerary || !showRightDrawer || (drawerTab !== "map" && drawerTab !== "flights")) return;

        const activePlanKey = budgetTier === "Low" ? "budget" : budgetTier === "Luxury" ? "luxury" : "standard";
        const currentPlan = activeItinerary.threeTierPlans?.[activePlanKey] || activeItinerary;
        const activeDailyPlan = currentPlan.dailyPlan || activeItinerary.dailyPlan || [];

        const fallbackTransports = getMultiModalTransports(
            sourceLocation || "Ahmedabad",
            activeItinerary?.destination || "Destination",
            activeItinerary?.distanceKm || 500
        );

        const transports = activeItinerary?.multiModalTransports || fallbackTransports.transports;
        const currentItem = transports[transportSubTab] || transports.flight;

        const baseLat = coords ? coords[0] : (currentItem?.originCoords?.[0] || activeDailyPlan?.[0]?.timeline?.[1]?.latitude || 22.95);
        const baseLng = coords ? coords[1] : (currentItem?.originCoords?.[1] || activeDailyPlan?.[0]?.timeline?.[1]?.longitude || 72.99);

        if (mapInstance.current) {
            mapInstance.current.remove();
            mapInstance.current = null;
        }

        const map = window.L.map(mapRef.current).setView([baseLat, baseLng], 10);
        window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "© OpenStreetMap contributors"
        }).addTo(map);

        const boundsPoints = [];

        if (drawerTab === "flights" && currentItem) {
            const originC = currentItem.originCoords || [22.95, 72.99];
            const destC = currentItem.destCoords || [24.58, 73.71];

            const startMarker = window.L.marker(originC).addTo(map);
            startMarker.bindPopup(`<b>Origin: ${sourceLocation || "Source"}</b><br>Start Location`);
            boundsPoints.push(originC);

            const endMarker = window.L.marker(destC).addTo(map);
            endMarker.bindPopup(`<b>Destination: ${activeItinerary.destination}</b><br>Final Stop`);
            boundsPoints.push(destC);

            if (transportSubTab === "flight" && currentItem.isAvailable !== false && currentItem.depAirportCoords && currentItem.arrAirportCoords) {
                const depC = currentItem.depAirportCoords;
                const arrC = currentItem.arrAirportCoords;

                // Leg 1: Road to Dep Airport
                window.L.polyline([originC, depC], { color: "#2563eb", weight: 4, opacity: 0.9 }).addTo(map);
                const depM = window.L.marker(depC).addTo(map);
                depM.bindPopup(`<b>🛫 Departure Airport</b><br>${currentItem.nearestAirport}`);
                boundsPoints.push(depC);

                // Leg 2: Flight Curved Airway Arc (Great-Circle Line)
                const midLat = (depC[0] + arrC[0]) / 2 + (arrC[1] - depC[1]) * 0.15;
                const midLng = (depC[1] + arrC[1]) / 2 - (arrC[0] - depC[0]) * 0.15;
                const arcPoints = [];
                for (let t = 0; t <= 1; t += 0.05) {
                    const lat = (1 - t) * (1 - t) * depC[0] + 2 * (1 - t) * t * midLat + t * t * arrC[0];
                    const lng = (1 - t) * (1 - t) * depC[1] + 2 * (1 - t) * t * midLng + t * t * arrC[1];
                    arcPoints.push([lat, lng]);
                }
                window.L.polyline(arcPoints, { color: "#a855f7", weight: 5, opacity: 0.9, dashArray: "8, 8" }).addTo(map);
                const arrM = window.L.marker(arrC).addTo(map);
                arrM.bindPopup(`<b>🛬 Arrival Airport</b><br>${currentItem.destAirportName || "Arrival Airport"}`);
                boundsPoints.push(arrC);

                // Leg 3: Road to Hotel
                window.L.polyline([arrC, destC], { color: "#2563eb", weight: 4, opacity: 0.9 }).addTo(map);
            } else if (transportSubTab === "train" && currentItem.boardStationCoords && currentItem.arrStationCoords) {
                const boardC = currentItem.boardStationCoords;
                const arrC = currentItem.arrStationCoords;

                // Leg 1: Road to Station
                window.L.polyline([originC, boardC], { color: "#2563eb", weight: 4, opacity: 0.9 }).addTo(map);
                const bM = window.L.marker(boardC).addTo(map);
                bM.bindPopup(`<b>🚉 Boarding Station</b><br>${currentItem.nearestStation}`);
                boundsPoints.push(boardC);

                // Leg 2: Railway Line
                window.L.polyline([boardC, arrC], { color: "#f97316", weight: 5, opacity: 0.9, dashArray: "10, 10" }).addTo(map);
                const aM = window.L.marker(arrC).addTo(map);
                aM.bindPopup(`<b>🚉 Destination Station</b><br>${currentItem.destStationName || "Arrival Station"}`);
                boundsPoints.push(arrC);

                // Leg 3: Road to Hotel
                window.L.polyline([arrC, destC], { color: "#2563eb", weight: 4, opacity: 0.9 }).addTo(map);
            } else {
                // Bus / Car Direct Road Route
                const roadPolyline = window.L.polyline([originC, destC], { color: "#10b981", weight: 5, opacity: 0.9 }).addTo(map);
                roadPolyline.bindPopup(`<b>Road Route</b><br>${sourceLocation} ➔ ${activeItinerary.destination}`);
            }
        } else {
            // Default Itinerary Map for Active Package Tier
            activeDailyPlan.forEach((day) => {
                day.timeline?.forEach((slot) => {
                    if (slot.latitude && slot.longitude) {
                        const marker = window.L.marker([slot.latitude, slot.longitude]).addTo(map);
                        marker.bindPopup(`<b>Day ${day.day}: ${slot.name}</b><br>${slot.category}<br>${slot.time}`);
                        boundsPoints.push([slot.latitude, slot.longitude]);
                    }
                });
            });

            if (boundsPoints.length > 1) {
                window.L.polyline(boundsPoints, { color: "#2563eb", weight: 4, opacity: 0.8, dashArray: "6, 6" }).addTo(map);
            }
        }

        if (boundsPoints.length > 0) {
            map.fitBounds(boundsPoints, { padding: [40, 40] });
        }

        mapInstance.current = map;
    }, [leafletLoaded, activeItinerary, budgetTier, showRightDrawer, drawerTab, transportSubTab]);

    // Core Plan Generator Function
    const generateLivePlan = async (targetCityName, overrideParams = {}) => {
        const dest = targetCityName || overrideParams.destination || selectedDest;
        if (!dest) {
            setErrorMsg("Please select or enter a target destination.");
            return;
        }

        const srcLoc = overrideParams.sourceLocation || sourceLocation || "Ahmedabad";
        const numDays = Math.max(1, parseInt(overrideParams.days || tripDays) || 5);
        const bTier = overrideParams.budget || budgetTier || "Medium";
        const tCategory = overrideParams.travelerCategory || travelerCategory || "2 Adults";
        const tInterest = overrideParams.travelInterest || travelInterest || "Sightseeing";
        const depDate = overrideParams.departureDate || departureDate;
        const retDate = overrideParams.returnDate || returnDate;

        // STRICT CLEARANCE: Clear previous session completely before sending new API request
        localStorage.removeItem("plannerSession");
        setActiveItinerary(null);
        setErrorMsg("");
        setSuccessMsg("");
        setIsThinking(true);

        const requestId = `req_${Date.now()}`;
        currentRequestId.current = requestId;

        try {
            const travelersCount = tCategory === "2 Adults" ? 2 : tCategory === "Family" ? 4 : tCategory === "Group" ? 6 : 1;
            const requestPayload = {
                destination: dest,
                sourceLocation: srcLoc,
                days: numDays,
                budget: bTier === "Luxury" ? 65000 : bTier === "Low" ? 12000 : 28000,
                travelStyle: bTier === "Luxury" ? "Luxury" : bTier === "Low" ? "Budget" : "Leisure",
                interest: tInterest,
                hotelType: hotelRating,
                transport: travelMode,
                travelerCategory: tCategory,
                travelersCount,
                travelSpeed,
                dietaryPref,
                departureDate: depDate,
                returnDate: retDate
            };

            const res = await axiosInstance.post("/planner/generate", requestPayload);

            if (currentRequestId.current !== requestId) return;

            if (res.data && res.data.success && res.data.data) {
                const planData = res.data.data;
                setActiveItinerary(planData);
                setLiveWeather(planData.liveWeather || null);
                if (planData.geocode?.lat && planData.geocode?.lng) {
                    setCoords([planData.geocode.lat, planData.geocode.lng]);
                }

                // Default Pre-Trip Checklist Generation (Domestic vs International)
                const isIntl = planData.isInternational;
                const defaultChecklist = isIntl
                    ? [
                        { text: "Passport (Min 6 months validity)", checked: true },
                        { text: "Visa & Entry Permits", checked: true },
                        { text: "Travel Insurance Voucher", checked: true },
                        { text: "Forex Card / Local Currency", checked: false },
                        { text: "International SIM / Roaming Pack", checked: false },
                        { text: "Universal Power Adapter", checked: false },
                        { text: "Flight Boarding Passes", checked: true },
                        { text: "Hotel Booking Confirmation", checked: true }
                      ]
                    : [
                        { text: "Govt Photo ID (Aadhaar / Driving License)", checked: true },
                        { text: "Train / Flight Vouchers", checked: true },
                        { text: "Emergency Cash", checked: true },
                        { text: "Power Bank & Chargers", checked: false },
                        { text: "Personal Medications & First Aid", checked: true },
                        { text: "Comfortable Walking Shoes", checked: true },
                        { text: "Sunscreen & Sunglasses", checked: false }
                      ];
                setCustomChecklist(defaultChecklist);

                // Clear previous messages and start new single session thread with summary card
                setMessages([
                    {
                        sender: "assistant",
                        type: "rich_summary",
                        planData: planData
                    }
                ]);

                // Auto-persist trip to MongoDB database for permanent safety
                try {
                    const cleanDetails = { ...planData };
                    delete cleanDetails.rawPrompt;
                    delete cleanDetails.rawAiResponse;
                    delete cleanDetails.rawGoogleResponse;

                    axiosInstance.post("/trips", {
                        destinationName: planData.destination,
                        sourceLocation: srcLoc,
                        startDate: depDate,
                        endDate: retDate,
                        numberOfDays: numDays,
                        budget: planData.totalEstimatedBudget || 15000,
                        travelType: tInterest || "Sightseeing",
                        travelersCount: travelersCount,
                        travelerCategory: tCategory,
                        checklist: defaultChecklist,
                        imageUrl: planData.imageUrl || "/images/destinations/fallback-destination.jpg",
                        itinerary: planData.dailyPlan || [],
                        itineraryDetails: cleanDetails
                    }).then(() => fetchSavedTrips()).catch(e => console.warn("[Auto-Save Trip] Notice:", e.message));
                } catch (saveErr) {
                    console.warn("[Auto-Save Trip] Trigger Notice:", saveErr.message);
                }
            } else {
                setErrorMsg(res.data?.message || "Could not compile itinerary. Please try another destination.");
            }
        } catch (err) {
            console.error("Plan generation error:", err);
            setErrorMsg("Failed to generate plan. Please try again.");
        } finally {
            setIsThinking(false);
        }
    };

    // Chat Conversational Command Handler
    const handleSendChat = async (e) => {
        e?.preventDefault();
        if (!chatInput.trim() || isThinking) return;

        const userMsg = chatInput.trim();
        setChatInput("");
        setMessages(prev => [...prev, { sender: "user", type: "text", text: userMsg }]);
        setIsThinking(true);

        // Parse Natural Language Intent from prompt & auto-update state fields
        const parsed = parseNaturalLanguageIntent(userMsg);
        if (parsed.sourceLocation) setSourceLocation(parsed.sourceLocation);
        if (parsed.destination) setSelectedDest(parsed.destination);
        if (parsed.days) handleDaysChange(parsed.days);
        if (parsed.travelersCount) setTravelerCategory(parsed.travelerCategory || `${parsed.travelersCount} Adults`);
        if (parsed.travelInterest) setTravelInterest(parsed.travelInterest);
        if (parsed.budgetTier) setBudgetTier(parsed.budgetTier);

        try {
            const targetCity = parsed.destination || selectedDest || "Paris";
            await generateLivePlan(targetCity);
        } catch (err) {
            console.error("Chat error:", err);
        } finally {
            setIsThinking(false);
        }
    };

    // Save Trip to MongoDB Handler
    const handleSaveTrip = async () => {
        if (!activeItinerary) return;
        setIsSaving(true);
        setErrorMsg("");
        setSuccessMsg("");
        try {
            const cleanDetails = { ...activeItinerary };
            delete cleanDetails.rawPrompt;
            delete cleanDetails.rawAiResponse;
            delete cleanDetails.rawGoogleResponse;

            const payload = {
                destinationName: activeItinerary.destination,
                sourceLocation: sourceLocation || "Ahmedabad",
                tripTitle: `${activeItinerary.destination} Vacation Plan`,
                startDate: departureDate,
                endDate: returnDate,
                numberOfDays: tripDays,
                budget: activeItinerary.totalEstimatedBudget || 15000,
                travelType: travelInterest || "Sightseeing",
                travelersCount: travelerCategory === "2 Adults" ? 2 : travelerCategory === "Family" ? 4 : travelerCategory === "Group" ? 6 : 1,
                travelerCategory,
                checklist: customChecklist,
                imageUrl: activeItinerary.imageUrl || "/images/destinations/fallback-destination.jpg",
                itinerary: activeItinerary.dailyPlan || [],
                itineraryDetails: cleanDetails
            };

            const res = await axiosInstance.post("/trips", payload);
            if (res.data && res.data.success) {
                setSuccessMsg(`🎉 Trip to ${activeItinerary.destination} saved successfully!`);
                fetchSavedTrips();
                setTimeout(() => setSuccessMsg(""), 5000);
            }
        } catch (err) {
            console.error("Save trip error:", err.response?.data || err.message);
            const isPayloadTooLarge = err.response?.status === 413 || (err.message && err.message.toLowerCase().includes("large"));
            if (isPayloadTooLarge) {
                setErrorMsg("Unable to save trip. Trip details exceed maximum size. Please try again.");
            } else {
                setErrorMsg(err.response?.data?.message || "Unable to save trip. Please try again.");
            }
        } finally {
            setIsSaving(false);
        }
    };

    const inputControlClass = "w-full px-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 text-xs font-semibold";

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-100 flex flex-col font-sans relative overflow-hidden">
            
            {/* Top Navigation & Action Header */}
            <header className="bg-slate-900 border-b border-slate-800 px-6 py-3 flex justify-between items-center shrink-0 shadow-md">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-base font-black shadow-md">
                        🤖
                    </div>
                    <div>
                        <h1 className="text-sm font-black text-white tracking-tight">TravelMind Conversational AI Assistant</h1>
                        <p className="text-[10px] text-slate-400 font-semibold">ChatGPT-Style AI Travel Consultant</p>
                    </div>
                    {selectedDest && (
                        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 border border-blue-500/25 rounded-full text-xs font-black text-blue-400 shadow-sm ml-2">
                            <span>📍 Target Destination:</span>
                            <span className="text-white font-black">{selectedDest}</span>
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-3">
                    {activeItinerary && (
                        <>
                            <button
                                onClick={() => setShowRightDrawer(!showRightDrawer)}
                                className={`px-4 py-2 text-xs font-black rounded-xl transition-all flex items-center gap-1.5 ${
                                    showRightDrawer
                                        ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                                        : "bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700"
                                }`}
                            >
                                {showRightDrawer ? "Hide Details ✕" : "Trip Details ➔"}
                            </button>
                            <button
                                onClick={handleSaveTrip}
                                disabled={isSaving}
                                className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 text-white font-black text-xs rounded-xl shadow-md disabled:opacity-50 flex items-center gap-1.5"
                            >
                                {isSaving ? "Saving..." : "💾 Save Trip"}
                            </button>
                            <button
                                onClick={() => printItineraryPdf(activeItinerary, sourceLocation, departureDate, returnDate)}
                                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-black text-xs rounded-xl border border-slate-700 flex items-center gap-1.5"
                            >
                                📄 Export PDF
                            </button>
                        </>
                    )}
                </div>
            </header>

            {/* Error / Success Banners */}
            {errorMsg && (
                <div className="bg-rose-500/10 border-b border-rose-500/30 text-rose-300 text-xs font-bold px-6 py-2 flex justify-between items-center">
                    <span>⚠️ {errorMsg}</span>
                    <button onClick={() => setErrorMsg("")} className="text-rose-400 text-sm font-bold">✕</button>
                </div>
            )}
            {successMsg && (
                <div className="bg-emerald-500/10 border-b border-emerald-500/30 text-emerald-300 text-xs font-bold px-6 py-2 flex justify-between items-center">
                    <span>{successMsg}</span>
                    <button onClick={() => setSuccessMsg("")} className="text-emerald-400 text-sm font-bold">✕</button>
                </div>
            )}

            {/* MAIN APP GRID CONTAINER (FULL WIDTH 1800px) */}
            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative max-w-[1800px] w-full mx-auto p-3 md:p-5 gap-4">
                
                {/* ========================================================================= */}
                {/* COLUMN 1: CHATGPT-STYLE CONVERSATIONAL AI CONSULTANT (28-30% WIDTH) */}
                {/* ========================================================================= */}
                <div className="w-full lg:w-[30%] bg-slate-900 border border-slate-800 rounded-3xl flex flex-col shrink-0 overflow-hidden shadow-xl">
                    
                    {/* Assistant Header */}
                    <div className="p-4 border-b border-slate-800 bg-slate-950/60 flex justify-between items-center">
                        <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                            🤖 AI Travel Consultant
                        </h3>
                        <button
                            onClick={handleNewSession}
                            className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-[10px] font-black shadow-xs"
                        >
                            + New Session
                        </button>
                    </div>

                    {/* Chat Messages Stream */}
                    <div className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-slate-800 text-xs">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                                {msg.type === "rich_summary" && msg.planData ? (
                                    /* RICH INLINE AI TRAVEL SUMMARY CARD */
                                    <div className="max-w-[95%] bg-slate-950 border border-blue-500/40 rounded-2xl p-4 space-y-3.5 text-slate-200 shadow-lg">
                                        <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
                                            <span className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-xs font-black text-white">🤖</span>
                                            <h4 className="font-extrabold text-white text-xs">Trip Generated Successfully</h4>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2 text-[11px]">
                                            <div className="bg-slate-900 p-2 rounded-xl border border-slate-800/80">
                                                <span className="text-[9px] text-slate-400 block uppercase font-bold">Destination</span>
                                                <span className="text-white font-extrabold block mt-0.5">{msg.planData.destination}</span>
                                            </div>
                                            <div className="bg-slate-900 p-2 rounded-xl border border-slate-800/80">
                                                <span className="text-[9px] text-slate-400 block uppercase font-bold">Travelers</span>
                                                <span className="text-white font-extrabold block mt-0.5">{travelerCategory}</span>
                                            </div>
                                            <div className="bg-slate-900 p-2 rounded-xl border border-slate-800/80">
                                                <span className="text-[9px] text-slate-400 block uppercase font-bold">Duration</span>
                                                <span className="text-white font-extrabold block mt-0.5">{msg.planData.dailyPlan?.length} Days</span>
                                            </div>
                                            <div className="bg-slate-900 p-2 rounded-xl border border-slate-800/80">
                                                <span className="text-[9px] text-slate-400 block uppercase font-bold">Budget Tier</span>
                                                <span className="text-emerald-400 font-extrabold block mt-0.5">{budgetTier}</span>
                                            </div>
                                        </div>

                                        {/* Calculated Single Estimated Trip Cost */}
                                        <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 space-y-1.5">
                                            <span className="text-[9px] font-black uppercase text-emerald-400 tracking-wider">💰 Estimated Single Trip Cost</span>
                                            <div className="text-[11px] space-y-1 font-semibold">
                                                <div className="flex justify-between">
                                                    <span className="text-slate-400">Total Estimated Trip Cost:</span>
                                                    <span className="text-emerald-400 font-extrabold">{msg.planData.dynamicPricing?.totalCalculatedBudgetFormatted || `₹${(msg.planData.totalEstimatedBudget || 0).toLocaleString('en-IN')}`}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-slate-400">Per Person Cost ({travelerCategory}):</span>
                                                    <span className="text-amber-300 font-extrabold">{msg.planData.dynamicPricing?.perPersonTotalFormatted || `₹${Math.round((msg.planData.totalEstimatedBudget || 0) / (msg.planData.travelersCount || 1)).toLocaleString('en-IN')}`}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Destination Guidance Details */}
                                        <div className="space-y-1.5 text-[11px]">
                                            <div className="flex justify-between border-b border-slate-800/60 pb-1">
                                                <span className="text-slate-400 font-semibold">⛅ Weather Forecast:</span>
                                                <span className="text-white font-bold">{liveWeather?.temp || 22}°C • Mostly Sunny</span>
                                            </div>
                                            <div className="flex justify-between border-b border-slate-800/60 pb-1">
                                                <span className="text-slate-400 font-semibold">🛂 Visa Requirement:</span>
                                                <span className="text-white font-bold">{msg.planData.isInternational ? "Visa / eVisa Required" : "No Visa (Domestic)"}</span>
                                            </div>
                                            <div className="flex justify-between border-b border-slate-800/60 pb-1">
                                                <span className="text-slate-400 font-semibold">✈️ Route & Flight:</span>
                                                <span className="text-white font-bold">{sourceLocation} ➔ {msg.planData.destination}</span>
                                            </div>
                                            <div className="flex justify-between border-b border-slate-800/60 pb-1">
                                                <span className="text-slate-400 font-semibold">🏨 Recommended Area:</span>
                                                <span className="text-blue-400 font-bold">Central District</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-slate-400 font-semibold">📱 SIM & Power:</span>
                                                <span className="text-white font-bold">Airalo eSIM • Type C/A Adapter</span>
                                            </div>
                                        </div>

                                        <div className="pt-1 flex justify-between items-center text-[10px] text-slate-400">
                                            <span>✨ Ask me to adjust budget, swap hotels, or edit days!</span>
                                            <button
                                                onClick={() => setShowRightDrawer(true)}
                                                className="text-blue-400 hover:underline font-bold"
                                            >
                                                View Drawer ➔
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div
                                        className={`max-w-[90%] p-3.5 rounded-2xl leading-relaxed font-medium ${
                                            msg.sender === "user"
                                                ? "bg-blue-600 text-white rounded-br-none shadow-md shadow-blue-500/10"
                                                : "bg-slate-950 text-slate-200 border border-slate-800 rounded-bl-none"
                                        }`}
                                    >
                                        {msg.text}
                                    </div>
                                )}
                            </div>
                        ))}

                        {isThinking && (
                            <div className="flex items-center gap-2 p-3 bg-slate-950 rounded-2xl border border-slate-800 text-slate-400 text-xs font-bold animate-pulse">
                                <span>🤖 Analyzing parameters & generating travel guidance...</span>
                            </div>
                        )}
                        <div ref={chatEndRef} />
                    </div>

                    {/* Quick Suggestions Chips */}
                    <div className="p-3 border-t border-slate-800/80 bg-slate-950/40 flex flex-wrap gap-1.5">
                        {[
                            "Plan 6 days in New York for 2 adults",
                            "Show cheaper hotels",
                            "Replace museum with park",
                            "Increase budget to luxury"
                        ].map((chip, ci) => (
                            <button
                                key={ci}
                                onClick={() => setChatInput(chip)}
                                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-[10px] font-bold transition-colors"
                            >
                                {chip}
                            </button>
                        ))}
                    </div>

                    {/* Chat Input Form */}
                    <form onSubmit={handleSendChat} className="p-3 border-t border-slate-800 bg-slate-950">
                        <div className="flex items-center gap-2">
                            <input
                                type="text"
                                value={chatInput}
                                onChange={(e) => setChatInput(e.target.value)}
                                placeholder="Command AI naturally (e.g. Move Eiffel to Day 3)..."
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                            />
                            <button
                                type="submit"
                                disabled={!chatInput.trim() || isThinking}
                                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-black text-xs shrink-0 disabled:opacity-50"
                            >
                                Send
                            </button>
                        </div>
                    </form>
                </div>

                {/* ========================================================================= */}
                {/* COLUMN 2: MASTER SCROLLABLE DAILY ITINERARY TIMELINE (45-50% WIDTH) */}
                {/* ========================================================================= */}
                <div className={`w-full ${showRightDrawer && activeItinerary ? "lg:w-[48%]" : "lg:w-[70%]"} bg-slate-950 border border-slate-800 rounded-3xl flex flex-col overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-800 shadow-xl`}>
                    
                    {!activeItinerary ? (
                        /* Configuration Overlay if no active plan */
                        <div className="max-w-xl mx-auto my-auto w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-xl">
                            <div className="border-b border-slate-800 pb-4">
                                <span className="text-[10px] font-black uppercase text-blue-400 tracking-wider">Start Travel Planning</span>
                                <h2 className="text-xl font-black text-white mt-1">Define Vacation Criteria</h2>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                                <div>
                                    <label className="block text-[9px] uppercase tracking-wider text-slate-400 font-black mb-1">Source Origin</label>
                                    <LocationSelect value={sourceLocation} onChange={(val) => setSourceLocation(val)} placeholder="Ahmedabad, Delhi..." icon="🛫" isDark={true} />
                                </div>
                                <div>
                                    <label className="block text-[9px] uppercase tracking-wider text-slate-400 font-black mb-1">Target Destination</label>
                                    <LocationSelect value={selectedDest} onChange={(val) => setSelectedDest(val)} placeholder="New York, Paris, Goa..." icon="📍" isDark={true} />
                                </div>
                                <div>
                                    <label className="block text-[9px] uppercase tracking-wider text-slate-400 font-black mb-1">Departure Date</label>
                                    <input type="date" min={todayStr} value={departureDate} onChange={(e) => handleDepartureChange(e.target.value)} className={inputControlClass} />
                                </div>
                                <div>
                                    <label className="block text-[9px] uppercase tracking-wider text-slate-400 font-black mb-1">Return Date</label>
                                    <input type="date" min={departureDate || todayStr} value={returnDate} onChange={(e) => handleReturnChange(e.target.value)} className={inputControlClass} />
                                </div>
                                <div>
                                    <label className="block text-[9px] uppercase tracking-wider text-slate-400 font-black mb-1">Duration (1-30 Days)</label>
                                    <input type="number" min="1" max="30" value={tripDays} onChange={(e) => handleDaysChange(e.target.value)} className={inputControlClass} />
                                </div>
                                <div>
                                    <label className="block text-[9px] uppercase tracking-wider text-slate-400 font-black mb-1">Travelers & Person Count</label>
                                    <select value={travelerCategory} onChange={(e) => setTravelerCategory(e.target.value)} className={inputControlClass}>
                                        <option value="1 Adult">👤 1 Adult (Solo)</option>
                                        <option value="2 Adults">👥 2 Adults (Couple)</option>
                                        <option value="Family">👨‍👩‍👧‍👦 Family (4 Persons)</option>
                                        <option value="Group">🎒 Group (6 Persons)</option>
                                    </select>
                                </div>
                            </div>

                            <button
                                onClick={() => generateLivePlan(selectedDest)}
                                disabled={isThinking || !selectedDest}
                                className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 text-white font-extrabold text-xs rounded-2xl shadow-lg disabled:opacity-50"
                            >
                                {isThinking ? "Compiling Itinerary..." : "✨ Generate Master Itinerary"}
                            </button>
                        </div>
                    ) : (
                        /* Active Daily Itinerary Timeline */
                        <div className="space-y-6 animate-fade-in">
                            
                            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                                <div>
                                    <span className="text-[10px] font-black uppercase text-blue-400 tracking-wider">
                                        {activeItinerary?.travelStyle} • {activeItinerary?.interest} Master Itinerary
                                    </span>
                                    <h2 className="text-2xl font-black text-white mt-0.5">
                                        {sourceLocation} ➔ {activeItinerary.destination}
                                    </h2>
                                </div>
                                <button
                                    onClick={() => setShowRightDrawer(!showRightDrawer)}
                                    className="px-4 py-2 bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white rounded-xl text-xs font-black border border-blue-500/30 transition-all flex items-center gap-1.5"
                                >
                                    Trip Details Drawer ➔
                                </button>
                            </div>

                            {/* 3-Tier Budget Comparison Component */}
                            {activeItinerary.threeTierPlans && (
                                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 shadow-sm">
                                    <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                                        <div>
                                            <span className="text-[10px] font-black uppercase text-blue-400 tracking-wider">3-Tier Travel Packages</span>
                                            <h3 className="text-base font-black text-white">Budget, Standard & Luxury Comparison</h3>
                                        </div>
                                        <span className="text-xs font-extrabold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                                            👥 {activeItinerary.travelersCount || 1} {(activeItinerary.travelersCount || 1) === 1 ? "Person (Solo)" : "Travelers"}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        {["budget", "standard", "luxury"].map((tierKey) => {
                                            const tier = activeItinerary.threeTierPlans[tierKey];
                                            if (!tier) return null;
                                            const isSelected = (budgetTier === "Low" && tierKey === "budget") || (budgetTier === "Luxury" && tierKey === "luxury") || (budgetTier === "Medium" && tierKey === "standard");

                                            return (
                                                <div
                                                    key={tierKey}
                                                    onClick={() => setBudgetTier(tierKey === "budget" ? "Low" : tierKey === "luxury" ? "Luxury" : "Medium")}
                                                    className={`p-4 rounded-2xl border transition-all space-y-3 cursor-pointer ${
                                                        isSelected
                                                            ? "bg-blue-950/60 border-blue-500 shadow-md ring-1 ring-blue-500/50"
                                                            : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
                                                    }`}
                                                >
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <span className={`text-[9px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md ${
                                                                tierKey === "budget" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : tierKey === "luxury" ? "bg-purple-500/20 text-purple-300 border border-purple-500/30" : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                                                            }`}>
                                                                {tier.title}
                                                            </span>
                                                            <p className="text-[10px] text-slate-400 mt-1 font-medium leading-tight">{tier.tagline}</p>
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <div className="text-base font-black text-white">{tier.totalCostFormatted} <span className="text-[10px] font-normal text-slate-400">Total</span></div>
                                                        <div className="text-[12px] font-extrabold text-emerald-400">{tier.perPersonCostFormatted} <span className="text-[10px] font-normal text-emerald-300">/ person</span></div>
                                                        {tier.localCurrencyFormatted && (
                                                            <div className="text-[10px] font-bold text-amber-300 mt-1 break-words">💱 {tier.localCurrencyFormatted}</div>
                                                        )}
                                                    </div>

                                                    <div className="space-y-1 text-[10px] text-slate-300 pt-2 border-t border-slate-800/80">
                                                        <div className="truncate text-amber-300 font-extrabold">🎯 <span className="text-amber-200">{tier.targetAudience}</span></div>
                                                        <div className="truncate">🏨 <span className="text-slate-300 font-medium">{tier.hotelCategory}</span></div>
                                                        <div className="truncate">🚗 <span className="text-slate-300 font-medium">{tier.transportType}</span></div>
                                                        <div className="truncate">🍜 <span className="text-slate-300 font-medium">{tier.foodType}</span></div>
                                                        <div className="truncate">🛍️ <span className="text-slate-300 font-medium">{tier.shoppingStyle}</span></div>
                                                        <div className="truncate">🌙 <span className="text-slate-300 font-medium">{tier.nightExperience}</span></div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Days Loop */}
                            {(() => {
                                const activePlanKey = budgetTier === "Low" ? "budget" : budgetTier === "Luxury" ? "luxury" : "standard";
                                const currentPlan = activeItinerary.threeTierPlans?.[activePlanKey] || activeItinerary;
                                const dailyPlanToRender = currentPlan.dailyPlan || activeItinerary.dailyPlan || [];

                                return dailyPlanToRender.map((day, idx) => (
                                <div key={idx} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-sm">
                                    <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                                        <div className="flex items-center gap-3">
                                            <span className="px-3 py-1 bg-blue-600 text-white text-xs font-black rounded-xl shadow-sm">
                                                Day {day.day}
                                            </span>
                                            <h3 className="text-sm font-black text-white">{day.title}</h3>
                                        </div>
                                        <span className="text-xs font-black text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                                            Day Spend: {day.dayBudget?.totalCostFormatted || `₹${Math.round((activeItinerary.totalEstimatedBudget || 15000) / tripDays).toLocaleString()}`}
                                        </span>
                                    </div>

                                    {/* Timeline Slots */}
                                    <div className="space-y-3 pl-2 border-l-2 border-slate-800 ml-2">
                                        {day.timeline?.map((slot, si) => {
                                            const placeName = slot.name || "Sightseeing Activity";
                                            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(placeName + " " + activeItinerary.destination)}`;
                                            return (
                                                <div key={si} className="relative pl-5 text-xs space-y-1.5 group bg-slate-950/40 p-3.5 rounded-2xl border border-slate-800/60 my-2">
                                                    <div className="absolute -left-[9px] top-4 w-4 h-4 rounded-full bg-slate-950 border-2 border-blue-500 group-hover:bg-blue-500 transition-colors"></div>
                                                    <div className="flex justify-between items-baseline gap-2">
                                                        <span className="text-[10px] font-black text-blue-400 uppercase tracking-wider">{slot.time} • {slot.estimatedDuration || "2 Hours"}</span>
                                                        {slot.entryFee && (
                                                            <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                                                                {slot.entryFee}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="flex justify-between items-start gap-2">
                                                        <h4 className="font-extrabold text-slate-100 text-sm">{placeName}</h4>
                                                        <a
                                                            href={mapsUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="shrink-0 px-2.5 py-1 bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white rounded-lg text-[10px] font-black border border-blue-500/30 transition-colors"
                                                        >
                                                            Google Maps 🗺️
                                                        </a>
                                                    </div>
                                                    <p className="text-slate-400 text-[11px] font-medium leading-relaxed">{slot.description}</p>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {/* Real Attraction Cards Covered Today */}
                                    {day.attractions && day.attractions.length > 0 && (
                                        <div className="pt-3 border-t border-slate-800 space-y-3">
                                            <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-wider">
                                                📍 Verified Attractions Covered Today
                                            </h4>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                {day.attractions.map((attr, ai) => {
                                                    const attrName = typeof attr === "string" ? attr : attr?.name;
                                                    if (!attrName) return null;
                                                    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(attrName + " " + activeItinerary.destination)}`;
                                                    return (
                                                        <div key={ai} className="p-4 bg-slate-950/80 border border-slate-800/80 rounded-2xl space-y-2 flex flex-col justify-between">
                                                            <div className="space-y-1">
                                                                <div className="flex justify-between items-start gap-2">
                                                                    <h5 className="font-extrabold text-white text-xs break-words">{attrName}</h5>
                                                                    <span className="text-[9px] font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full border border-blue-500/20 shrink-0">
                                                                        Must Visit
                                                                    </span>
                                                                </div>
                                                                <p className="text-[11px] text-slate-400 break-words">
                                                                    {typeof attr === "object" ? attr.description : `Top rated landmark in ${activeItinerary.destination}`}
                                                                </p>
                                                            </div>
                                                            <div className="flex justify-between items-center pt-2 border-t border-slate-800/60">
                                                                <span className="text-[10px] font-bold text-slate-400">
                                                                    {typeof attr === "object" && attr.entryFee ? attr.entryFee : "Free Entry"}
                                                                </span>
                                                                <a
                                                                    href={mapsUrl}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="px-3 py-1 bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white rounded-lg text-[10px] font-black border border-blue-500/30 transition-colors flex items-center gap-1"
                                                                >
                                                                    Open Maps 🗺️
                                                                </a>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ));
                        })()}
                        </div>
                    )}

                </div>
{showRightDrawer && activeItinerary && (
                    <div className="w-full lg:w-[22%] bg-slate-900 border border-slate-800 rounded-3xl flex flex-col shrink-0 animate-slide-left z-20 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-slate-800 shadow-xl">
                        
                        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                            <div>
                                <span className="text-[10px] font-black uppercase text-blue-400 tracking-wider">Trip Details & Master Hub</span>
                                <h3 className="text-base font-black text-white mt-0.5 break-words">
                                    {sourceLocation || "Origin"} ➔ {activeItinerary.destination}
                                </h3>
                            </div>
                            <button
                                onClick={() => setShowRightDrawer(false)}
                                className="text-slate-400 hover:text-white text-sm font-bold"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Top Plan Switcher Segmented Control (Budget, Standard, Luxury) */}
                        <div className="space-y-1.5">
                            <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider">Active Plan Tier</span>
                            <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
                                {[
                                    { id: "Low", label: "💚 Budget", key: "budget" },
                                    { id: "Medium", label: "💙 Standard", key: "standard" },
                                    { id: "Luxury", label: "💎 Luxury", key: "luxury" }
                                ].map((tier) => (
                                    <button
                                        key={tier.id}
                                        onClick={() => setBudgetTier(tier.id)}
                                        className={`py-1.5 rounded-lg text-[10px] font-black transition-all text-center ${
                                            budgetTier === tier.id
                                                ? tier.id === "Low" ? "bg-emerald-600 text-white shadow-xs" : tier.id === "Luxury" ? "bg-purple-600 text-white shadow-xs" : "bg-blue-600 text-white shadow-xs"
                                                : "text-slate-400 hover:text-slate-200"
                                        }`}
                                    >
                                        {tier.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Drawer Navigation Tabs */}
                        <div className="flex gap-1 overflow-x-auto scrollbar-none bg-slate-950 p-1 rounded-xl border border-slate-800">
                            {[
                                { id: "hotels", label: "🏨 Hotels" },
                                { id: "flights", label: "🚍 Transports" },
                                { id: "expenses", label: "💵 Expenses" },
                                { id: "documents", label: "🎒 Documents" },
                                { id: "map", label: "📍 Map" },
                                { id: "notes", label: "📝 Notes" }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setDrawerTab(tab.id)}
                                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all shrink-0 ${
                                        drawerTab === tab.id
                                            ? "bg-blue-600 text-white shadow-xs"
                                            : "text-slate-400 hover:text-slate-200"
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Drawer Tab 1: Hotels */}
                        {drawerTab === "hotels" && (
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <h4 className="text-xs font-black text-teal-400 uppercase tracking-wider">
                                        {budgetTier === "Low" ? "💚 Budget Stays & Hostels" : budgetTier === "Luxury" ? "💎 5-Star Heritage Luxury Hotels" : "💙 Standard 4-Star Stays"}
                                    </h4>
                                    <span className="text-[9px] text-slate-400 font-bold bg-slate-900 px-2 py-0.5 rounded-md border border-slate-800">
                                    </span>
                                </div>
                                
                                <div className="space-y-3">
                                    {(() => {
                                        const activePlanKey = budgetTier === "Low" ? "budget" : budgetTier === "Luxury" ? "luxury" : "standard";
                                        const currentPlan = activeItinerary.threeTierPlans?.[activePlanKey] || activeItinerary;
                                        const hotelsList = currentPlan.hotelRecommendations || activeItinerary.hotelRecommendations || [];
                                        if (hotelsList.length === 0) {
                                            return (
                                                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-center text-xs text-slate-400">
                                                    No hotel options available.
                                                </div>
                                            );
                                        }
                                        return hotelsList.map((hotel, idx) => {
                                            const bookingUrl = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(hotel.name + " " + activeItinerary.destination)}`;
                                            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hotel.name + " " + activeItinerary.destination)}`;
                                            return (
                                                <div key={idx} className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                                                    <div className="flex gap-3 items-center">
                                                        <img src={hotel.photo || activeItinerary.imageUrl || "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80"} alt={hotel.name} className="w-16 h-16 object-cover rounded-xl shrink-0" />
                                                        <div className="min-w-0 flex-1 space-y-1">
                                                            <h5 className="font-extrabold text-white text-xs break-words">{hotel.name}</h5>
                                                            <p className="text-[10px] text-slate-400 break-words">{hotel.address || hotel.type || `${activeItinerary.destination} Hotel`}</p>
                                                            <div className="flex justify-between items-center text-[10px] font-bold">
                                                                <span className="text-amber-400">⭐ {hotel.rating || 4.8}</span>
                                                                <span className="text-emerald-400">{hotel.price || "₹4,500/night"}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="pt-2 border-t border-slate-900 flex gap-2">
                                                        <a
                                                            href={bookingUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="flex-1 py-1.5 bg-blue-600/30 hover:bg-blue-600 text-blue-300 hover:text-white border border-blue-500/40 rounded-xl text-[10px] font-bold text-center transition-all"
                                                        >
                                                            Book Stay 🛎️
                                                        </a>
                                                        <a
                                                            href={mapsUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="flex-1 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-xl text-[10px] font-bold text-center transition-all"
                                                        >
                                                            Google Maps 🗺️
                                                        </a>
                                                    </div>
                                                </div>
                                            );
                                        });
                                    })()}
                                </div>
                            </div>
                        )}

                        {/* Drawer Tab 2: Transports (Multi-Modal: Flight, Train, Bus, Car) */}
                        {drawerTab === "flights" && (
                            <div className="space-y-4">
                                <h4 className="text-xs font-black text-blue-400 uppercase tracking-wider flex items-center justify-between">
                                    <span>Available Travel Options</span>
                                    <span className="text-[9px] text-slate-400 font-normal">Real Infrastructure</span>
                                </h4>

                                {/* 4 Transport Mode Sub-Tabs */}
                                <div className="grid grid-cols-4 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
                                    {[
                                        { id: "flight", label: "✈️ Flight" },
                                        { id: "train", label: "🚆 Train" },
                                        { id: "bus", label: "🚌 Bus" },
                                        { id: "car", label: "🚗 Car" }
                                    ].map((t) => (
                                        <button
                                            key={t.id}
                                            onClick={() => setTransportSubTab(t.id)}
                                            className={`py-1.5 rounded-lg text-[9px] font-black transition-all text-center ${
                                                transportSubTab === t.id
                                                    ? "bg-blue-600 text-white shadow-xs"
                                                    : "text-slate-400 hover:text-slate-200"
                                            }`}
                                        >
                                            {t.label}
                                        </button>
                                    ))}
                                </div>

                                {/* Selected Transport Details Card */}
                                                                {(() => {
                                    const fallbackTransports = getMultiModalTransports(
                                        sourceLocation || "Ahmedabad",
                                        activeItinerary?.destination || "Destination",
                                        activeItinerary?.distanceKm || 500
                                     );

                                     const activePlanKey = budgetTier === "Low" ? "budget" : budgetTier === "Luxury" ? "luxury" : "standard";
                                     const currentPlan = activeItinerary.threeTierPlans?.[activePlanKey] || activeItinerary;
                                     const transports = currentPlan.multiModalTransports || activeItinerary?.multiModalTransports || fallbackTransports.transports;
                                    const item = transports[transportSubTab] || transports.flight;

                                    if (!item) {
                                        return (
                                            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-center text-xs text-slate-400 space-y-1">
                                                <p>No transport information available for this mode.</p>
                                            </div>
                                        );
                                    }

                                    const originName = sourceLocation || "Origin";
                                    const destName = activeItinerary?.destination || "Destination";
                                    const googleNavUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(originName)}&destination=${encodeURIComponent(destName)}`;
                                    const hubMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((item.nearestAirport || item.nearestStation || item.busStand || destName) + " " + destName)}`;

                                    // Render Unavailable Direct Flight Notice Card (e.g. Kathlal -> Udaipur, Saputara -> Udaipur)
                                    if (item.isAvailable === false) {
                                        return (
                                            <div className="p-4 bg-slate-950 rounded-2xl border border-rose-500/30 space-y-3.5 text-xs shadow-inner w-full min-w-0 max-w-full overflow-hidden">
                                                <div className="flex justify-between items-start border-b border-slate-800 pb-2.5 gap-2 w-full min-w-0">
                                                    <div className="min-w-0 flex-1">
                                                        <span className="text-xs font-black text-rose-400 flex items-center gap-1.5 uppercase break-words" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>
                                                            🚫 Direct Flight Unavailable
                                                        </span>
                                                        <p className="text-[10px] text-slate-400 mt-0.5 font-semibold break-words leading-tight" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>
                                                            {originName} ➔ {destName}
                                                        </p>
                                                    </div>
                                                    <span className="px-2 py-0.5 bg-rose-950/60 border border-rose-500/40 text-rose-300 text-[9px] font-black rounded-lg shrink-0">
                                                        No Airport
                                                    </span>
                                                </div>

                                                <div className="p-3 bg-rose-950/30 border border-rose-500/20 rounded-xl space-y-1.5 text-[11px] w-full min-w-0">
                                                    <p className="text-white font-bold break-words leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>{item.notice}</p>
                                                    <p className="text-slate-300 text-[10px] break-words leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>{item.recommendation || `Use Train, Bus, or Car transport for this route.`}</p>
                                                </div>

                                                <div className="space-y-2 text-xs text-slate-300 w-full min-w-0">
                                                    <div className="flex justify-between items-start gap-3 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[110px] sm:min-w-[130px] leading-snug">✈️ Departure Airport:</span>
                                                        <span className="text-amber-300 font-extrabold text-[11px] text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>
                                                            {item.nearestAirport}
                                                        </span>
                                                    </div>

                                                    <div className="flex justify-between items-start gap-3 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[110px] sm:min-w-[130px] leading-snug">🛬 Destination Hub:</span>
                                                        <span className="text-slate-200 font-bold text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>
                                                            {item.destAirportName || "Regional Airport"}
                                                        </span>
                                                    </div>

                                                    <div className="flex justify-between items-start gap-3 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[110px] sm:min-w-[130px] leading-snug">🚕 Road Transfer:</span>
                                                        <span className="text-blue-300 font-semibold text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>{item.transferDetails}</span>
                                                    </div>
                                                </div>

                                                <div className="pt-2 flex flex-wrap sm:flex-nowrap gap-2 w-full min-w-0">
                                                    <button
                                                        onClick={() => setTransportSubTab("train")}
                                                        className="flex-1 min-w-[120px] py-2 bg-blue-600 hover:bg-blue-500 text-white font-black text-[10px] text-center rounded-xl transition-all flex items-center justify-center gap-1 shadow-md break-words"
                                                    >
                                                        View Train Route 🚆
                                                    </button>
                                                    <button
                                                        onClick={() => setTransportSubTab("car")}
                                                        className="flex-1 min-w-[100px] py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-[10px] text-center rounded-xl transition-all flex items-center justify-center gap-1 border border-slate-700 break-words"
                                                    >
                                                        View Car Route 🚗
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    }

                                    return (
                                        <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3.5 text-xs shadow-inner w-full min-w-0 max-w-full overflow-hidden">
                                            
                                            {/* Header: Mode, Duration & Fare */}
                                            <div className="flex justify-between items-start border-b border-slate-800 pb-3 gap-3 w-full min-w-0">
                                                <div className="min-w-0 flex-1">
                                                    <span className="text-sm font-extrabold text-white flex items-center gap-1.5 break-words" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>
                                                        {item.icon} {item.mode} Journey
                                                    </span>
                                                    <p className="text-[10px] text-slate-400 mt-0.5 font-semibold break-words leading-tight" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>
                                                        {originName} ➔ {destName}
                                                    </p>
                                                </div>
                                                <div className="text-right shrink-0 min-w-0 max-w-[45%]">
                                                    <span className="text-sm font-black text-emerald-400 block">{item.duration}</span>
                                                    <span className="text-[10px] font-bold text-amber-400 block break-words leading-tight" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>{item.fareRange}</span>
                                                </div>
                                            </div>

                                            {/* Mountain Warning Banner (if present) */}
                                            {item.mountainWarning && (
                                                <div className="p-2.5 bg-amber-950/40 border border-amber-500/30 rounded-xl text-[10px] text-amber-300 font-medium break-words leading-snug w-full min-w-0" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>
                                                    {item.mountainWarning}
                                                </div>
                                            )}

                                            {/* 1. TRAIN CARD */}
                                            {transportSubTab === "train" && (
                                                <div className="space-y-2 text-xs text-slate-200 w-full min-w-0">
                                                    <div className="flex justify-between items-start bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 gap-3 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[100px] sm:min-w-[120px] leading-snug">From (Station):</span>
                                                        <span className="text-white font-extrabold text-[11px] text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>
                                                            {item.nearestStation || "Nearest Station"} {item.stationCode ? `(${item.stationCode})` : ""}
                                                        </span>
                                                    </div>

                                                    <div className="flex justify-between items-start bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 gap-3 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[100px] sm:min-w-[120px] leading-snug">To (Station):</span>
                                                        <span className="text-amber-300 font-extrabold text-[11px] text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>
                                                            {item.destStationName || "Destination Station"} {item.destStationCode ? `(${item.destStationCode})` : ""}
                                                        </span>
                                                    </div>

                                                    <div className="flex justify-between items-start bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 gap-3 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[100px] sm:min-w-[120px] leading-snug">Journey Time:</span>
                                                        <span className="text-emerald-400 font-black text-[11px] text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>≈ {item.duration}</span>
                                                    </div>

                                                    <div className="flex justify-between items-start bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 gap-3 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[100px] sm:min-w-[120px] leading-snug">Approx Fare:</span>
                                                        <span className="text-amber-400 font-black text-[11px] text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>{item.fareRange}</span>
                                                    </div>

                                                    {/* Road Transfers */}
                                                    <div className="p-2.5 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1.5 text-[11px] w-full min-w-0">
                                                        <span className="text-[9px] font-black uppercase text-blue-400 tracking-wider block border-b border-slate-800/80 pb-1">
                                                            🚕 Road Transfer Access
                                                        </span>
                                                        <div className="flex justify-between items-start text-slate-300 text-[10px] gap-2 w-full min-w-0">
                                                            <span className="font-semibold shrink-0 min-w-[100px] sm:min-w-[120px] leading-snug">{originName} ➔ Station:</span>
                                                            <span className="text-blue-300 font-bold text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>{item.multiLegSteps?.[0]?.distance || "22 km"} • {item.multiLegSteps?.[0]?.duration || "30 min"}</span>
                                                        </div>
                                                        <div className="flex justify-between items-start text-slate-300 text-[10px] gap-2 w-full min-w-0">
                                                            <span className="font-semibold shrink-0 min-w-[100px] sm:min-w-[120px] leading-snug">Station ➔ Hotel:</span>
                                                            <span className="text-blue-300 font-bold text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>{item.multiLegSteps?.[2]?.distance || "2.5 km"} • {item.multiLegSteps?.[2]?.duration || "10 min"}</span>
                                                        </div>
                                                    </div>

                                                    <p className="text-[10px] text-slate-400 italic text-center pt-0.5">Several trains available daily</p>
                                                </div>
                                            )}

                                            {/* 2. FLIGHT CARD */}
                                            {transportSubTab === "flight" && (
                                                <div className="space-y-2 text-xs text-slate-200 w-full min-w-0">
                                                    <div className="flex justify-between items-start bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 gap-3 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[110px] sm:min-w-[130px] leading-snug">Departure Airport:</span>
                                                        <span className="text-white font-extrabold text-[11px] text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>
                                                            {item.nearestAirport || "Departure Airport"} {item.airportCode ? `(${item.airportCode})` : ""}
                                                        </span>
                                                    </div>

                                                    <div className="flex justify-between items-start bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 gap-3 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[110px] sm:min-w-[130px] leading-snug">Arrival Airport:</span>
                                                        <span className="text-amber-300 font-extrabold text-[11px] text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>
                                                            {item.destAirportName || "Arrival Airport"} {item.destAirportCode ? `(${item.destAirportCode})` : ""}
                                                        </span>
                                                    </div>

                                                    <div className="flex justify-between items-start bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 gap-3 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[110px] sm:min-w-[130px] leading-snug">Flight Time:</span>
                                                        <span className="text-emerald-400 font-black text-[11px] text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>≈ {item.duration}</span>
                                                    </div>

                                                    <div className="flex justify-between items-start bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 gap-3 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[110px] sm:min-w-[130px] leading-snug">Fare:</span>
                                                        <span className="text-amber-400 font-black text-[11px] text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>{item.fareRange}</span>
                                                    </div>

                                                    {/* Road Transfers */}
                                                    <div className="p-2.5 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1.5 text-[11px] w-full min-w-0">
                                                        <span className="text-[9px] font-black uppercase text-blue-400 tracking-wider block border-b border-slate-800/80 pb-1">
                                                            🚕 Road Transfer Access
                                                        </span>
                                                        <div className="flex justify-between items-start text-slate-300 text-[10px] gap-2 w-full min-w-0">
                                                            <span className="font-semibold shrink-0 min-w-[100px] sm:min-w-[120px] leading-snug">{originName} ➔ Airport:</span>
                                                            <span className="text-blue-300 font-bold text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>{item.multiLegSteps?.[0]?.distance || "68 km"} • {item.multiLegSteps?.[0]?.duration || "1 hr 20 min"}</span>
                                                        </div>
                                                        <div className="flex justify-between items-start text-slate-300 text-[10px] gap-2 w-full min-w-0">
                                                            <span className="font-semibold shrink-0 min-w-[100px] sm:min-w-[120px] leading-snug">Airport ➔ Hotel:</span>
                                                            <span className="text-blue-300 font-bold text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>{item.multiLegSteps?.[2]?.duration || "25 min"}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {/* 3. BUS CARD */}
                                            {transportSubTab === "bus" && (
                                                <div className="space-y-2 text-xs text-slate-200 w-full min-w-0">
                                                    <div className="flex justify-between items-start bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 gap-3 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[100px] sm:min-w-[120px] leading-snug">Departure Stand:</span>
                                                        <span className="text-white font-extrabold text-[11px] text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>
                                                            {originName} Bus Stand
                                                        </span>
                                                    </div>

                                                    <div className="flex justify-between items-start bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 gap-3 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[100px] sm:min-w-[120px] leading-snug">Arrival Stand:</span>
                                                        <span className="text-amber-300 font-extrabold text-[11px] text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>
                                                            {item.busStand || `${destName} Central Bus Stand`}
                                                        </span>
                                                    </div>

                                                    <div className="flex justify-between items-start bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 gap-3 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[100px] sm:min-w-[120px] leading-snug">Travel Time:</span>
                                                        <span className="text-emerald-400 font-black text-[11px] text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>≈ {item.duration}</span>
                                                    </div>

                                                    <div className="flex justify-between items-start bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 gap-3 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[100px] sm:min-w-[120px] leading-snug">Fare:</span>
                                                        <span className="text-amber-400 font-black text-[11px] text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>{item.fareRange}</span>
                                                    </div>
                                                </div>
                                            )}

                                            {/* 4. CAR CARD */}
                                            {transportSubTab === "car" && (
                                                <div className="space-y-2 text-xs text-slate-200 w-full min-w-0">
                                                    {item.routeDetails && (
                                                        <div className="flex justify-between items-start bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 gap-3 w-full min-w-0">
                                                            <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[100px] sm:min-w-[120px] leading-snug">Highway / Route:</span>
                                                            <span className="text-amber-300 font-extrabold text-[11px] text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>
                                                                {item.routeDetails}
                                                            </span>
                                                        </div>
                                                    )}

                                                    <div className="flex justify-between items-start bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 gap-3 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[100px] sm:min-w-[120px] leading-snug">Driving Distance:</span>
                                                        <span className="text-white font-extrabold text-[11px] text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>
                                                            {activeItinerary?.distanceKm ? `${activeItinerary.distanceKm} km` : item.routeDetails || "260 km"}
                                                        </span>
                                                    </div>

                                                    <div className="flex justify-between items-start bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 gap-3 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[100px] sm:min-w-[120px] leading-snug">Driving Time:</span>
                                                        <span className="text-emerald-400 font-black text-[11px] text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>≈ {item.duration}</span>
                                                    </div>

                                                    <div className="flex justify-between items-start bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 gap-3 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[100px] sm:min-w-[120px] leading-snug">Est. Fuel Cost:</span>
                                                        <span className="text-amber-400 font-black text-[11px] text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>₹{Math.round((activeItinerary?.distanceKm || 260) * 5.5).toLocaleString()}</span>
                                                    </div>

                                                    <div className="flex justify-between items-start bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 gap-3 w-full min-w-0">
                                                        <span className="text-slate-400 font-semibold text-[11px] shrink-0 min-w-[100px] sm:min-w-[120px] leading-snug">Toll Estimate:</span>
                                                        <span className="text-amber-300 font-black text-[11px] text-right break-words flex-1 min-w-0 leading-snug" style={{ wordBreak: "break-word", overflowWrap: "anywhere", whiteSpace: "normal" }}>₹{Math.round((activeItinerary?.distanceKm || 260) * 1.35).toLocaleString()}</span>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Navigation Buttons */}
                                            <div className="pt-2 flex flex-wrap sm:flex-nowrap gap-2 w-full min-w-0">
                                                <a
                                                    href={googleNavUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1 min-w-[120px] py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-black text-[10px] text-center rounded-xl transition-all flex items-center justify-center gap-1 shadow-md break-words"
                                                >
                                                    Google Navigation 🗺️
                                                </a>
                                                <a
                                                    href={hubMapUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1 min-w-[100px] py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-[10px] text-center rounded-xl transition-all flex items-center justify-center gap-1 border border-slate-700 break-words"
                                                >
                                                    Hub Map 📍
                                                </a>
                                            </div>

                                        </div>
                                    );
                                })()}
                            </div>
                        )}

                        {/* Drawer Tab 3: Expenses */}
                        {drawerTab === "expenses" && (
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <h4 className="text-xs font-black text-emerald-400 uppercase tracking-wider">Itemized Budget Breakdown</h4>
                                    <span className="text-[9px] font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-md border border-blue-500/20 uppercase">
                                        {transportSubTab} Mode • {budgetTier} Tier
                                    </span>
                                </div>

                                {(() => {
                                    const activePlanKey = budgetTier === "Low" ? "budget" : budgetTier === "Luxury" ? "luxury" : "standard";
                                    const planData = activeItinerary.threeTierPlans?.[activePlanKey] || {};
                                    const breakdown = planData.breakdown || activeItinerary.budgetBreakdown || {};

                                    const transportExpenses = getTransportItemizedExpenses(
                                        transportSubTab,
                                        activeItinerary.distanceKm || 500,
                                        activeItinerary.travelersCount || 1,
                                        budgetTier
                                    );

                                    let otherExpensesTotal = 0;
                                    Object.entries(breakdown).forEach(([k, val]) => {
                                        if (k !== "flights" && k !== "transit") {
                                            otherExpensesTotal += (val.cost || 0);
                                        }
                                    });

                                    const liveTotal = otherExpensesTotal + transportExpenses.totalCost;

                                    return (
                                        <div className="space-y-3">
                                            {/* Live Total Budget Summary Banner */}
                                            <div className="p-3 bg-emerald-950/40 border border-emerald-500/30 rounded-2xl flex justify-between items-center shadow-inner">
                                                <div>
                                                    <span className="text-[9px] font-black uppercase text-emerald-400 tracking-wider">Total Estimated Trip Budget</span>
                                                    <div className="text-base font-black text-white">₹{liveTotal.toLocaleString('en-IN')}</div>
                                                </div>
                                                <div className="text-right">
                                                    <span className="text-[9px] font-bold text-slate-400 block">Per Person</span>
                                                    <span className="text-xs font-extrabold text-emerald-300">
                                                        ₹{Math.round(liveTotal / (activeItinerary.travelersCount || 1)).toLocaleString('en-IN')}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Mode Specific Transport Expenses */}
                                            <div className="p-3 bg-blue-950/40 border border-blue-500/30 rounded-2xl space-y-2">
                                                <div className="flex justify-between items-center border-b border-blue-500/20 pb-1.5">
                                                    <span className="text-[10px] font-black uppercase text-blue-300">
                                                        🚍 {transportExpenses.mode} Expense Details
                                                    </span>
                                                    <span className="text-xs font-black text-blue-400">{transportExpenses.totalCostFormatted}</span>
                                                </div>
                                                <div className="space-y-1.5">
                                                    {transportExpenses.items.map((sub, sIdx) => (
                                                        <div key={sIdx} className="flex justify-between items-center text-[10px]">
                                                            <span className="text-slate-300 font-semibold">{sub.label}</span>
                                                            <span className="text-white font-extrabold">{sub.costFormatted}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Other Itemized Expenses (Hotels, Dining, Tickets, etc.) */}
                                            <div className="space-y-2 text-xs">
                                                {Object.entries(breakdown).map(([key, item]) => {
                                                    if (key === "flights" || key === "transit") return null;
                                                    return (
                                                        <div key={key} className="flex justify-between items-center p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                                                            <span className="text-[10px] font-bold text-slate-300">{item.label}</span>
                                                            <span className="text-xs font-black text-amber-400">{item.costFormatted}</span>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    );
                                })()}
                            </div>
                        )}

                        {/* Drawer Tab 4: Documents & Checklist */}
                        {drawerTab === "documents" && (
                            <div className="space-y-4">
                                <h4 className="text-xs font-black text-purple-400 uppercase tracking-wider">Pre-Trip Packing & Documents</h4>
                                <div className="space-y-2">
                                    {customChecklist.map((item, idx) => (
                                        <label key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-200 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={item.checked}
                                                onChange={() => {
                                                    const copy = [...customChecklist];
                                                    copy[idx].checked = !copy[idx].checked;
                                                    setCustomChecklist(copy);
                                                }}
                                                className="rounded bg-slate-950 border-slate-800 text-blue-600"
                                            />
                                            <span className={item.checked ? "line-through text-slate-500" : "text-white"}>{item.text}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Drawer Tab 5: Map */}
                        {drawerTab === "map" && (
                            <div className="space-y-4">
                                <h4 className="text-xs font-black text-blue-400 uppercase tracking-wider">Interactive Route Map</h4>
                                <div ref={mapRef} className="w-full h-64 rounded-2xl overflow-hidden border border-slate-800"></div>
                            </div>
                        )}

                        {/* Drawer Tab 6: Saved Notes */}
                        {drawerTab === "notes" && (
                            <div className="space-y-4">
                                <h4 className="text-xs font-black text-amber-400 uppercase tracking-wider">Personal Trip Notes</h4>
                                <textarea
                                    rows="6"
                                    value={savedNotes}
                                    onChange={(e) => setSavedNotes(e.target.value)}
                                    placeholder="Type custom notes, emergency contacts, or flight confirmation numbers..."
                                    className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
                                />
                            </div>
                        )}

                    </div>
                )}

            </div>
        </div>
    );
};

export default AIPlanner;

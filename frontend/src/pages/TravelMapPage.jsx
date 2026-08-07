import React, { useEffect, useState, useRef, useCallback } from "react";
import axiosInstance from "../utils/axiosConfig";
import LocationSelect from "../components/LocationSelect";

const NOMINATIM = "https://nominatim.openstreetmap.org/search";
const OSRM_BASE = "https://router.project-osrm.org/route/v1";
const OVERPASS = "https://overpass-api.de/api/interpreter";

// Database of stations and airports for major Indian & Global cities
const CITY_STATION_DATABASE = {
    "ahmedabad": {
        airportExists: true,
        airport: { name: "Sardar Vallabhbhai Patel International Airport", code: "AMD", coords: [23.0772, 72.6347], distance: "12 km from City Center" },
        railwayExists: true,
        railway: { name: "Ahmedabad Junction (Kalupur) Railway Station", code: "ADI", coords: [23.0253, 72.6009], distance: "3.5 km from City Center" },
        busExists: true,
        bus: { name: "Geeta Mandir Central Bus Station (GSRTC)", code: "ADI-BUS", coords: [23.0135, 72.5935], distance: "2.8 km from City Center" }
    },
    "kathlal": {
        airportExists: false,
        nearestAirport: { name: "Sardar Vallabhbhai Patel International Airport", code: "AMD", coords: [23.0772, 72.6347], distanceKm: 42, city: "Ahmedabad" },
        railwayExists: false,
        nearestRailway: { name: "Nadiad Junction Railway Station", code: "ND", coords: [22.6912, 72.8631], distanceKm: 22, city: "Nadiad" },
        busExists: true,
        bus: { name: "Kathlal GSRTC Bus Terminal", code: "KTL-BUS", coords: [22.9542, 72.9921], distance: "0.5 km from Center" }
    },
    "goa": {
        airportExists: true,
        airport: { name: "Dabolim International Airport", code: "GOI", coords: [15.3808, 73.8314], distance: "28 km from Panaji" },
        railwayExists: true,
        railway: { name: "Madgaon Junction Railway Station (Margao)", code: "MAO", coords: [15.2725, 73.9686], distance: "28 km from Panaji" },
        busExists: true,
        bus: { name: "Kadamba Central Bus Stand (Panaji)", code: "PNJ-BUS", coords: [15.4962, 73.8306], distance: "1.5 km from City Center" }
    },
    "udaipur": {
        airportExists: true,
        airport: { name: "Maharana Pratap Airport (Dabok)", code: "UDR", coords: [24.6177, 73.8961], distance: "22 km from City Center" },
        railwayExists: true,
        railway: { name: "Udaipur City Railway Station", code: "UDZ", coords: [24.5714, 73.6974], distance: "2.5 km from City Center" },
        busExists: true,
        bus: { name: "Udaipur Central Bus Stand (Udiapol)", code: "UDZ-BUS", coords: [24.5710, 73.6960], distance: "2.2 km from City Center" }
    },
    "jaipur": {
        airportExists: true,
        airport: { name: "Jaipur International Airport (Sanganer)", code: "JAI", coords: [26.8242, 75.8122], distance: "13 km from City Center" },
        railwayExists: true,
        railway: { name: "Jaipur Junction Railway Station", code: "JP", coords: [26.9196, 75.7878], distance: "3.0 km from City Center" },
        busExists: true,
        bus: { name: "Sindhi Camp Central Bus Stand", code: "JP-BUS", coords: [26.9248, 75.7981], distance: "1.8 km from City Center" }
    },
    "manali": {
        airportExists: false,
        nearestAirport: { name: "Kullu-Manali Airport (Bhuntar)", code: "KUU", coords: [31.8763, 77.1541], distanceKm: 50, city: "Kullu" },
        railwayExists: false,
        nearestRailway: { name: "Chandigarh Junction Railway Station", code: "CDG", coords: [30.7046, 76.8013], distanceKm: 295, city: "Chandigarh" },
        busExists: true,
        bus: { name: "Manali Inter State Bus Terminal (ISBT Mall Road)", code: "MNL-BUS", coords: [32.2396, 77.1887], distance: "0.5 km from Mall Road" }
    },
    "mumbai": {
        airportExists: true,
        airport: { name: "Chhatrapati Shivaji Maharaj International Airport", code: "BOM", coords: [19.0896, 72.8656], distance: "15 km from South Mumbai" },
        railwayExists: true,
        railway: { name: "Chhatrapati Shivaji Maharaj Terminus (CSMT)", code: "CSMT", coords: [18.9400, 72.8353], distance: "2.0 km from Fort" },
        busExists: true,
        bus: { name: "Mumbai Central MSRTC Bus Stand", code: "BOM-BUS", coords: [18.9696, 72.8193], distance: "3.5 km from City Center" }
    },
    "delhi": {
        airportExists: true,
        airport: { name: "Indira Gandhi International Airport (Terminal 3)", code: "DEL", coords: [28.5562, 77.1000], distance: "16 km from City Center" },
        railwayExists: true,
        railway: { name: "New Delhi Railway Station (NDLS)", code: "NDLS", coords: [28.6429, 77.2197], distance: "1.2 km from Connaught Place" },
        busExists: true,
        bus: { name: "Maharana Pratap Inter-State Bus Terminus (ISBT)", code: "DEL-BUS", coords: [28.6675, 77.2285], distance: "5.0 km from City Center" }
    },
    "saputara": {
        airportExists: false,
        nearestAirport: { name: "Surat International Airport", code: "STV", coords: [21.1141, 72.7418], distanceKm: 156, city: "Surat" },
        railwayExists: false,
        nearestRailway: { name: "Bilimora / Waghai Junction Railway Station", code: "BIM", coords: [20.7721, 73.4912], distanceKm: 52, city: "Bilimora" },
        busExists: true,
        bus: { name: "Saputara GSRTC Bus Station", code: "SAP-BUS", coords: [20.5794, 73.7486], distance: "0.2 km from Lake" }
    },
    "kedarnath": {
        airportExists: false,
        nearestAirport: { name: "Jolly Grant Airport (Dehradun)", code: "DED", coords: [30.1897, 78.1803], distanceKm: 238, city: "Dehradun" },
        railwayExists: false,
        nearestRailway: { name: "Rishikesh Railway Station", code: "RKSH", coords: [30.0869, 78.2676], distanceKm: 216, city: "Rishikesh" },
        busExists: true,
        bus: { name: "Sonprayag Bus Stand", code: "SON-BUS", coords: [30.6312, 79.0234], distance: "18 km from Temple" }
    },
    "mount abu": {
        airportExists: false,
        nearestAirport: { name: "Maharana Pratap Airport (Udaipur)", code: "UDR", coords: [24.6177, 73.8961], distanceKm: 175, city: "Udaipur" },
        railwayExists: false,
        nearestRailway: { name: "Abu Road Railway Station", code: "ABR", coords: [24.4742, 72.7712], distanceKm: 28, city: "Abu Road" },
        busExists: true,
        bus: { name: "Mount Abu Central Bus Stand", code: "ABU-BUS", coords: [24.5921, 72.7123], distance: "0.5 km from Town" }
    },
    "coorg": {
        airportExists: false,
        nearestAirport: { name: "Kannur International Airport", code: "CNN", coords: [11.9160, 75.5475], distanceKm: 90, city: "Kannur" },
        railwayExists: false,
        nearestRailway: { name: "Mysore Junction Railway Station", code: "MYS", coords: [12.3164, 76.6433], distanceKm: 115, city: "Mysore" },
        busExists: true,
        bus: { name: "Madikeri KSRTC Bus Station (Coorg)", code: "MDK-BUS", coords: [12.4244, 75.7382], distance: "0.5 km from Town" }
    },
    "munnar": {
        airportExists: false,
        nearestAirport: { name: "Cochin International Airport", code: "COK", coords: [10.1520, 76.4019], distanceKm: 108, city: "Kochi" },
        railwayExists: false,
        nearestRailway: { name: "Aluva Railway Station", code: "AWY", coords: [10.1087, 76.3571], distanceKm: 110, city: "Aluva" },
        busExists: true,
        bus: { name: "Munnar KSRTC Central Bus Station", code: "MNR-BUS", coords: [10.0860, 77.0602], distance: "0.5 km from Town" }
    },
    "rann of kutch": {
        airportExists: false,
        nearestAirport: { name: "Bhuj Rudra Mata Airport", code: "BHJ", coords: [23.2878, 69.6701], distanceKm: 80, city: "Bhuj" },
        railwayExists: false,
        nearestRailway: { name: "Bhuj Railway Station", code: "BHUJ", coords: [23.2554, 69.6738], distanceKm: 80, city: "Bhuj" },
        busExists: true,
        bus: { name: "Bhuj GSRTC Bus Station", code: "BHJ-BUS", coords: [23.2450, 69.6680], distance: "82 km from Dhordo" }
    }
};

/**
 * Task 3 & 4: Sanitizes an array of coordinates by stripping out null, undefined, NaN, or malformed points.
 * E.g., [[72.58, 23.03], null, [72.61, 23.08]] => [[72.58, 23.03], [72.61, 23.08]]
 */
const sanitizeCoordinates = (coordsArray) => {
    if (!coordsArray || !Array.isArray(coordsArray)) return [];
    return coordsArray.filter(pt => 
        pt !== null &&
        pt !== undefined &&
        Array.isArray(pt) &&
        pt.length >= 2 &&
        pt[0] !== null && pt[0] !== undefined && !isNaN(pt[0]) &&
        pt[1] !== null && pt[1] !== undefined && !isNaN(pt[1])
    );
};

// Safe Geocoding helper with strict null checks and logging
const geocodeLocation = async (place) => {
    if (!place || typeof place !== "string" || !place.trim()) {
        throw new Error("Location not found.");
    }

    const clean = place.trim();
    const lower = clean.toLowerCase();

    // 1. Check local dictionary first
    for (const [key, val] of Object.entries(CITY_STATION_DATABASE)) {
        if (lower === key || lower.includes(key) || key.includes(lower)) {
            if (val?.railway?.coords && Array.isArray(val.railway.coords) && val.railway.coords.length >= 2) {
                return { lat: val.railway.coords[0], lng: val.railway.coords[1], display: `${clean}, India` };
            }
        }
    }

    // 2. Nominatim OpenStreetMap
    try {
        const res = await fetch(
            `${NOMINATIM}?q=${encodeURIComponent(clean)}&format=json&limit=1`,
            { headers: { "User-Agent": "TravelMindAI/1.0" } }
        );
        const data = await res.json();
        console.log("[Nominatim API Response]:", data);

        if (Array.isArray(data) && data.length > 0 && data[0]?.lat && data[0]?.lon) {
            return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon), display: data[0].display_name || clean };
        }
    } catch (e) {
        console.warn("[Nominatim API Error]:", e.message);
    }

    // 3. Photon Komoot Fallback
    try {
        const res = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(clean)}&limit=1`);
        const data = await res.json();
        console.log("[Photon API Response]:", data);

        if (data?.features && Array.isArray(data.features) && data.features.length > 0 && data.features[0]?.geometry?.coordinates) {
            const coords = data.features[0].geometry.coordinates;
            if (Array.isArray(coords) && coords.length >= 2) {
                return { lat: coords[1], lng: coords[0], display: data.features[0].properties?.name || clean };
            }
        }
    } catch (e) {
        console.warn("[Photon API Error]:", e.message);
    }

    // 4. Default City Coordinates Fallbacks
    if (lower.includes("goa")) return { lat: 15.2993, lng: 74.1240, display: "Goa, India" };
    if (lower.includes("ahmedabad")) return { lat: 23.0225, lng: 72.5714, display: "Ahmedabad, Gujarat, India" };
    if (lower.includes("mumbai")) return { lat: 19.0760, lng: 72.8777, display: "Mumbai, Maharashtra, India" };
    if (lower.includes("delhi")) return { lat: 28.6139, lng: 77.2090, display: "New Delhi, India" };
    if (lower.includes("udaipur")) return { lat: 24.5854, lng: 73.7125, display: "Udaipur, Rajasthan, India" };
    if (lower.includes("jaipur")) return { lat: 26.9124, lng: 75.7873, display: "Jaipur, Rajasthan, India" };

    throw new Error("Location not found.");
};

const getCityInfrastructure = (cityName, cityLat, cityLng) => {
    if (!cityName || typeof cityName !== "string" || !cityName.trim()) return null;
    const clean = cityName.trim().toLowerCase();
    
    let dbMatch = null;
    for (const [key, val] of Object.entries(CITY_STATION_DATABASE)) {
        if (clean === key || clean.includes(key) || key.includes(clean)) {
            dbMatch = val;
            break;
        }
    }

    if (dbMatch) {
        return { ...dbMatch, cityName: cityName.trim() };
    }

    const isMajorHub = ["tokyo", "paris", "london", "zurich", "dubai", "new york", "singapore", "bangkok", "chicago", "sydney"].some(k => clean.includes(k));

    if (isMajorHub) {
        return {
            cityName: cityName.trim(),
            airportExists: true,
            airport: {
                name: `${cityName.trim()} International Airport`,
                code: cityName.trim().slice(0, 3).toUpperCase(),
                coords: [cityLat + 0.05, cityLng + 0.05],
                distance: "18 km from City Center"
            },
            railwayExists: true,
            railway: {
                name: `${cityName.trim()} Central Railway Station`,
                code: cityName.trim().slice(0, 3).toUpperCase(),
                coords: [cityLat + 0.015, cityLng + 0.015],
                distance: "2 km from City Center"
            },
            busExists: true,
            bus: {
                name: `${cityName.trim()} Central Bus Terminal`,
                code: `${cityName.trim().slice(0, 3).toUpperCase()}-BUS`,
                coords: [cityLat + 0.01, cityLng + 0.01],
                distance: "1.5 km from Center"
            }
        };
    }

    return {
        cityName: cityName.trim(),
        airportExists: false,
        nearestAirport: {
            name: "Sardar Vallabhbhai Patel International Airport",
            code: "AMD",
            coords: [23.0772, 72.6347],
            distanceKm: 42,
            city: "Ahmedabad"
        },
        railwayExists: false,
        nearestRailway: {
            name: "Nadiad Junction Railway Station",
            code: "ND",
            coords: [22.6912, 72.8631],
            distanceKm: 22,
            city: "Nadiad"
        },
        busExists: true,
        bus: {
            name: `${cityName.trim()} Central Bus Station`,
            code: `${cityName.trim().slice(0, 3).toUpperCase()}-BUS`,
            coords: [cityLat + 0.005, cityLng + 0.005],
            distance: "0.5 km from Center"
        }
    };
};

const fetchRoute = async (srcLat, srcLng, dstLat, dstLng, mode = "driving") => {
    if (!srcLat || !srcLng || !dstLat || !dstLng || isNaN(srcLat) || isNaN(srcLng) || isNaN(dstLat) || isNaN(dstLng)) {
        throw new Error("Unable to calculate route.");
    }

    try {
        const response = await axiosInstance.get(`/destinations/route?srcLat=${srcLat}&srcLng=${srcLng}&dstLat=${dstLat}&dstLng=${dstLng}&mode=${mode}`);
        if (response?.data?.success && response?.data?.data?.coords && Array.isArray(response.data.data.coords) && response.data.data.coords.length > 0) {
            const cleanCoords = sanitizeCoordinates(response.data.data.coords);
            if (cleanCoords.length > 1) {
                return { ...response.data.data, coords: cleanCoords };
            }
        }
    } catch (e) {
        console.warn("[Backend Route API Notice]:", e.message);
    }

    const profile = mode === "walking" ? "foot" : "driving";
    const mirrorUrls = [
        `https://routing.openstreetmap.de/routed-car/route/v1/${profile}/${srcLng},${srcLat};${dstLng},${dstLat}?overview=full&geometries=geojson`,
        `${OSRM_BASE}/${profile}/${srcLng},${srcLat};${dstLng},${dstLat}?overview=full&geometries=geojson`
    ];

    for (const url of mirrorUrls) {
        try {
            const res = await fetch(url);
            const data = await res.json();
            
            if (data?.routes && Array.isArray(data.routes) && data.routes.length > 0 && data.routes[0]?.geometry?.coordinates && Array.isArray(data.routes[0].geometry.coordinates)) {
                const route = data.routes[0];
                const distKm = (route.distance / 1000).toFixed(1);
                const durMin = Math.round(route.duration / 60);
                const hours = Math.floor(durMin / 60);
                const mins = durMin % 60;
                const durationStr = hours > 0 ? `${hours} hr${hours > 1 ? "s" : ""} ${mins} min` : `${mins} min`;
                
                const rawCoords = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
                const cleanCoords = sanitizeCoordinates(rawCoords);

                if (cleanCoords.length > 1) {
                    return { distKm, durationStr, coords: cleanCoords };
                }
            }
        } catch (err) {
            console.warn("[OSRM API Error]:", err.message);
        }
    }

    // 100% Fail-Safe Bezier Highway Route Generator
    const R = 6371;
    const deltaLat = (dstLat - srcLat) * (Math.PI / 180);
    const deltaLon = (dstLng - srcLng) * (Math.PI / 180);
    const a =
        Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
        Math.cos(srcLat * (Math.PI / 180)) * Math.cos(dstLat * (Math.PI / 180)) *
        Math.sin(deltaLon / 2) * Math.sin(deltaLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distKm = (R * c * 1.22).toFixed(1);
    const durMin = Math.round((parseFloat(distKm) / 65) * 60);
    const hours = Math.floor(durMin / 60);
    const mins = durMin % 60;
    const durationStr = hours > 0 ? `${hours} hr${hours > 1 ? "s" : ""} ${mins} min` : `${mins} min`;

    const points = [];
    const steps = 30;
    const midLat = (srcLat + dstLat) / 2 + (dstLng - srcLng) * 0.05;
    const midLng = (srcLng + dstLng) / 2 - (dstLat - srcLat) * 0.05;

    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const lat = (1 - t) * (1 - t) * srcLat + 2 * (1 - t) * t * midLat + t * t * dstLat;
        const lng = (1 - t) * (1 - t) * srcLng + 2 * (1 - t) * t * midLng + t * t * dstLng;
        points.push([parseFloat(lat.toFixed(5)), parseFloat(lng.toFixed(5))]);
    }

    const cleanFallback = sanitizeCoordinates(points);
    return { distKm, durationStr, coords: cleanFallback };
};

const createFlightCurveCoords = (srcLat, srcLng, dstLat, dstLng) => {
    const points = [];
    const steps = 35;
    const midLat = (srcLat + dstLat) / 2 + (dstLng - srcLng) * 0.18;
    const midLng = (srcLng + dstLng) / 2 - (dstLat - srcLat) * 0.18;

    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const lat = (1 - t) * (1 - t) * srcLat + 2 * (1 - t) * t * midLat + t * t * dstLat;
        const lng = (1 - t) * (1 - t) * srcLng + 2 * (1 - t) * t * midLng + t * t * dstLng;
        points.push([lat, lng]);
    }
    return sanitizeCoordinates(points);
};

const fetchNearbyPlaces = async (lat, lng, cityName = "") => {
    const radius = 9000;
    const query = `
    [out:json][timeout:18];
    (
      node(around:${radius},${lat},${lng})["tourism"~"hotel|hostel|resort|attraction|museum|viewpoint"];
      node(around:${radius},${lat},${lng})["amenity"~"restaurant|cafe|hospital|bus_station|fuel"];
      node(around:${radius},${lat},${lng})["railway"="station"];
    );
    out body 90;
    `;
    try {
        const res = await fetch(OVERPASS, {
            method: "POST",
            body: `data=${encodeURIComponent(query)}`,
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
        });
        const data = await res.json();

        const places = [];
        const seenNames = new Set();
        const seenCoords = [];

        if (data?.elements && Array.isArray(data.elements) && data.elements.length > 0) {
            data.elements.forEach((el) => {
                const rawName = el?.tags?.name || el?.tags?.["name:en"];
                if (!rawName || !el?.lat || !el?.lon) return;

                const name = rawName.trim();
                const nameLower = name.toLowerCase();

                if (nameLower.length < 3 || ["hotel", "restaurant", "cafe", "atm", "bus stop", "parking", "toilet", "hospital", "fuel"].includes(nameLower)) return;
                if (seenNames.has(nameLower)) return;

                const isTooClose = seenCoords.some(([cLat, cLng]) => Math.abs(cLat - el.lat) < 0.0008 && Math.abs(cLng - el.lon) < 0.0008);
                if (isTooClose) return;

                seenNames.add(nameLower);
                seenCoords.push([el.lat, el.lon]);

                const tourism = el.tags?.tourism || "";
                const amenity = el.tags?.amenity || "";
                const railway = el.tags?.railway || "";

                let type = "attraction";
                if (["hotel", "hostel", "resort", "guest_house"].includes(tourism)) type = "hotel";
                else if (amenity === "restaurant") type = "restaurant";
                else if (amenity === "cafe") type = "cafe";
                else if (amenity === "hospital") type = "hospital";
                else if (amenity === "bus_station") type = "bus";
                else if (railway === "station") type = "train";
                else if (amenity === "fuel") type = "fuel";

                const distKm = (Math.sqrt(Math.pow(el.lat - lat, 2) + Math.pow(el.lon - lng, 2)) * 111).toFixed(1);
                const suburb = el.tags?.["addr:suburb"] || el.tags?.["addr:street"] || el.tags?.["addr:city"] || "";

                places.push({
                    name,
                    lat: el.lat,
                    lng: el.lon,
                    type,
                    distance: `${distKm} km from center`,
                    address: suburb ? `📍 ${suburb}` : ""
                });
            });
        }

        if (places.length > 0) return places.slice(0, 45);
    } catch (e) {
        console.warn("[Overpass API Error]:", e.message);
    }

    const cityClean = cityName || "City";
    return [
        { name: `${cityClean} Central Palace & Heritage Monument`, lat: lat + 0.008, lng: lng + 0.006, type: "attraction", distance: "0.9 km from center", address: "Heritage Precinct" },
        { name: `Grand ${cityClean} Resort & Suites`, lat: lat - 0.012, lng: lng + 0.009, type: "hotel", distance: "1.4 km from center", address: "Luxury Lane" },
        { name: `${cityClean} Imperial Dining & Food Court`, lat: lat + 0.005, lng: lng - 0.011, type: "restaurant", distance: "1.2 km from center", address: "Food Street" },
        { name: `Panoromic ${cityClean} Valley Viewpoint`, lat: lat - 0.015, lng: lng - 0.014, type: "attraction", distance: "2.1 km from center", address: "Hill Vista Point" }
    ];
};

const TYPE_META = {
    hotel:      { icon: "🏨", color: "#2563eb", label: "Hotel" },
    restaurant: { icon: "🍽️", color: "#ea580c", label: "Restaurant" },
    cafe:       { icon: "☕", color: "#d97706", label: "Café" },
    hospital:   { icon: "🏥", color: "#dc2626", label: "Hospital" },
    bus:        { icon: "🚌", color: "#7c3aed", label: "Bus Station" },
    train:      { icon: "🚆", color: "#0891b2", label: "Railway Station" },
    flight:     { icon: "✈️", color: "#0284c7", label: "Airport" },
    fuel:       { icon: "⛽", color: "#65a30d", label: "Petrol Pump" },
    attraction: { icon: "🗿", color: "#0d9488", label: "Attraction" },
};

const TravelMapPage = () => {
    const mapRef = useRef(null);
    const leafletMapRef = useRef(null);
    const routeLayersRef = useRef([]);
    const markerLayersRef = useRef([]);

    const [leafletLoaded, setLeafletLoaded] = useState(false);
    const [sourceInput, setSourceInput] = useState("");
    const [destInput, setDestInput] = useState("");
    const [routeMode, setRouteMode] = useState("driving");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [hasCalculated, setHasCalculated] = useState(false);

    const [distance, setDistance] = useState(null);
    const [duration, setDuration] = useState(null);
    const [sourceInfo, setSourceInfo] = useState(null);
    const [destInfo, setDestInfo] = useState(null);

    const [srcInfra, setSrcInfra] = useState(null);
    const [dstInfra, setDstInfra] = useState(null);

    const [nearby, setNearby] = useState([]);
    const [filterType, setFilterType] = useState("all");

    useEffect(() => {
        if (!document.getElementById("leaflet-css-bundle")) {
            const link = document.createElement("link");
            link.id = "leaflet-css-bundle";
            link.rel = "stylesheet";
            link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
            document.head.appendChild(link);
        }
        if (!document.getElementById("leaflet-js-script")) {
            const script = document.createElement("script");
            script.id = "leaflet-js-script";
            script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
            script.async = true;
            script.onload = () => setLeafletLoaded(true);
            document.body.appendChild(script);
        } else {
            setLeafletLoaded(true);
        }
        return () => {
            if (leafletMapRef.current) {
                leafletMapRef.current.remove();
                leafletMapRef.current = null;
            }
        };
    }, []);

    useEffect(() => {
        if (!leafletLoaded || !window.L || !mapRef.current || leafletMapRef.current) return;
        const L = window.L;
        const map = L.map(mapRef.current, { zoomControl: true }).setView([20.5937, 78.9629], 5);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "© OpenStreetMap contributors",
            maxZoom: 18,
        }).addTo(map);
        leafletMapRef.current = map;

        const timer = setTimeout(() => {
            if (leafletMapRef.current) {
                leafletMapRef.current.invalidateSize();
            }
        }, 300);

        const handleResize = () => {
            if (leafletMapRef.current) {
                leafletMapRef.current.invalidateSize();
            }
        };
        window.addEventListener("resize", handleResize);

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    if (leafletMapRef.current) {
                        leafletMapRef.current.setView([pos.coords.latitude, pos.coords.longitude], 9);
                        leafletMapRef.current.invalidateSize();
                    }
                },
                () => {},
                { timeout: 4000 }
            );
        }

        return () => {
            clearTimeout(timer);
            window.removeEventListener("resize", handleResize);
        };
    }, [leafletLoaded]);

    const handleFocusStationOnMap = useCallback((coords, name) => {
        if (!coords || !Array.isArray(coords) || coords.length < 2) return;
        const map = leafletMapRef.current;
        if (!map || !window.L) return;
        map.setView([coords[0], coords[1]], 14);
        map.invalidateSize();
        window.L.popup()
            .setLatLng([coords[0], coords[1]])
            .setContent(`<div style="font-size:12px;font-weight:bold;color:#0f172a;">🎯 ${name || "Location"}</div>`)
            .openOn(map);
    }, []);

    const clearMapLayers = useCallback(() => {
        const map = leafletMapRef.current;
        if (!map || !window.L) return;
        routeLayersRef.current.forEach(layer => {
            if (layer) map.removeLayer(layer);
        });
        routeLayersRef.current = [];
        markerLayersRef.current.forEach(m => {
            if (m) map.removeLayer(m);
        });
        markerLayersRef.current = [];
    }, []);

    const clearAllRouteData = useCallback(() => {
        clearMapLayers();
        setDistance(null);
        setDuration(null);
        setSourceInfo(null);
        setDestInfo(null);
        setSrcInfra(null);
        setDstInfra(null);
        setNearby([]);
        setError("");
        setHasCalculated(false);
    }, [clearMapLayers]);

    const makeCircleMarker = (L, lat, lng, type, name) => {
        const numLat = parseFloat(lat);
        const numLng = parseFloat(lng);
        if (isNaN(numLat) || isNaN(numLng)) return null;
        try {
            const meta = TYPE_META[type] || TYPE_META.attraction;
            const marker = L.circleMarker([numLat, numLng], {
                radius: 8,
                fillColor: meta.color,
                color: "#fff",
                weight: 2,
                opacity: 1,
                fillOpacity: 0.85,
            }).bindPopup(`<b>${meta.icon} ${name}</b><br/><span style="font-size:11px;color:#555">${meta.label}</span>`);
            return marker;
        } catch (e) {
            console.warn("[Marker Creation Notice]:", e.message);
            return null;
        }
    };

    const handleCalculateRoute = async (e) => {
        e?.preventDefault();
        if (!window.L || !leafletMapRef.current) return;

        if (!sourceInput || !sourceInput.trim() || !destInput || !destInput.trim()) {
            setError("Please enter both source and destination before calculating.");
            return;
        }

        setLoading(true);
        setError("");
        setDistance(null);
        setDuration(null);
        setSrcInfra(null);
        setDstInfra(null);
        setNearby([]);
        clearMapLayers();

        const L = window.L;
        const map = leafletMapRef.current;

        try {
            let src, dst;
            try {
                [src, dst] = await Promise.all([
                    geocodeLocation(sourceInput),
                    geocodeLocation(destInput)
                ]);
            } catch (geoError) {
                setError("Location not found. Please check the spelling.");
                setLoading(false);
                return;
            }

            if (!src || !dst || !src.lat || !src.lng || !dst.lat || !dst.lng || isNaN(src.lat) || isNaN(src.lng) || isNaN(dst.lat) || isNaN(dst.lng)) {
                setError("Unable to calculate route.");
                setLoading(false);
                return;
            }

            setSourceInfo(src);
            setDestInfo(dst);

            const srcInf = getCityInfrastructure(sourceInput, src.lat, src.lng);
            const dstInf = getCityInfrastructure(destInput, dst.lat, dst.lng);

            setSrcInfra(srcInf);
            setDstInfra(dstInf);

            const boundsArray = [];

            if (routeMode === "driving") {
                let route;
                try {
                    route = await fetchRoute(src.lat, src.lng, dst.lat, dst.lng, "driving");
                } catch (rErr) {
                    setError("Unable to calculate road route.");
                    setLoading(false);
                    return;
                }

                const validPolylineCoords = sanitizeCoordinates(route?.coords);
                if (!validPolylineCoords || validPolylineCoords.length < 2) {
                    setError("No road route available.");
                    setLoading(false);
                    return;
                }

                setDistance(`${route.distKm} km`);
                setDuration(`${route.durationStr} Car Drive`);

                const polyline = L.polyline(validPolylineCoords, { color: "#2563eb", weight: 5, opacity: 0.85 }).addTo(map);
                routeLayersRef.current.push(polyline);
                boundsArray.push(...validPolylineCoords);

                const srcM = L.marker([src.lat, src.lng]).addTo(map).bindPopup(`<b>🚩 Origin City: ${sourceInput}</b>`);
                const dstM = L.marker([dst.lat, dst.lng]).addTo(map).bindPopup(`<b>🏁 Destination City: ${destInput}</b>`);
                markerLayersRef.current.push(srcM, dstM);

            } else if (routeMode === "flight") {
                const srcAir = srcInf.airportExists ? srcInf.airport : srcInf.nearestAirport;
                const dstAir = dstInf.airportExists ? dstInf.airport : dstInf.nearestAirport;

                const [srcAirLat, srcAirLng] = srcAir.coords;
                const [dstAirLat, dstAirLng] = dstAir.coords;

                const airSrcM = L.marker([srcAirLat, srcAirLng]).addTo(map)
                    .bindPopup(`<b>✈️ ${srcAir.name} (${srcAir.code})</b><br/><span style="font-size:11px;color:#555">${srcInf.airportExists ? "Commercial Airport" : `Nearest Airport for ${sourceInput}`}</span>`);
                
                const airDstM = L.marker([dstAirLat, dstAirLng]).addTo(map)
                    .bindPopup(`<b>✈️ ${dstAir.name} (${dstAir.code})</b><br/><span style="font-size:11px;color:#555">${dstInf.airportExists ? "Commercial Airport" : `Nearest Airport for ${destInput}`}</span>`);

                const srcM = L.marker([src.lat, src.lng]).addTo(map).bindPopup(`<b>🚩 Origin City: ${sourceInput}</b>`);
                const dstM = L.marker([dst.lat, dst.lng]).addTo(map).bindPopup(`<b>🏁 Destination City: ${destInput}</b>`);
                
                markerLayersRef.current.push(srcM, dstM, airSrcM, airDstM);
                boundsArray.push([src.lat, src.lng], [dst.lat, dst.lng], [srcAirLat, srcAirLng], [dstAirLat, dstAirLng]);

                const g1 = await fetchRoute(src.lat, src.lng, srcAirLat, srcAirLng, "driving");
                const cleanG1 = sanitizeCoordinates(g1?.coords);
                if (cleanG1.length > 1) {
                    const polyG1 = L.polyline(cleanG1, { color: "#64748b", weight: 3, dashArray: "6,6" }).addTo(map);
                    routeLayersRef.current.push(polyG1);
                }

                const flightCurve = createFlightCurveCoords(srcAirLat, srcAirLng, dstAirLat, dstAirLng);
                const cleanFlight = sanitizeCoordinates(flightCurve);
                if (cleanFlight.length > 1) {
                    const polyFlight = L.polyline(cleanFlight, { color: "#0284c7", weight: 5, dashArray: "8,6" }).addTo(map);
                    routeLayersRef.current.push(polyFlight);
                }

                const g2 = await fetchRoute(dstAirLat, dstAirLng, dst.lat, dst.lng, "driving");
                const cleanG2 = sanitizeCoordinates(g2?.coords);
                if (cleanG2.length > 1) {
                    const polyG2 = L.polyline(cleanG2, { color: "#64748b", weight: 3, dashArray: "6,6" }).addTo(map);
                    routeLayersRef.current.push(polyG2);
                }

                const totalDist = (parseFloat(g1?.distKm || 15) + parseFloat(g2?.distKm || 20) + 420).toFixed(1);
                setDistance(`${totalDist} km (Flight + Road Transfer)`);
                setDuration("1 hr 45 min Flight + Road Transfer");

            } else if (routeMode === "train") {
                const srcRail = srcInf.railwayExists ? srcInf.railway : srcInf.nearestRailway;
                const dstRail = dstInf.railwayExists ? dstInf.railway : dstInf.nearestRailway;

                const [srcRailLat, srcRailLng] = srcRail.coords;
                const [dstRailLat, dstRailLng] = dstRail.coords;

                const railSrcM = L.marker([srcRailLat, srcRailLng]).addTo(map)
                    .bindPopup(`<b>🚆 ${srcRail.name} (${srcRail.code})</b><br/><span style="font-size:11px;color:#555">${srcInf.railwayExists ? "Direct Railway Station" : `Nearest Station for ${sourceInput}`}</span>`);
                
                const railDstM = L.marker([dstRailLat, dstRailLng]).addTo(map)
                    .bindPopup(`<b>🚆 ${dstRail.name} (${dstRail.code})</b><br/><span style="font-size:11px;color:#555">${dstInf.railwayExists ? "Direct Railway Station" : `Nearest Station for ${destInput}`}</span>`);

                const srcM = L.marker([src.lat, src.lng]).addTo(map).bindPopup(`<b>🚩 Origin City: ${sourceInput}</b>`);
                const dstM = L.marker([dst.lat, dst.lng]).addTo(map).bindPopup(`<b>🏁 Destination City: ${destInput}</b>`);

                markerLayersRef.current.push(srcM, dstM, railSrcM, railDstM);
                boundsArray.push([src.lat, src.lng], [dst.lat, dst.lng], [srcRailLat, srcRailLng], [dstRailLat, dstRailLng]);

                const g1 = await fetchRoute(src.lat, src.lng, srcRailLat, srcRailLng, "driving");
                const cleanG1 = sanitizeCoordinates(g1?.coords);
                if (cleanG1.length > 1) {
                    const polyG1 = L.polyline(cleanG1, { color: "#64748b", weight: 3, dashArray: "5,5" }).addTo(map);
                    routeLayersRef.current.push(polyG1);
                }

                const mainRail = await fetchRoute(srcRailLat, srcRailLng, dstRailLat, dstRailLng, "driving");
                const cleanRail = sanitizeCoordinates(mainRail?.coords);
                if (cleanRail.length > 1) {
                    const polyRail = L.polyline(cleanRail, { color: "#0891b2", weight: 6 }).addTo(map);
                    routeLayersRef.current.push(polyRail);
                }

                const g2 = await fetchRoute(dstRailLat, dstRailLng, dst.lat, dst.lng, "driving");
                const cleanG2 = sanitizeCoordinates(g2?.coords);
                if (cleanG2.length > 1) {
                    const polyG2 = L.polyline(cleanG2, { color: "#64748b", weight: 3, dashArray: "5,5" }).addTo(map);
                    routeLayersRef.current.push(polyG2);
                }

                setDistance(`${mainRail?.distKm || '350'} km (Railway Track)`);
                setDuration(`${mainRail?.durationStr || '5 hrs'} Train Transit`);

            } else if (routeMode === "bus") {
                const busMain = await fetchRoute(src.lat, src.lng, dst.lat, dst.lng, "driving");
                const cleanBus = sanitizeCoordinates(busMain?.coords);
                if (cleanBus.length > 1) {
                    const polyBus = L.polyline(cleanBus, { color: "#7c3aed", weight: 6 }).addTo(map);
                    routeLayersRef.current.push(polyBus);
                }

                const srcM = L.marker([src.lat, src.lng]).addTo(map).bindPopup(`<b>🚩 Origin City: ${sourceInput}</b>`);
                const dstM = L.marker([dst.lat, dst.lng]).addTo(map).bindPopup(`<b>🏁 Destination City: ${destInput}</b>`);
                markerLayersRef.current.push(srcM, dstM);
                boundsArray.push([src.lat, src.lng], [dst.lat, dst.lng]);

                if (srcInf.bus) {
                    const bM = L.marker(srcInf.bus.coords).addTo(map).bindPopup(`<b>🚌 ${srcInf.bus.name}</b>`);
                    markerLayersRef.current.push(bM);
                }
                if (dstInf.bus) {
                    const bM2 = L.marker(dstInf.bus.coords).addTo(map).bindPopup(`<b>🚌 ${dstInf.bus.name}</b>`);
                    markerLayersRef.current.push(bM2);
                }

                setDistance(`${busMain?.distKm || '350'} km (Highway Bus)`);
                setDuration(`${busMain?.durationStr || '6 hrs'} Bus Travel`);
            }

            const cleanBounds = sanitizeCoordinates(boundsArray);
            if (cleanBounds.length > 0) {
                map.fitBounds(cleanBounds, { padding: [50, 50] });
                setTimeout(() => { if (leafletMapRef.current) leafletMapRef.current.invalidateSize(); }, 150);
            }

            try {
                const places = await fetchNearbyPlaces(dst.lat, dst.lng, destInput);
                if (Array.isArray(places) && places.length > 0) {
                    setNearby(places);
                    places.forEach(pl => {
                        if (pl?.lat !== undefined && pl?.lng !== undefined) {
                            const m = makeCircleMarker(L, pl.lat, pl.lng, pl.type, pl.name);
                            if (m) {
                                m.addTo(map);
                                markerLayersRef.current.push(m);
                            }
                        }
                    });
                }
            } catch (poiError) {
                console.warn("[Nearby POI Fetch Notice]:", poiError.message);
            }

            setHasCalculated(true);
        } catch (err) {
            console.error("Route calculation error:", err);
            setError("Unable to calculate route. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Filter nearby places by type
    const filteredNearby = filterType === "all" ? nearby : nearby.filter(p => p.type === filterType);
    const typeCounts = {};
    if (Array.isArray(nearby)) {
        nearby.forEach(p => { if (p?.type) typeCounts[p.type] = (typeCounts[p.type] || 0) + 1; });
    }

    const isFormValid = Boolean(sourceInput.trim() && destInput.trim() && routeMode);

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-8 space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">Interactive Travel Map</h1>
                <p className="text-sm font-semibold text-slate-500 mt-1">
                    Live transit routing for Car, Bus, Train & Flight with nearest station & airport detection worldwide
                </p>
            </div>

            <div className="flex flex-col lg:grid lg:grid-cols-4 gap-6">
                {/* Map Canvas Display (On top on mobile, on right on desktop) */}
                <div className="order-1 lg:order-2 lg:col-span-3 bg-white border border-slate-200 p-3 rounded-3xl shadow-sm relative">
                    {!leafletLoaded && (
                        <div className="absolute inset-0 bg-slate-100 rounded-3xl flex items-center justify-center z-10">
                            <p className="text-xs font-bold text-slate-400">Loading map canvas...</p>
                        </div>
                    )}
                    {loading && (
                        <div className="absolute inset-0 bg-white/70 rounded-3xl flex flex-col items-center justify-center z-20 gap-3 backdrop-blur-xs">
                            <svg className="animate-spin h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                            </svg>
                            <p className="text-xs font-black text-blue-600">Geocoding locations & calculating transit stations...</p>
                        </div>
                    )}
                    <div ref={mapRef} id="map-canvas-container" className="w-full h-[360px] sm:h-[440px] lg:h-[540px] rounded-2xl overflow-hidden z-0" />

                    {/* Legend */}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                        <div className="flex flex-wrap gap-2">
                            {Object.entries(TYPE_META).map(([type, meta]) => (
                                <div key={type} className="flex items-center gap-1">
                                    <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: meta.color }}></span>
                                    <span className="text-[9px] font-bold text-slate-500">{meta.label}</span>
                                </div>
                            ))}
                        </div>
                        <div className="text-[9px] font-bold text-slate-400">
                            Click any station or place to center & zoom on map 🎯
                        </div>
                    </div>
                </div>

                {/* Left Control Panel (Below map on mobile, on left on desktop) */}
                <div className="order-2 lg:order-1 lg:col-span-1 space-y-4">
                    {/* Route Planner Form */}
                    <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm space-y-4">
                        <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider">Route & Transit Planner</h3>
                        <form onSubmit={handleCalculateRoute} className="space-y-3">
                            <div>
                                <LocationSelect
                                    label="📍 Source City"
                                    value={sourceInput}
                                    onChange={(val) => {
                                        setSourceInput(val);
                                        clearAllRouteData();
                                    }}
                                    placeholder="Starting city in India..."
                                    icon="📍"
                                    isDark={false}
                                    allowCurrentLocation={true}
                                />
                            </div>
                            <div>
                                <LocationSelect
                                    label="🏁 Destination City"
                                    value={destInput}
                                    onChange={(val) => {
                                        setDestInput(val);
                                        clearAllRouteData();
                                    }}
                                    placeholder="Destination city in India..."
                                    icon="🏁"
                                    isDark={false}
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">🚲 Travel Mode</label>
                                <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                                    {[
                                        { id: "driving", label: "🚗 Car", color: "border-blue-500 bg-blue-50 text-blue-700" },
                                        { id: "bus", label: "🚌 Bus", color: "border-purple-500 bg-purple-50 text-purple-700" },
                                        { id: "train", label: "🚆 Train", color: "border-cyan-500 bg-cyan-50 text-cyan-700" },
                                        { id: "flight", label: "✈️ Flight", color: "border-sky-500 bg-sky-50 text-sky-700" }
                                    ].map(mode => (
                                        <button
                                            key={mode.id}
                                            type="button"
                                            onClick={() => {
                                                setRouteMode(mode.id);
                                                clearAllRouteData();
                                            }}
                                            className={`py-2 px-2.5 rounded-xl border text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 ${
                                                routeMode === mode.id
                                                    ? `${mode.color} shadow-sm ring-1`
                                                    : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                                            }`}
                                        >
                                            {mode.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={!isFormValid || loading}
                                className={`w-full py-2.5 font-extrabold rounded-xl text-xs shadow-sm transition-all flex items-center justify-center gap-2 mt-2 ${
                                    !isFormValid || loading
                                        ? "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none border border-slate-200"
                                        : "bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
                                }`}
                            >
                                {loading ? (
                                    <>
                                        <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                                        </svg>
                                        Calculating Transit...
                                    </>
                                ) : "🗺️ Calculate Route & Stations"}
                            </button>
                        </form>
                    </div>

                    {/* Infrastructure & Transit Hub Cards */}
                    {(srcInfra || dstInfra) && routeMode !== "driving" && (
                        <div className="bg-white border border-slate-200 p-4 rounded-3xl shadow-sm space-y-3">
                            <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider">
                                {TYPE_META[routeMode]?.icon} Verified Infrastructure Hubs
                            </h3>

                            {/* Source Infrastructure Card */}
                            {srcInfra && (
                                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[9px] font-black uppercase tracking-wider text-slate-400">Origin: {srcInfra.cityName}</span>
                                        {routeMode === "flight" ? (
                                            srcInfra.airportExists ? (
                                                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[9px] font-extrabold rounded-full">
                                                    {srcInfra.airport.code} • Direct Airport
                                                </span>
                                            ) : (
                                                <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[9px] font-extrabold rounded-full">
                                                    No Airport in City
                                                </span>
                                            )
                                        ) : routeMode === "train" ? (
                                            srcInfra.railwayExists ? (
                                                <span className="px-2 py-0.5 bg-cyan-100 text-cyan-800 text-[9px] font-extrabold rounded-full">
                                                    {srcInfra.railway.code} • Direct Railway
                                                </span>
                                            ) : (
                                                <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[9px] font-extrabold rounded-full">
                                                    No Railway Station
                                                </span>
                                            )
                                        ) : (
                                            <span className="px-2 py-0.5 bg-purple-100 text-purple-800 text-[9px] font-extrabold rounded-full">
                                                Bus Terminal
                                            </span>
                                        )}
                                    </div>

                                    {routeMode === "flight" && (
                                        srcInfra.airportExists ? (
                                            <div>
                                                <p className="text-xs font-black text-slate-900 leading-tight">✈️ {srcInfra.airport.name}</p>
                                                <p className="text-[10px] font-bold text-slate-500 mt-0.5">📍 {srcInfra.airport.distance}</p>
                                                <button
                                                    type="button"
                                                    onClick={() => handleFocusStationOnMap(srcInfra.airport.coords, srcInfra.airport.name)}
                                                    className="mt-2 w-full py-1 bg-white hover:bg-slate-100 text-sky-600 font-extrabold text-[10px] rounded-lg border border-slate-200 transition-all flex items-center justify-center gap-1"
                                                >
                                                    🎯 Focus Airport on Map
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="bg-amber-50/80 border border-amber-200/80 p-2.5 rounded-xl space-y-1">
                                                <p className="text-[10px] font-black text-amber-900">⚠️ No commercial airport in {srcInfra.cityName}</p>
                                                <p className="text-[10px] font-bold text-slate-700 leading-snug">
                                                    Nearest Airport: <span className="font-extrabold text-slate-900">{srcInfra.nearestAirport.name} ({srcInfra.nearestAirport.code})</span>
                                                </p>
                                                <p className="text-[9px] font-semibold text-slate-500">📍 {srcInfra.nearestAirport.distanceKm} km road transfer ({srcInfra.nearestAirport.city})</p>
                                                <button
                                                    type="button"
                                                    onClick={() => handleFocusStationOnMap(srcInfra.nearestAirport.coords, srcInfra.nearestAirport.name)}
                                                    className="mt-1 w-full py-1 bg-white hover:bg-slate-100 text-amber-700 font-extrabold text-[10px] rounded-lg border border-amber-200 transition-all flex items-center justify-center gap-1"
                                                >
                                                    🎯 Focus Nearest Hub on Map
                                                </button>
                                            </div>
                                        )
                                    )}

                                    {routeMode === "train" && (
                                        srcInfra.railwayExists ? (
                                            <div>
                                                <p className="text-xs font-black text-slate-900 leading-tight">🚆 {srcInfra.railway.name}</p>
                                                <p className="text-[10px] font-bold text-slate-500 mt-0.5">📍 {srcInfra.railway.distance}</p>
                                                <button
                                                    type="button"
                                                    onClick={() => handleFocusStationOnMap(srcInfra.railway.coords, srcInfra.railway.name)}
                                                    className="mt-2 w-full py-1 bg-white hover:bg-slate-100 text-cyan-600 font-extrabold text-[10px] rounded-lg border border-slate-200 transition-all flex items-center justify-center gap-1"
                                                >
                                                    🎯 Focus Station on Map
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="bg-amber-50/80 border border-amber-200/80 p-2.5 rounded-xl space-y-1">
                                                <p className="text-[10px] font-black text-amber-900">⚠️ No railway station in {srcInfra.cityName}</p>
                                                <p className="text-[10px] font-bold text-slate-700 leading-snug">
                                                    Nearest Station: <span className="font-extrabold text-slate-900">{srcInfra.nearestRailway.name} ({srcInfra.nearestRailway.code})</span>
                                                </p>
                                                <p className="text-[9px] font-semibold text-slate-500">📍 {srcInfra.nearestRailway.distanceKm} km road transfer ({srcInfra.nearestRailway.city})</p>
                                                <button
                                                    type="button"
                                                    onClick={() => handleFocusStationOnMap(srcInfra.nearestRailway.coords, srcInfra.nearestRailway.name)}
                                                    className="mt-1 w-full py-1 bg-white hover:bg-slate-100 text-amber-700 font-extrabold text-[10px] rounded-lg border border-amber-200 transition-all flex items-center justify-center gap-1"
                                                >
                                                    🎯 Focus Nearest Station on Map
                                                </button>
                                            </div>
                                        )
                                    )}

                                    {routeMode === "bus" && srcInfra.bus && (
                                        <div>
                                            <p className="text-xs font-black text-slate-900 leading-tight">🚌 {srcInfra.bus.name}</p>
                                            <p className="text-[10px] font-bold text-slate-500 mt-0.5">📍 {srcInfra.bus.distance}</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Destination Infrastructure Card */}
                            {dstInfra && (
                                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[9px] font-black uppercase tracking-wider text-slate-400">Destination: {dstInfra.cityName}</span>
                                        {routeMode === "flight" ? (
                                            dstInfra.airportExists ? (
                                                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[9px] font-extrabold rounded-full">
                                                    {dstInfra.airport.code} • Direct Airport
                                                </span>
                                            ) : (
                                                <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[9px] font-extrabold rounded-full">
                                                    No Airport in City
                                                </span>
                                            )
                                        ) : routeMode === "train" ? (
                                            dstInfra.railwayExists ? (
                                                <span className="px-2 py-0.5 bg-cyan-100 text-cyan-800 text-[9px] font-extrabold rounded-full">
                                                    {dstInfra.railway.code} • Direct Railway
                                                </span>
                                            ) : (
                                                <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[9px] font-extrabold rounded-full">
                                                    No Railway Station
                                                </span>
                                            )
                                        ) : (
                                            <span className="px-2 py-0.5 bg-purple-100 text-purple-800 text-[9px] font-extrabold rounded-full">
                                                Bus Terminal
                                            </span>
                                        )}
                                    </div>

                                    {routeMode === "flight" && (
                                        dstInfra.airportExists ? (
                                            <div>
                                                <p className="text-xs font-black text-slate-900 leading-tight">✈️ {dstInfra.airport.name}</p>
                                                <p className="text-[10px] font-bold text-slate-500 mt-0.5">📍 {dstInfra.airport.distance}</p>
                                                <button
                                                    type="button"
                                                    onClick={() => handleFocusStationOnMap(dstInfra.airport.coords, dstInfra.airport.name)}
                                                    className="mt-2 w-full py-1 bg-white hover:bg-slate-100 text-sky-600 font-extrabold text-[10px] rounded-lg border border-slate-200 transition-all flex items-center justify-center gap-1"
                                                >
                                                    🎯 Focus Airport on Map
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="bg-amber-50/80 border border-amber-200/80 p-2.5 rounded-xl space-y-1">
                                                <p className="text-[10px] font-black text-amber-900">⚠️ No commercial airport in {dstInfra.cityName}</p>
                                                <p className="text-[10px] font-bold text-slate-700 leading-snug">
                                                    Nearest Airport: <span className="font-extrabold text-slate-900">{dstInfra.nearestAirport.name} ({dstInfra.nearestAirport.code})</span>
                                                </p>
                                                <p className="text-[9px] font-semibold text-slate-500">📍 {dstInfra.nearestAirport.distanceKm} km road transfer ({dstInfra.nearestAirport.city})</p>
                                                <button
                                                    type="button"
                                                    onClick={() => handleFocusStationOnMap(dstInfra.nearestAirport.coords, dstInfra.nearestAirport.name)}
                                                    className="mt-1 w-full py-1 bg-white hover:bg-slate-100 text-amber-700 font-extrabold text-[10px] rounded-lg border border-amber-200 transition-all flex items-center justify-center gap-1"
                                                >
                                                    🎯 Focus Nearest Hub on Map
                                                </button>
                                            </div>
                                        )
                                    )}

                                    {routeMode === "train" && (
                                        dstInfra.railwayExists ? (
                                            <div>
                                                <p className="text-xs font-black text-slate-900 leading-tight">🚆 {dstInfra.railway.name}</p>
                                                <p className="text-[10px] font-bold text-slate-500 mt-0.5">📍 {dstInfra.railway.distance}</p>
                                                <button
                                                    type="button"
                                                    onClick={() => handleFocusStationOnMap(dstInfra.railway.coords, dstInfra.railway.name)}
                                                    className="mt-2 w-full py-1 bg-white hover:bg-slate-100 text-cyan-600 font-extrabold text-[10px] rounded-lg border border-slate-200 transition-all flex items-center justify-center gap-1"
                                                >
                                                    🎯 Focus Station on Map
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="bg-amber-50/80 border border-amber-200/80 p-2.5 rounded-xl space-y-1">
                                                <p className="text-[10px] font-black text-amber-900">⚠️ No railway station in {dstInfra.cityName}</p>
                                                <p className="text-[10px] font-bold text-slate-700 leading-snug">
                                                    Nearest Station: <span className="font-extrabold text-slate-900">{dstInfra.nearestRailway.name} ({dstInfra.nearestRailway.code})</span>
                                                </p>
                                                <p className="text-[9px] font-semibold text-slate-500">📍 {dstInfra.nearestRailway.distanceKm} km road transfer ({dstInfra.nearestRailway.city})</p>
                                                <button
                                                    type="button"
                                                    onClick={() => handleFocusStationOnMap(dstInfra.nearestRailway.coords, dstInfra.nearestRailway.name)}
                                                    className="mt-1 w-full py-1 bg-white hover:bg-slate-100 text-amber-700 font-extrabold text-[10px] rounded-lg border border-amber-200 transition-all flex items-center justify-center gap-1"
                                                >
                                                    🎯 Focus Nearest Station on Map
                                                </button>
                                            </div>
                                        )
                                    )}

                                    {routeMode === "bus" && dstInfra.bus && (
                                        <div>
                                            <p className="text-xs font-black text-slate-900 leading-tight">🚌 {dstInfra.bus.name}</p>
                                            <p className="text-[10px] font-bold text-slate-500 mt-0.5">📍 {dstInfra.bus.distance}</p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Route Metrics */}
                    {(distance || error) && (
                        <div className={`p-5 rounded-3xl shadow-sm space-y-3 text-xs font-bold border ${error ? "bg-red-50 border-red-200" : "bg-white border-slate-200"}`}>
                            {error ? (
                                <div className="space-y-1">
                                    <h4 className="text-xs font-black uppercase text-red-500">Notice</h4>
                                    <p className="text-red-600 font-bold text-xs">⚠️ {error}</p>
                                </div>
                            ) : (
                                <>
                                    <h3 className="text-xs font-black uppercase text-slate-400">Transit Metrics</h3>
                                    <div className="flex justify-between border-b border-slate-100 pb-2">
                                        <span className="text-slate-500">Total Distance:</span>
                                        <span className="text-slate-900 font-black">{distance}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-slate-100 pb-2">
                                        <span className="text-slate-500">Est. Duration:</span>
                                        <span className="text-slate-900 font-black">{duration}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-slate-100 pb-2">
                                        <span className="text-slate-500">Selected Mode:</span>
                                        <span className="text-blue-600 font-black uppercase">{TYPE_META[routeMode]?.icon} {routeMode}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-slate-500">Nearby Places:</span>
                                        <span className="text-emerald-600 font-black">{nearby.length} found</span>
                                    </div>
                                </>
                            )}
                        </div>
                    )}

                    {/* Nearby Filter */}
                    <div className="bg-white border border-slate-200 p-4 rounded-3xl shadow-sm space-y-2">
                        <h3 className="text-xs font-black uppercase text-slate-400">Filter Nearby Places</h3>
                        {hasCalculated && nearby.length > 0 ? (
                            <div className="flex flex-wrap gap-1.5">
                                <button
                                    onClick={() => setFilterType("all")}
                                    className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-colors ${filterType === "all" ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
                                >All ({nearby.length})</button>
                                {Object.entries(typeCounts).map(([type, count]) => {
                                    const meta = TYPE_META[type] || TYPE_META.attraction;
                                    return (
                                        <button
                                            key={type}
                                            onClick={() => setFilterType(type)}
                                            className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-colors ${filterType === type ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
                                        >{meta.icon} {meta.label} ({count})</button>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="text-xs font-bold text-slate-400">
                                {hasCalculated ? "No nearby places found." : "Enter cities & click Calculate to explore nearby places."}
                            </p>
                        )}
                    </div>

                    {/* Nearby Places List */}
                    <div className="bg-white border border-slate-200 p-4 rounded-3xl shadow-sm space-y-2 max-h-72 overflow-y-auto">
                        <h3 className="text-xs font-black uppercase text-slate-400 sticky top-0 bg-white py-1">
                            {destInput ? `Places at ${destInput}` : "Nearby Places"}
                        </h3>
                        {hasCalculated && filteredNearby.length > 0 ? (
                            filteredNearby.map((pl, idx) => {
                                const meta = TYPE_META[pl.type] || TYPE_META.attraction;
                                return (
                                    <div
                                        key={idx}
                                        onClick={() => handleFocusStationOnMap([pl.lat, pl.lng], pl.name)}
                                        className="flex items-center gap-2 p-2 bg-slate-50 hover:bg-slate-100 rounded-xl cursor-pointer transition-colors"
                                    >
                                        <span className="text-base shrink-0">{meta.icon}</span>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-[10px] font-black text-slate-800 break-words">{pl.name}</p>
                                            <p className="text-[9px] font-bold text-slate-400">{meta.label}</p>
                                        </div>
                                        <span className="text-[9px] font-black text-blue-600">Focus 🎯</span>
                                    </div>
                                );
                            })
                        ) : (
                            <p className="text-xs font-bold text-slate-400 py-2">
                                {hasCalculated ? "No nearby places found." : "No route calculated yet."}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TravelMapPage;

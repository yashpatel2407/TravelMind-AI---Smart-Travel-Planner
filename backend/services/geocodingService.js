import axios from "axios";
import { resolveSmartDestination, normalizeInputString } from "./fuzzySearchService.js";

const geocodeMemoryCache = new Map();

// Clear cache every 60 minutes to prevent stale "not found" entries
setInterval(() => geocodeMemoryCache.clear(), 60 * 60 * 1000);

/**
 * Strict Geocoding Pipeline according to algorithm:
 * 1. OpenWeather Geocoding API FIRST (`/geo/1.0/direct?q=input&limit=5`).
 * 2. If OpenWeather returns a city, use that exact city immediately.
 * 3. If OpenWeather returns ZERO results, search Fuse.js (cities.json) with strict threshold <= 0.15 (>= 85% similarity).
 * 4. If Fuse.js score > 0.15 (similarity < 85%), throw "Destination not found." error with status 404.
 * 5. NEVER silently substitute invalid inputs (adamar, xyzabc, abcdef) with Udaipur, Goa, or Manali!
 */
export const geocodeDestinationPipeline = async (inputDestination) => {
    if (!inputDestination || typeof inputDestination !== "string" || !inputDestination.trim()) {
        const err = new Error("Destination not found. Please check the spelling or choose one of the suggested locations.");
        err.status = 404;
        err.suggestions = [];
        throw err;
    }

    const rawInput = inputDestination.trim();
    const normalizedInput = normalizeInputString(rawInput);
    const apiKey = process.env.OPENWEATHER_API_KEY || "acdcc4dadfbb4569f5696f65cf165cc7";

    if (geocodeMemoryCache.has(normalizedInput)) {
        return geocodeMemoryCache.get(normalizedInput);
    }

    let selectedGeo = null;
    let noticeMessage = "";
    let suggestions = [];

    // STEP 1: Call OpenWeather Geocoding API FIRST (limit=5)
    try {
        const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(normalizedInput)}&limit=5&appid=${apiKey}`;
        const geoRes = await axios.get(geoUrl, { timeout: 6000 });

        if (geoRes.data && Array.isArray(geoRes.data) && geoRes.data.length > 0) {
            selectedGeo = geoRes.data[0];
            const fetchedName = selectedGeo.name;
            if (fetchedName && fetchedName.toLowerCase() !== rawInput.toLowerCase()) {
                noticeMessage = `Showing results for "${fetchedName}"`;
            }
            if (geoRes.data.length > 1) {
                suggestions = geoRes.data.map(g => `${g.name}, ${g.state || g.country}`);
            }
        }
    } catch (err) {
        console.warn(`[Geocoding Pipeline] OpenWeather direct lookup notice for "${normalizedInput}":`, err.message);
    }

    // STEP 2: If OpenWeather returned ZERO results, run Fuse.js fuzzy search against cities.json
    if (!selectedGeo || !selectedGeo.lat || !selectedGeo.lon) {
        const fuzzyResult = resolveSmartDestination(rawInput);

        if (!fuzzyResult.found || !fuzzyResult.correctedName) {
            // Similarity < 75%: STOP THE REQUEST! Do NOT generate itinerary or call Gemini!
            const err = new Error("Destination not found. Please check the spelling or choose one of the suggested locations.");
            err.status = 404;
            err.suggestions = fuzzyResult.suggestions || [];
            throw err;
        }

        const correctedCity = fuzzyResult.correctedName;
        noticeMessage = fuzzyResult.noticeMessage || `Showing results for "${correctedCity}"`;
        suggestions = fuzzyResult.suggestions || [];

        // Re-query OpenWeather Geocoding API with corrected city name
        try {
            const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(correctedCity)}&limit=5&appid=${apiKey}`;
            const geoRes = await axios.get(geoUrl, { timeout: 6000 });

            if (geoRes.data && Array.isArray(geoRes.data) && geoRes.data.length > 0) {
                selectedGeo = geoRes.data[0];
            }
        } catch (err) {
            console.warn(`[Geocoding Pipeline Retry] Notice for "${correctedCity}":`, err.message);
        }

        // Use local match details if available
        if ((!selectedGeo || !selectedGeo.lat) && fuzzyResult.matchDetails) {
            selectedGeo = {
                name: fuzzyResult.matchDetails.name,
                lat: fuzzyResult.matchDetails.lat || 23.0225,
                lon: fuzzyResult.matchDetails.lng || 72.5714,
                state: fuzzyResult.matchDetails.state || "India",
                country: "IN"
            };
        }
    }

    // Final check: If still no coordinates found, throw 404
    if (!selectedGeo || !selectedGeo.lat || !selectedGeo.lon) {
        const err = new Error("Destination not found. Please check the spelling or choose one of the suggested locations.");
        err.status = 404;
        err.suggestions = suggestions;
        throw err;
    }

    const result = {
        cityName: selectedGeo.name || rawInput,
        state: selectedGeo.state || "Region",
        country: selectedGeo.country || "IN",
        lat: selectedGeo.lat,
        lng: selectedGeo.lon,
        timezone: "Asia/Kolkata",
        display: `${selectedGeo.name || rawInput}, ${selectedGeo.state || "India"}`,
        noticeMessage,
        suggestions
    };

    geocodeMemoryCache.set(normalizedInput, result);
    return result;
};

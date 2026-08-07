import axios from "axios";
import { resolveSmartDestination, normalizeInputString } from "./fuzzySearchService.js";

const COUNTRY_MAP = {
    IN: "India",
    US: "United States",
    GB: "United Kingdom",
    FR: "France",
    DE: "Germany",
    JP: "Japan",
    AE: "United Arab Emirates",
    SG: "Singapore",
    AU: "Australia",
    CA: "Canada"
};

const formatTimestampTime = (unixSec) => {
    if (!unixSec) return "N/A";
    try {
        const date = new Date(unixSec * 1000);
        return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });
    } catch (e) {
        return "N/A";
    }
};

const getWeatherIconUrl = (iconCode) => {
    if (!iconCode) return "https://openweathermap.org/img/wn/02d@2x.png";
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};

const getWeatherEmoji = (iconCode = "") => {
    if (iconCode.includes("01")) return "☀️ Sunny";
    if (iconCode.includes("02")) return "🌤️ Partly Cloudy";
    if (iconCode.includes("03") || iconCode.includes("04")) return "☁️ Cloudy";
    if (iconCode.includes("09") || iconCode.includes("10")) return "🌧️ Rain";
    if (iconCode.includes("11")) return "🌩️ Thunderstorm";
    if (iconCode.includes("13")) return "❄️ Snow";
    if (iconCode.includes("50")) return "🌫️ Mist / Fog";
    return "⛅ Weather";
};

const generatePackingAdvice = (temp, description) => {
    const descLower = (description || "").toLowerCase();
    if (temp < 15) {
        return [
            "Heavy Winter Jacket & Sweater",
            "Thermal Wear Set",
            "Woolen Gloves & Socks",
            "Warm Scarf & Beanie",
            "Cold Cream & Lip Balm"
        ];
    }
    if (descLower.includes("rain") || descLower.includes("drizzle") || descLower.includes("thunderstorm")) {
        return [
            "Compact Rain Umbrella",
            "Waterproof Windbreaker Jacket",
            "Quick-Dry Clothing",
            "Water-Resistant Footwear",
            "Waterproof Bag Protector"
        ];
    }
    return [
        "UV Protection Sunglasses",
        "Broad-Spectrum Sunscreen (SPF 50+)",
        "Lightweight Cotton Clothing",
        "Sun Cap / Summer Hat",
        "Refillable Water Bottle"
    ];
};

/**
 * OpenWeather Weather Pipeline Algorithm:
 * 1. Normalize user input (lowercase, trim, remove 3+ repeated characters).
 * 2. Call OpenWeather Geocoding API FIRST (`/geo/1.0/direct?q=input&limit=5`).
 * 3. If OpenWeather returns results (e.g. kathll -> Kathlal), use that exact city immediately.
 * 4. If OpenWeather returns ZERO results:
 *    - Run Fuse.js fuzzy search against cities.json (threshold 0.25, minMatchCharLength 3).
 *    - If similarity >= 80% (score <= 0.25), use corrected city and re-fetch OpenWeather Geocoding.
 *    - Otherwise, throw "Location not found." with suggestions. Never map to unrelated cities (e.g. kathll -> Manali).
 */
export const fetchOpenWeatherByCityPipeline = async (rawCityInput) => {
    if (!rawCityInput || typeof rawCityInput !== "string" || !rawCityInput.trim()) {
        throw new Error("Location not found.");
    }

    const apiKey = process.env.OPENWEATHER_API_KEY || "acdcc4dadfbb4569f5696f65cf165cc7";
    const normalizedInput = normalizeInputString(rawCityInput);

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
            if (fetchedName && fetchedName.toLowerCase() !== rawCityInput.trim().toLowerCase()) {
                noticeMessage = `Showing results for "${fetchedName}"`;
            }
            if (geoRes.data.length > 1) {
                suggestions = geoRes.data.map(g => `${g.name}, ${g.state || g.country}`);
            }
        }
    } catch (err) {
        console.warn(`[OpenWeather Geocoding API] Notice for "${normalizedInput}":`, err.message);
    }

    // STEP 2: If OpenWeather returned ZERO results, run Fuse.js fuzzy search against cities.json
    if (!selectedGeo || !selectedGeo.lat || !selectedGeo.lon) {
        const fuzzyResult = resolveSmartDestination(rawCityInput);

        if (fuzzyResult.wasCorrected && fuzzyResult.correctedName) {
            const correctedCity = fuzzyResult.correctedName;
            noticeMessage = fuzzyResult.noticeMessage || `Showing results for "${correctedCity}"`;
            suggestions = fuzzyResult.suggestions || [];

            // Query OpenWeather Geocoding API with the Fuse.js corrected city
            try {
                const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(correctedCity)}&limit=5&appid=${apiKey}`;
                const geoRes = await axios.get(geoUrl, { timeout: 6000 });

                if (geoRes.data && Array.isArray(geoRes.data) && geoRes.data.length > 0) {
                    selectedGeo = geoRes.data[0];
                }
            } catch (err) {
                console.warn(`[OpenWeather Geocoding Retry] Notice for "${correctedCity}":`, err.message);
            }

            // If still no geocode response, use local match details if available
            if ((!selectedGeo || !selectedGeo.lat) && fuzzyResult.matchDetails) {
                selectedGeo = {
                    name: fuzzyResult.matchDetails.name,
                    lat: fuzzyResult.matchDetails.lat || 23.0225,
                    lon: fuzzyResult.matchDetails.lng || 72.5714,
                    state: fuzzyResult.matchDetails.state || "India",
                    country: "IN"
                };
            }
        } else if (fuzzyResult.suggestions && fuzzyResult.suggestions.length > 0) {
            suggestions = fuzzyResult.suggestions;
        }
    }

    // If no valid coordinates found, throw "Location not found." error without defaulting to Manali!
    if (!selectedGeo || !selectedGeo.lat || !selectedGeo.lon) {
        const suggStr = suggestions.length > 0 ? ` Did you mean ${suggestions.slice(0, 3).join(", ")}?` : "";
        const err = new Error(`Location not found.${suggStr}`);
        err.suggestions = suggestions;
        throw err;
    }

    const lat = selectedGeo.lat;
    const lon = selectedGeo.lon;
    const cityName = selectedGeo.name || rawCityInput.trim();
    const state = selectedGeo.state || "Region";
    const countryCode = selectedGeo.country || "IN";
    const countryName = COUNTRY_MAP[countryCode] || countryCode;

    // STEP 3: Call OpenWeather Weather API using Latitude & Longitude ONLY
    let weatherRes = null;
    let forecastRes = null;

    try {
        const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
        const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

        const [wRes, fRes] = await Promise.all([
            axios.get(weatherUrl, { timeout: 6000 }),
            axios.get(forecastUrl, { timeout: 6000 }).catch(() => null)
        ]);

        weatherRes = wRes.data;
        forecastRes = fRes?.data;
    } catch (err) {
        console.error(`[OpenWeather Weather API Error] lat=${lat}, lon=${lon}:`, err.message);
        throw new Error("Unable to fetch live weather.");
    }

    if (!weatherRes || !weatherRes.main || !weatherRes.weather || weatherRes.weather.length === 0) {
        throw new Error("Unable to fetch live weather.");
    }

    const main = weatherRes.main;
    const weatherCond = weatherRes.weather[0];
    const wind = weatherRes.wind || {};
    const sys = weatherRes.sys || {};
    const clouds = weatherRes.clouds || {};

    const temp = Math.round(main.temp);
    const feelsLike = Math.round(main.feels_like);
    const description = weatherCond.description.replace(/\b\w/g, l => l.toUpperCase());
    const iconCode = weatherCond.icon;
    const iconUrl = getWeatherIconUrl(iconCode);
    const emoji = getWeatherEmoji(iconCode);

    const humidity = `${main.humidity}%`;
    const pressure = `${main.pressure} hPa`;
    const windSpeed = `${(wind.speed * 3.6).toFixed(1)} km/h`;
    const visibility = weatherRes.visibility ? `${(weatherRes.visibility / 1000).toFixed(1)} km` : "10.0 km";
    const cloudPercentage = `${clouds.all || 0}%`;

    const sunrise = formatTimestampTime(sys.sunrise);
    const sunset = formatTimestampTime(sys.sunset);
    const lastUpdated = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });

    let forecastList = [];
    if (forecastRes && forecastRes.list && Array.isArray(forecastRes.list)) {
        const dailyMap = new Map();
        forecastRes.list.forEach(item => {
            const dateStr = item.dt_txt ? item.dt_txt.split(" ")[0] : "";
            if (dateStr && !dailyMap.has(dateStr)) {
                const dayName = new Date(item.dt_txt).toLocaleDateString("en-US", { weekday: "short" });
                const itemCond = item.weather?.[0] || {};
                dailyMap.set(dateStr, {
                    day: dayName,
                    date: dateStr,
                    temp: Math.round(item.main?.temp || temp),
                    tempMax: Math.round(item.main?.temp_max || temp + 2),
                    tempMin: Math.round(item.main?.temp_min || temp - 2),
                    description: itemCond.description ? itemCond.description.replace(/\b\w/g, l => l.toUpperCase()) : description,
                    icon: itemCond.icon ? getWeatherIconUrl(itemCond.icon) : iconUrl,
                    rainChance: `${Math.round((item.pop || 0) * 100)}%`
                });
            }
        });
        forecastList = Array.from(dailyMap.values()).slice(0, 5);
    }

    const packingSuggestions = generatePackingAdvice(temp, description);

    return {
        city: cityName,
        state,
        country: countryName,
        latitude: lat,
        longitude: lon,
        temp,
        feelsLike,
        description,
        humidity,
        pressure,
        windSpeed,
        visibility,
        cloudPercentage,
        sunrise,
        sunset,
        weatherIcon: iconUrl,
        icon: iconCode,
        emoji,
        lastUpdated,
        noticeMessage,
        suggestions,
        packingSuggestions,
        forecast: forecastList,
        todaySummary: `Currently ${temp}°C in ${cityName}, ${state} with ${description.toLowerCase()}. Wind speeds at ${windSpeed} and humidity at ${humidity}.`
    };
};

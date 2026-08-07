import axios from "axios";

const geocodeCache = new Map();

/**
 * Convert destination name into latitude and longitude via Nominatim OpenStreetMap API
 */
export const geocodeDestinationLive = async (destinationName) => {
    if (!destinationName || typeof destinationName !== "string") {
        return { lat: 20.5937, lng: 78.9629, display: "India" };
    }

    const clean = destinationName.trim();
    const cacheKey = clean.toLowerCase();

    if (geocodeCache.has(cacheKey)) {
        return geocodeCache.get(cacheKey);
    }

    try {
        const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(clean)}&format=json&limit=1`;
        const res = await axios.get(url, {
            headers: { "User-Agent": "TravelMindAI-Realtime/1.0" },
            timeout: 6000
        });

        if (res.data && Array.isArray(res.data) && res.data.length > 0 && res.data[0].lat && res.data[0].lon) {
            const result = {
                lat: parseFloat(res.data[0].lat),
                lng: parseFloat(res.data[0].lon),
                display: res.data[0].display_name || clean
            };
            geocodeCache.set(cacheKey, result);
            return result;
        }
    } catch (err) {
        console.warn(`[Nominatim API] Notice for "${clean}": ${err.message}`);
    }

    // Direct fallback for major cities
    const fallbackCoords = {
        "goa": { lat: 15.2993, lng: 74.1240, display: "Goa, India" },
        "ahmedabad": { lat: 23.0225, lng: 72.5714, display: "Ahmedabad, Gujarat, India" },
        "udaipur": { lat: 24.5854, lng: 73.7125, display: "Udaipur, Rajasthan, India" },
        "jaipur": { lat: 26.9124, lng: 75.7873, display: "Jaipur, Rajasthan, India" },
        "manali": { lat: 32.2432, lng: 77.1892, display: "Manali, Himachal Pradesh, India" },
        "mumbai": { lat: 19.0760, lng: 72.8777, display: "Mumbai, Maharashtra, India" },
        "delhi": { lat: 28.6139, lng: 77.2090, display: "New Delhi, India" },
        "kashmir": { lat: 34.0837, lng: 74.7973, display: "Srinagar, Kashmir, India" },
        "leh": { lat: 34.1526, lng: 77.5771, display: "Leh Ladakh, India" },
        "coorg": { lat: 12.3375, lng: 75.8069, display: "Coorg, Karnataka, India" },
        "munnar": { lat: 10.0889, lng: 77.0595, display: "Munnar, Kerala, India" },
        "saputara": { lat: 20.5794, lng: 73.7486, display: "Saputara, Gujarat, India" },
        "rann of kutch": { lat: 23.7337, lng: 69.8597, display: "Rann of Kutch, Gujarat, India" }
    };

    const fallback = fallbackCoords[cacheKey] || { lat: 20.5937, lng: 78.9629, display: `${clean}, India` };
    geocodeCache.set(cacheKey, fallback);
    return fallback;
};

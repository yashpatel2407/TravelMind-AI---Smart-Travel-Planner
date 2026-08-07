import axios from "axios";

/**
 * Fetch driving or walking routing geometry, distance, and duration via OpenRouteService API
 */
export const fetchORSRoute = async (srcLat, srcLng, dstLat, dstLng, profile = "driving-car") => {
    const apiKey = process.env.OPENROUTESERVICE_API_KEY;

    if (!apiKey) {
        console.warn("[OpenRouteService] API key missing in environment variables.");
        return null;
    }

    try {
        const routeProfile = profile === "walking" || profile === "foot-walking" ? "foot-walking" : "driving-car";
        const url = `https://api.openrouteservice.org/v2/directions/${routeProfile}?api_key=${apiKey}&start=${srcLng},${srcLat}&end=${dstLng},${dstLat}`;

        const res = await axios.get(url, { timeout: 6000 });

        if (res.data && res.data.features && res.data.features.length > 0) {
            const feature = res.data.features[0];
            const summary = feature.properties.summary;
            const coords = feature.geometry.coordinates.map(([lng, lat]) => [lat, lng]);

            const distKm = (summary.distance / 1000).toFixed(1);
            const durMin = Math.round(summary.duration / 60);
            const hours = Math.floor(durMin / 60);
            const mins = durMin % 60;
            const durationStr = hours > 0 ? `${hours} hr${hours > 1 ? "s" : ""} ${mins} min` : `${mins} min`;

            return {
                distKm,
                durationStr,
                coords,
                profile: routeProfile
            };
        }
    } catch (err) {
        console.warn("[OpenRouteService] API notice:", err.message);
    }

    return null;
};

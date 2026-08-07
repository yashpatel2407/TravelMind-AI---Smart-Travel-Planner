import axios from "axios";

/**
 * Live Google Places API Service with Comprehensive Debug Logging
 * Supports Nearby Search and Place Details.
 */
export const fetchGoogleNearbyPlaces = async (lat, lng, destinationName = "") => {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY || process.env.GOOGLE_API_KEY;

    if (!apiKey) {
        console.warn("[Google Places API] No API Key found in environment variables (GOOGLE_PLACES_API_KEY / GOOGLE_API_KEY).");
        return null;
    }

    const radius = 15000; // 15km radius
    const endpoint = "https://maps.googleapis.com/maps/api/place/nearbysearch/json";
    const params = {
        location: `${lat},${lng}`,
        radius,
        key: apiKey
    };

    console.log(`[Google Places API Request] URL: ${endpoint}`);
    console.log(`[Google Places API Params] Location: ${lat},${lng} | Radius: ${radius}m | Destination: "${destinationName}"`);

    try {
        const response = await axios.get(endpoint, { params, timeout: 7000 });
        
        console.log(`[Google Places API Status] HTTP Status: ${response.status} | API Status: ${response.data?.status}`);

        if (response.data && response.data.status === "OK" && Array.isArray(response.data.results)) {
            const rawResults = response.data.results;
            console.log(`[Google Places API Parsing] Raw places found: ${rawResults.length}`);

            const hotels = [];
            const restaurants = [];
            const cafes = [];
            const attractions = [];

            rawResults.forEach((place) => {
                const name = place.name?.trim();
                const placeLat = place.geometry?.location?.lat;
                const placeLng = place.geometry?.location?.lng;

                // Requirement 10: Accept any valid place with a name and coordinates.
                // Do NOT reject simply because rating, photo, or opening hours are missing.
                if (!name || !placeLat || !placeLng) return;

                const types = place.types || [];
                const photoReference = place.photos?.[0]?.photo_reference;
                const photo = photoReference
                    ? `https://maps.googleapis.com/maps/api/place/photo?maxwidth=600&photo_reference=${photoReference}&key=${apiKey}`
                    : null;

                const mapsLink = `https://www.google.com/maps/search/?api=1&query=${placeLat},${placeLng}`;
                const address = place.vicinity || place.formatted_address || destinationName;

                const parsedItem = {
                    name,
                    lat: placeLat,
                    lng: placeLng,
                    latitude: placeLat,
                    longitude: placeLng,
                    rating: place.rating || 4.5,
                    userRatingsTotal: place.user_ratings_total || 0,
                    address,
                    mapsLink,
                    photo,
                    placeId: place.place_id
                };

                if (types.some(t => ["lodging", "hotel", "resort"].includes(t))) {
                    hotels.push({ ...parsedItem, type: "Hotel / Stay", price: "₹4,500/night", category: "Hotel Stay" });
                } else if (types.some(t => ["restaurant", "food", "meal_takeaway"].includes(t))) {
                    restaurants.push({ ...parsedItem, cuisine: "Local Specialties", category: "Restaurant", cost: "₹800 for two" });
                } else if (types.some(t => ["cafe", "bakery"].includes(t))) {
                    cafes.push({ ...parsedItem, cuisine: "Coffee & Snacks", category: "Cafe", cost: "₹450 for two" });
                } else if (types.some(t => ["tourist_attraction", "museum", "park", "amusement_park", "zoo", "point_of_interest", "place_of_worship", "shopping_mall"].includes(t))) {
                    attractions.push({ ...parsedItem, category: "Tourist Attraction", entryFee: "Free" });
                } else {
                    // Fallback to attraction for any point of interest
                    attractions.push({ ...parsedItem, category: "Point of Interest", entryFee: "Free" });
                }
            });

            console.log(`[Google Places API Summary] Parsed -> Attractions: ${attractions.length}, Hotels: ${hotels.length}, Restaurants: ${restaurants.length}, Cafes: ${cafes.length}`);

            if (attractions.length > 0 || hotels.length > 0 || restaurants.length > 0) {
                return {
                    source: "Google Places API",
                    hotels,
                    restaurants,
                    cafes,
                    attractions
                };
            }
        } else {
            console.warn(`[Google Places API Warning] Response status was "${response.data?.status}". Error Message: ${response.data?.error_message || "None"}`);
        }
    } catch (error) {
        console.error(`[Google Places API Error] Request failed: ${error.message}`);
    }

    return null;
};

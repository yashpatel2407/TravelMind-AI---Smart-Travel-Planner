import axios from "axios";
import { getEnrichedRealPlaces } from "../data/fallbackDestinations.js";
import { fetchUnsplashDestinationPhoto } from "./unsplashService.js";

const overpassCacheMap = new Map();

const calculateDistanceKm = (lat1, lon1, lat2, lon2) => {
    if (!lat1 || !lon1 || !lat2 || !lon2) return "2.5";
    const R = 6371;
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(1);
};

const OVERPASS_ENDPOINTS = [
    "https://overpass.osm.ch/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass-api.de/api/interpreter",
    "https://z.overpass-api.de/api/interpreter"
];

const executeOverpassQueryWithRadius = async (lat, lng, radiusMeters) => {
    const query = `
    [out:json][timeout:15];
    (
      nwr(around:${radiusMeters},${lat},${lng})[tourism];
      nwr(around:${radiusMeters},${lat},${lng})[historic];
      nwr(around:${radiusMeters},${lat},${lng})[amenity=restaurant];
      nwr(around:${radiusMeters},${lat},${lng})[amenity=cafe];
      nwr(around:${radiusMeters},${lat},${lng})[amenity=place_of_worship];
      nwr(around:${radiusMeters},${lat},${lng})[leisure=park];
      nwr(around:${radiusMeters},${lat},${lng})[leisure=garden];
      nwr(around:${radiusMeters},${lat},${lng})[natural=beach];
      nwr(around:${radiusMeters},${lat},${lng})[natural=peak];
      nwr(around:${radiusMeters},${lat},${lng})[building=palace];
      nwr(around:${radiusMeters},${lat},${lng})[building=temple];
    );
    out center 400;
    `;

    for (const endpoint of OVERPASS_ENDPOINTS) {
        try {
            const res = await axios.post(
                endpoint,
                `data=${encodeURIComponent(query)}`,
                {
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
                        "Accept": "application/json, text/plain, */*",
                        "User-Agent": "TravelMindAI/1.0 (https://travelmind.ai; travelmindai2407@gmail.com)"
                    },
                    timeout: 4000
                }
            );
            if (res.data && res.data.elements && Array.isArray(res.data.elements)) {
                return res.data.elements;
            }
        } catch (e) {
            console.warn(`[Overpass API Notice] Endpoint ${endpoint} failed (${e.message}). Trying next mirror...`);
        }
    }

    return [];
};

/**
 * Fetch LIVE nearby places with dynamic radius expansion and fallback database enrichment.
 * Every item includes: name, address, rating, openingHours, mapsLink, photo, latitude, longitude, category, entryFee.
 */
export const fetchLiveOverpassPlaces = async (lat, lng, destinationName = "Goa") => {
    const cacheKey = `${destinationName.toLowerCase().trim()}_${lat.toFixed(2)}_${lng.toFixed(2)}`;

    if (overpassCacheMap.has(cacheKey)) {
        return overpassCacheMap.get(cacheKey);
    }

    // Dynamic radius expansion: 2km -> 5km -> 10km -> 20km -> 45km -> 80km until sufficient elements are fetched
    let elements = [];
    const radiiToTry = [2000, 5000, 10000, 20000, 45000, 80000];
    for (const r of radiiToTry) {
        elements = await executeOverpassQueryWithRadius(lat, lng, r);
        if (elements.length >= 35) break;
    }

    const seenNames = new Set();
    const hotels = [];
    const restaurants = [];
    const cafes = [];
    const attractions = [];
    const museums = [];
    const airports = [];
    const railway = [];
    const bus = [];
    const hospitals = [];
    const fuel = [];
    const parking = [];

    elements.forEach(el => {
        const name = el.tags?.name || el.tags?.["name:en"];
        if (!name || seenNames.has(name.toLowerCase())) return;
        seenNames.add(name.toLowerCase());

        const nodeLat = el.lat || el.center?.lat;
        const nodeLng = el.lon || el.center?.lon;
        if (!nodeLat || !nodeLng) return;

        const dist = calculateDistanceKm(lat, lng, nodeLat, nodeLng);
        const address = el.tags?.["addr:street"] || el.tags?.["addr:suburb"] || el.tags?.["addr:city"] || destinationName;
        const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name + ' ' + destinationName)}`;
        const osmLink = `https://www.openstreetmap.org/?mlat=${nodeLat}&mlon=${nodeLng}#map=16/${nodeLat}/${nodeLng}`;
        const placeId = el.id ? `osm_node_${el.id}` : `place_${name.toLowerCase().replace(/[^a-z0-9]/g, '')}`;

        let entryFee = el.tags?.charge || el.tags?.fee || "Free";
        if (entryFee === "yes") entryFee = "₹100";
        if (entryFee === "no") entryFee = "Free";

        const item = {
            id: placeId,
            place_id: placeId,
            name: name.trim(),
            address,
            distance: `${dist} km`,
            distanceNum: parseFloat(dist),
            coords: [nodeLat, nodeLng],
            lat: nodeLat,
            lng: nodeLng,
            latitude: nodeLat,
            longitude: nodeLng,
            mapsLink,
            osmLink,
            openingHours: el.tags?.opening_hours || "09:00 AM - 08:00 PM",
            estimatedDuration: "2 Hours",
            rating: 4.6,
            entryFee
        };

        const tourism = el.tags?.tourism || "";
        const amenity = el.tags?.amenity || "";
        const rway = el.tags?.railway || "";
        const aero = el.tags?.aeroway || "";
        const natural = el.tags?.natural || "";
        const historic = el.tags?.historic || "";

        if (["hotel", "hostel", "resort", "guest_house"].includes(tourism)) {
            hotels.push({ ...item, type: "Hotel / Resort", price: "₹3,800/night", category: "Hotel Stay", photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" });
        } else if (amenity === "restaurant" || amenity === "fast_food" || amenity === "food_court" || amenity === "pub" || amenity === "bar") {
            restaurants.push({ ...item, cuisine: el.tags?.cuisine || "Local Cuisine", category: "Top Restaurant", cost: "₹800 for two", photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" });
        } else if (amenity === "cafe") {
            cafes.push({ ...item, cuisine: "Coffee & Bakery", category: "Cafe & Bistro", cost: "₹450 for two", photo: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80" });
        } else if (tourism === "museum") {
            museums.push({ ...item, category: "Museum & Cultural Heritage", entryFee: "₹100", photo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" });
            attractions.push({ ...item, category: "Museum & Cultural Heritage", entryFee: "₹100", photo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" });
        } else if (["attraction", "viewpoint", "artwork", "theme_park", "zoo", "picnic_site"].includes(tourism) || historic || natural || amenity === "place_of_worship" || el.tags?.shop || el.tags?.leisure) {
            let cat = "Tourist Attraction";
            if (natural === "beach") cat = "Beach";
            else if (natural === "peak") cat = "Mountain Peak";
            else if (natural === "water") cat = "Lake / River";
            else if (historic) cat = "Historic Landmark";
            else if (amenity === "place_of_worship") cat = "Spiritual Monument / Temple";
            else if (el.tags?.shop) cat = "Local Shopping & Bazaar";
            else if (el.tags?.leisure) cat = "Park & Recreation";
            attractions.push({ ...item, category: cat, entryFee: "Free", photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" });
        } else if (rway === "station") {
            railway.push({ ...item, category: "Railway Station" });
        } else if (amenity === "bus_station") {
            bus.push({ ...item, category: "Bus Station" });
        } else if (aero === "aerodrome") {
            airports.push({ ...item, iataCode: item.name.slice(0, 3).toUpperCase(), category: "Airport" });
        } else if (amenity === "hospital" || amenity === "clinic") {
            hospitals.push({ ...item, category: "Hospital & Medical Care" });
        } else if (amenity === "fuel") {
            fuel.push({ ...item, category: "Fuel Station" });
        } else if (amenity === "parking") {
            parking.push({ ...item, category: "Parking Lot" });
        }
    });

    // Fallback Enrichment from REAL_DESTINATIONS_DB if API results are sparse
    const fallbackDb = getEnrichedRealPlaces(destinationName);

    if (fallbackDb) {
        if (hotels.length < 5 && fallbackDb.hotels) {
            fallbackDb.hotels.forEach(h => {
                if (!seenNames.has(h.name.toLowerCase())) {
                    seenNames.add(h.name.toLowerCase());
                    hotels.push({
                        ...h,
                        distance: "3.5 km",
                        distanceNum: 3.5,
                        coords: [h.lat, h.lng],
                        latitude: h.lat,
                        longitude: h.lng,
                        mapsLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.name + ' ' + destinationName)}`,
                        openingHours: "24 Hours Check-in"
                    });
                }
            });
        }

        if (restaurants.length < 15 && fallbackDb.restaurants) {
            fallbackDb.restaurants.forEach(r => {
                if (!seenNames.has(r.name.toLowerCase())) {
                    seenNames.add(r.name.toLowerCase());
                    restaurants.push({
                        ...r,
                        distance: "2.0 km",
                        distanceNum: 2.0,
                        coords: [r.lat, r.lng],
                        latitude: r.lat,
                        longitude: r.lng,
                        mapsLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.name + ' ' + destinationName)}`,
                        openingHours: "11:00 AM - 11:00 PM"
                    });
                }
            });
        }

        if (cafes.length < 10 && fallbackDb.cafes) {
            fallbackDb.cafes.forEach(c => {
                if (!seenNames.has(c.name.toLowerCase())) {
                    seenNames.add(c.name.toLowerCase());
                    cafes.push({
                        ...c,
                        distance: "1.8 km",
                        distanceNum: 1.8,
                        coords: [c.lat, c.lng],
                        latitude: c.lat,
                        longitude: c.lng,
                        mapsLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.name + ' ' + destinationName)}`,
                        openingHours: "08:00 AM - 10:00 PM"
                    });
                }
            });
        }

        if (attractions.length < 20 && fallbackDb.attractions) {
            fallbackDb.attractions.forEach(a => {
                if (!seenNames.has(a.name.toLowerCase())) {
                    seenNames.add(a.name.toLowerCase());
                    attractions.push({
                        ...a,
                        distance: "4.0 km",
                        distanceNum: 4.0,
                        coords: [a.lat, a.lng],
                        latitude: a.lat,
                        longitude: a.lng,
                        mapsLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a.name + ' ' + destinationName)}`,
                        openingHours: a.openingTime || "09:00 AM - 06:00 PM",
                        estimatedDuration: "2 Hours"
                    });
                }
            });
        }
    }

    // Sort by distance
    hotels.sort((a, b) => a.distanceNum - b.distanceNum);
    restaurants.sort((a, b) => a.distanceNum - b.distanceNum);
    attractions.sort((a, b) => a.distanceNum - b.distanceNum);

    const nearestAirport = airports.length > 0 ? airports[0] : (fallbackDb?.nearestAirport || {
        name: `${destinationName} Airport`,
        distance: "25.0 km",
        iataCode: destinationName.slice(0, 3).toUpperCase()
    });

    const nearestRailway = railway.length > 0 ? railway[0] : (fallbackDb?.nearestRailway || {
        name: `${destinationName} Junction Railway Station`,
        distance: "5.0 km"
    });

    const nearestBus = bus.length > 0 ? bus[0] : (fallbackDb?.nearestBus || {
        name: `${destinationName} Central Bus Terminal`,
        distance: "3.0 km"
    });

    const payload = {
        destinationName,
        coords: [lat, lng],
        lat,
        lng,
        hotels: hotels.slice(0, 20),
        restaurants: restaurants.slice(0, 35),
        cafes: cafes.slice(0, 25),
        attractions: attractions.slice(0, 50),
        museums: museums.slice(0, 15),
        hospitals: hospitals.slice(0, 6),
        fuel: fuel.slice(0, 6),
        parking: parking.slice(0, 6),
        nearestAirport,
        nearestRailway,
        nearestBus
    };

    overpassCacheMap.set(cacheKey, payload);
    return payload;
};

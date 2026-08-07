import axios from "axios";

// Exhaustive pre-loaded Worldwide & Indian Cities, Regions & Destinations
export const WORLDWIDE_DESTINATIONS = [
    // Top Global Cities & Destinations
    { name: "Paris", state: "Île-de-France", country: "France" },
    { name: "Tokyo", state: "Tokyo Prefecture", country: "Japan" },
    { name: "Kyoto", state: "Kyoto Prefecture", country: "Japan" },
    { name: "London", state: "Greater London", country: "United Kingdom" },
    { name: "New York", state: "New York", country: "United States" },
    { name: "Los Angeles", state: "California", country: "United States" },
    { name: "San Francisco", state: "California", country: "United States" },
    { name: "Zurich", state: "Zurich Canton", country: "Switzerland" },
    { name: "Interlaken", state: "Bern Canton", country: "Switzerland" },
    { name: "Geneva", state: "Geneva Canton", country: "Switzerland" },
    { name: "Rome", state: "Lazio", country: "Italy" },
    { name: "Venice", state: "Veneto", country: "Italy" },
    { name: "Florence", state: "Tuscany", country: "Italy" },
    { name: "Barcelona", state: "Catalonia", country: "Spain" },
    { name: "Madrid", state: "Community of Madrid", country: "Spain" },
    { name: "Amsterdam", state: "North Holland", country: "Netherlands" },
    { name: "Berlin", state: "Berlin", country: "Germany" },
    { name: "Munich", state: "Bavaria", country: "Germany" },
    { name: "Dubai", state: "Dubai Emirate", country: "United Arab Emirates" },
    { name: "Abu Dhabi", state: "Abu Dhabi Emirate", country: "United Arab Emirates" },
    { name: "Singapore", state: "Singapore", country: "Singapore" },
    { name: "Bangkok", state: "Bangkok", country: "Thailand" },
    { name: "Phuket", state: "Phuket Province", country: "Thailand" },
    { name: "Bali", state: "Bali Province", country: "Indonesia" },
    { name: "Kuala Lumpur", state: "Federal Territory", country: "Malaysia" },
    { name: "Seoul", state: "Seoul Capital Area", country: "South Korea" },
    { name: "Sydney", state: "New South Wales", country: "Australia" },
    { name: "Melbourne", state: "Victoria", country: "Australia" },
    { name: "Auckland", state: "Auckland Region", country: "New Zealand" },
    { name: "Toronto", state: "Ontario", country: "Canada" },
    { name: "Vancouver", state: "British Columbia", country: "Canada" },
    { name: "Cairo", state: "Cairo Governorate", country: "Egypt" },
    { name: "Cape Town", state: "Western Cape", country: "South Africa" },
    { name: "Rio de Janeiro", state: "Rio de Janeiro", country: "Brazil" },
    { name: "Buenos Aires", state: "Buenos Aires", country: "Argentina" },
    { name: "Istanbul", state: "Marmara", country: "Turkey" },
    { name: "Reykjavik", state: "Capital Region", country: "Iceland" },
    { name: "Kathmandu", state: "Bagmati Province", country: "Nepal" },
    { name: "Male", state: "Kaafu Atoll", country: "Maldives" },
    { name: "Colombo", state: "Western Province", country: "Sri Lanka" },

    // Indian Cities & Major Destinations
    { name: "Kedarnath", state: "Uttarakhand", country: "India" },
    { name: "Kedarnath Wildlife Sanctuary", state: "Uttarakhand", country: "India" },
    { name: "Kedarnath Valley", state: "Uttarakhand", country: "India" },
    { name: "Badrinath", state: "Uttarakhand", country: "India" },
    { name: "Manali", state: "Himachal Pradesh", country: "India" },
    { name: "Shimla", state: "Himachal Pradesh", country: "India" },
    { name: "Dharamshala", state: "Himachal Pradesh", country: "India" },
    { name: "Spiti Valley", state: "Himachal Pradesh", country: "India" },
    { name: "Jaipur", state: "Rajasthan", country: "India" },
    { name: "Udaipur", state: "Rajasthan", country: "India" },
    { name: "Jodhpur", state: "Rajasthan", country: "India" },
    { name: "Jaisalmer", state: "Rajasthan", country: "India" },
    { name: "Goa", state: "Goa", country: "India" },
    { name: "Panaji", state: "Goa", country: "India" },
    { name: "Calangute", state: "Goa", country: "India" },
    { name: "Baga", state: "Goa", country: "India" },
    { name: "Mumbai", state: "Maharashtra", country: "India" },
    { name: "Pune", state: "Maharashtra", country: "India" },
    { name: "Lonavala", state: "Maharashtra", country: "India" },
    { name: "Mahabaleshwar", state: "Maharashtra", country: "India" },
    { name: "Delhi", state: "Delhi NCR", country: "India" },
    { name: "New Delhi", state: "Delhi NCR", country: "India" },
    { name: "Ahmedabad", state: "Gujarat", country: "India" },
    { name: "Kathlal", state: "Gujarat", country: "India" },
    { name: "Surat", state: "Gujarat", country: "India" },
    { name: "Vadodara", state: "Gujarat", country: "India" },
    { name: "Rann of Kutch", state: "Gujarat", country: "India" },
    // Indian Hill Stations & Regional Destinations
    { name: "Saputara", state: "Gujarat", country: "India" },
    { name: "Wilson Hills", state: "Gujarat", country: "India" },
    { name: "Matheran", state: "Maharashtra", country: "India" },
    { name: "Mahabaleshwar", state: "Maharashtra", country: "India" },
    { name: "Lonavala", state: "Maharashtra", country: "India" },
    { name: "Panchgani", state: "Maharashtra", country: "India" },
    { name: "Mount Abu", state: "Rajasthan", country: "India" },
    { name: "Tokyo Station", state: "Tokyo Prefecture", country: "Japan", icon: "🚆", type: "Railway Station" },
    { name: "Tokyo Disneyland", state: "Chiba", country: "Japan", icon: "🏰", type: "Theme Park" },
    { name: "Tokyo Tower", state: "Tokyo Prefecture", country: "Japan", icon: "🗼", type: "Landmark" },
    { name: "Tokyo Skytree", state: "Tokyo Prefecture", country: "Japan", icon: "🗼", type: "Landmark" },
    { name: "Mount Fuji", state: "Shizuoka", country: "Japan", icon: "🗻", type: "Mountain / Volcano" },
    { name: "Gir National Park", state: "Gujarat", country: "India", icon: "🦁", type: "National Park / Wildlife" },
    { name: "Taj Mahal", state: "Agra, Uttar Pradesh", country: "India", icon: "🕌", type: "UNESCO Landmark" },
    { name: "Statue of Unity", state: "Kevadia, Gujarat", country: "India", icon: "🗿", type: "Landmark" },
    { name: "Grand Canyon National Park", state: "Arizona", country: "United States", icon: "🏞️", type: "National Park" },
    { name: "Sardar Vallabhbhai Patel International Airport", state: "Ahmedabad, Gujarat", country: "India", icon: "✈️", type: "Airport" },
    { name: "Maharana Pratap Airport", state: "Udaipur, Rajasthan", country: "India", icon: "✈️", type: "Airport" },
    { name: "Nadiad Junction Railway Station", state: "Gujarat", country: "India", icon: "🚆", type: "Railway Station" },
    { name: "Ranthambore National Park", state: "Rajasthan", country: "India", icon: "🐅", type: "National Park" },
    { name: "Jim Corbett National Park", state: "Uttarakhand", country: "India", icon: "🌲", type: "National Park" },
    { name: "Ajanta Caves", state: "Maharashtra", country: "India", icon: "🏛️", type: "UNESCO Landmark" },
    { name: "Ellora Caves", state: "Maharashtra", country: "India", icon: "🏛️", type: "UNESCO Landmark" },
    { name: "Sapporo", state: "Hokkaido", country: "Japan" },
    { name: "San Francisco", state: "California", country: "United States" },
    { name: "San Diego", state: "California", country: "United States" },
    { name: "Salzburg", state: "Salzburg", country: "Austria" },
    { name: "Santorini", state: "South Aegean", country: "Greece" },
    { name: "Santiago", state: "Santiago Metropolitan", country: "Chile" },
    { name: "Kathmandu Valley", state: "Bagmati Province", country: "Nepal" },
    { name: "Kathmandu Airport", state: "Bagmati Province", country: "Nepal" },
    { name: "Swiss Alps", state: "Bern Canton", country: "Switzerland" }
];

export const INDIAN_LOCATIONS = WORLDWIDE_DESTINATIONS;

// In-Memory Search Query Cache
const searchCacheMap = new Map();

/**
 * Levenshtein distance calculation for fuzzy matching typos
 */
const getLevenshteinDistance = (a, b) => {
    if (!a || !b) return 999;
    const matrix = [];
    for (let i = 0; i <= b.length; i++) matrix[i] = [i];
    for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1,
                    Math.min(matrix[i][j - 1] + 1, matrix[i - 1][j] + 1)
                );
            }
        }
    }
    return matrix[b.length][a.length];
};

/**
 * Find fuzzy spelling suggestion for typos (e.g. manli -> Manali, lodon -> London, pariss -> Paris)
 */
export const findSpellingSuggestion = (query, currentResults = []) => {
    if (!query || query.trim().length < 3) return null;
    const q = query.trim().toLowerCase();

    // Skip if exact prefix match exists in results
    const hasExact = currentResults.some(r => r.name.toLowerCase() === q || r.name.toLowerCase().startsWith(q));
    if (hasExact) return null;

    let bestMatch = null;
    let minDistance = 999;

    const datasetToSearch = [...WORLDWIDE_DESTINATIONS, ...currentResults];

    for (const item of datasetToSearch) {
        const itemLower = item.name.toLowerCase();
        const dist = getLevenshteinDistance(q, itemLower);
        
        const maxAllowed = q.length <= 4 ? 1 : q.length <= 8 ? 2 : 3;

        if (dist <= maxAllowed && dist < minDistance) {
            minDistance = dist;
            bestMatch = item;
        }
    }

    if (bestMatch && minDistance > 0) {
        const stateStr = bestMatch.state ? `${bestMatch.state}, ` : "";
        return {
            correctedName: bestMatch.name,
            fullDisplayText: `${bestMatch.name}, ${stateStr}${bestMatch.country}`,
            item: bestMatch
        };
    }

    return null;
};

// Country Flag Emoji Map
const COUNTRY_FLAG_MAP = {
    "Japan": "🇯🇵",
    "France": "🇫🇷",
    "United Kingdom": "🇬🇧",
    "United States": "🇺🇸",
    "Switzerland": "🇨🇭",
    "Italy": "🇮🇹",
    "Spain": "🇪🇸",
    "Netherlands": "🇳🇱",
    "Germany": "🇩🇪",
    "United Arab Emirates": "🇦🇪",
    "Singapore": "🇸🇬",
    "Thailand": "🇹🇭",
    "Indonesia": "🇮🇩",
    "Malaysia": "🇲🇾",
    "South Korea": "🇰🇷",
    "Australia": "🇦🇺",
    "New Zealand": "🇳🇿",
    "Canada": "🇨🇦",
    "Egypt": "🇪🇬",
    "South Africa": "🇿🇦",
    "Brazil": "🇧🇷",
    "Argentina": "🇦🇷",
    "Turkey": "🇹🇷",
    "Iceland": "🇮🇸",
    "Nepal": "🇳🇵",
    "Maldives": "🇲🇻",
    "Sri Lanka": "🇱🇰",
    "India": "🇮🇳",
    "Philippines": "🇵🇭",
    "Bahrain": "🇧🇭",
    "Morocco": "🇲🇦"
};

const COUNTRY_CODE_MAP = {
    "India": "IN",
    "Japan": "JP",
    "France": "FR",
    "United Kingdom": "GB",
    "United States": "US",
    "Switzerland": "CH",
    "Italy": "IT",
    "Spain": "ES",
    "Netherlands": "NL",
    "Germany": "DE",
    "United Arab Emirates": "AE",
    "Singapore": "SG",
    "Thailand": "TH",
    "Indonesia": "ID",
    "Malaysia": "MY",
    "South Korea": "KR",
    "Australia": "AU",
    "New Zealand": "NZ",
    "Canada": "CA",
    "Egypt": "EG",
    "South Africa": "ZA",
    "Brazil": "BR",
    "Argentina": "AR",
    "Turkey": "TR",
    "Iceland": "IS",
    "Nepal": "NP",
    "Maldives": "MV",
    "Sri Lanka": "LK",
    "Philippines": "PH",
    "Bahrain": "BH",
    "Morocco": "MA"
};

export const getCountryFlagEmoji = (country = "") => {
    if (!country) return "🌐";
    for (const [key, flag] of Object.entries(COUNTRY_FLAG_MAP)) {
        if (country.toLowerCase().includes(key.toLowerCase())) return flag;
    }
    return "🌍";
};

export const getCountryCode = (country = "") => {
    if (!country) return "WW";
    for (const [key, code] of Object.entries(COUNTRY_CODE_MAP)) {
        if (country.toLowerCase().includes(key.toLowerCase())) return code;
    }
    return country.trim().slice(0, 2).toUpperCase() || "WW";
};

export const TRENDING_DESTINATIONS = [
    { name: "Tokyo", state: "Tokyo Prefecture", country: "Japan", countryCode: "JP", flag: "🇯🇵", lat: 35.6762, lng: 139.6503, icon: "🏙️", currency: "JPY", timezone: "JST (+9)", airport: "Haneda / Narita (HND/NRT)" },
    { name: "Paris", state: "Île-de-France", country: "France", countryCode: "FR", flag: "🇫🇷", lat: 48.8566, lng: 2.3522, icon: "🗼", currency: "EUR", timezone: "CET (+1)", airport: "Charles de Gaulle (CDG)" },
    { name: "Dubai", state: "Dubai Emirate", country: "United Arab Emirates", countryCode: "AE", flag: "🇦🇪", lat: 25.2048, lng: 55.2708, icon: "🌆", currency: "AED", timezone: "GST (+4)", airport: "Dubai International (DXB)" },
    { name: "Singapore", state: "Singapore", country: "Singapore", countryCode: "SG", flag: "🇸🇬", lat: 1.3521, lng: 103.8198, icon: "🦁", currency: "SGD", timezone: "SGT (+8)", airport: "Changi Airport (SIN)" },
    { name: "Rome", state: "Lazio", country: "Italy", countryCode: "IT", flag: "🇮🇹", lat: 41.9028, lng: 12.4964, icon: "🏛️", currency: "EUR", timezone: "CET (+1)", airport: "Fiumicino Airport (FCO)" },
    { name: "Bangkok", state: "Bangkok", country: "Thailand", countryCode: "TH", flag: "🇹🇭", lat: 13.7563, lng: 100.5018, icon: "🛕", currency: "THB", timezone: "ICT (+7)", airport: "Suvarnabhumi (BKK)" },
    { name: "London", state: "Greater London", country: "United Kingdom", countryCode: "GB", flag: "🇬🇧", lat: 51.5074, lng: -0.1278, icon: "🎡", currency: "GBP", timezone: "GMT (+0)", airport: "Heathrow Airport (LHR)" },
    { name: "Sydney", state: "New South Wales", country: "Australia", countryCode: "AU", flag: "🇦🇺", lat: -33.8688, lng: 151.2093, icon: "🦘", currency: "AUD", timezone: "AEST (+10)", airport: "Kingsford Smith (SYD)" },
    { name: "Goa", state: "Goa", country: "India", countryCode: "IN", flag: "🇮🇳", lat: 15.2993, lng: 74.124, icon: "🏖️", currency: "INR", timezone: "IST (+5:30)", airport: "Mopa / Dabolim (GOX/GOI)" },
    { name: "New York", state: "New York", country: "United States", countryCode: "US", flag: "🇺🇸", lat: 40.7128, lng: -74.006, icon: "🗽", currency: "USD", timezone: "EST (-5)", airport: "JFK / LaGuardia (JFK/LGA)" }
];

export const getRecentSearches = () => {
    try {
        const data = localStorage.getItem("tm_recent_searches");
        return data ? JSON.parse(data) : [];
    } catch (e) {
        return [];
    }
};

export const saveRecentSearch = (item) => {
    if (!item || !item.name) return;
    try {
        const current = getRecentSearches();
        const filtered = current.filter(i => i.name.toLowerCase() !== item.name.toLowerCase());
        const updated = [item, ...filtered].slice(0, 5);
        localStorage.setItem("tm_recent_searches", JSON.stringify(updated));
    } catch (e) {
        console.warn("Save recent search failed:", e.message);
    }
};

/**
 * Search locations WORLDWIDE using unconstrained free APIs (Photon Komoot / OpenStreetMap Nominatim)
 * with in-memory caching, signal cancellation, and local fallback
 */
export const searchIndianLocations = async (query, signal) => {
    if (!query || query.trim().length < 1) {
        return WORLDWIDE_DESTINATIONS.slice(0, 15).map(item => ({
            ...item,
            flag: getCountryFlagEmoji(item.country),
            icon: item.country === "India" ? "📍" : "🌍"
        }));
    }

    const q = query.trim().toLowerCase();

    if (searchCacheMap.has(q)) {
        return searchCacheMap.get(q);
    }

    const computeRelevance = (item) => {
        const nameLower = item.name.toLowerCase();
        const stateLower = (item.state || "").toLowerCase();
        const countryLower = (item.country || "").toLowerCase();

        // Exact match
        if (nameLower === q) return 1000;
        // Exact prefix match on name
        if (nameLower.startsWith(q)) return 800 - nameLower.length;
        // Word boundary prefix match
        const words = nameLower.split(" ");
        if (words.some(w => w.startsWith(q))) return 600 - nameLower.length;
        // State or country prefix match
        if (stateLower.startsWith(q) || countryLower.startsWith(q)) return 400;
        // Substring match
        if (nameLower.includes(q)) return 300 - nameLower.indexOf(q);

        // Levenshtein fuzzy matching for typos (e.g. saputra -> Saputara, tokiyo -> Tokyo)
        if (q.length >= 3) {
            const dist = getLevenshteinDistance(q, nameLower);
            const maxAllowed = q.length <= 4 ? 1 : q.length <= 8 ? 2 : 3;
            if (dist <= maxAllowed) return 200 - dist * 40;
        }

        return 0;
    };

    // Filter local fast matches first with relevance score > 0
    const localMatches = WORLDWIDE_DESTINATIONS.map(loc => {
        const score = computeRelevance(loc);
        return {
            ...loc,
            relevanceScore: score,
            flag: getCountryFlagEmoji(loc.country),
            icon: loc.country === "India" ? "📍" : "🌍"
        };
    }).filter(loc => loc.relevanceScore > 0);

    try {
        // Worldwide search query without country constraint
        const photonUrl = `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=12`;
        const res = await axios.get(photonUrl, { timeout: 4000, signal });

        if (res.data && res.data.features && res.data.features.length > 0) {
            const apiResults = res.data.features.map((feat) => {
                const p = feat.properties || {};
                const name = p.name || p.city || p.town || p.state || query;
                const district = p.district || p.county || p.city || "";
                const state = p.state || p.county || "";
                const country = p.country || "Worldwide";
                const countryCode = (p.countrycode || getCountryCode(country)).toUpperCase();
                const tempItem = { name, state, country, district, countryCode };
                const score = computeRelevance(tempItem) || 150;

                return {
                    name,
                    district: district !== name ? district : "",
                    state: state !== name ? state : "",
                    country,
                    countryCode,
                    relevanceScore: score,
                    flag: getCountryFlagEmoji(country),
                    icon: p.type === "city" ? "🏙️" : country === "India" ? "📍" : "🌍",
                    lat: feat.geometry?.coordinates?.[1],
                    lng: feat.geometry?.coordinates?.[0],
                    isApi: true
                };
            });

            const combined = [...localMatches];
            apiResults.forEach((apiItem) => {
                if (!combined.some((item) => item.name.toLowerCase() === apiItem.name.toLowerCase())) {
                    combined.push(apiItem);
                }
            });

            const finalResults = combined.sort((a, b) => b.relevanceScore - a.relevanceScore).slice(0, 15);
            searchCacheMap.set(q, finalResults);
            return finalResults;
        }
    } catch (err) {
        console.warn("[Worldwide Search API Notice]:", err.message);
    }

    try {
        // Fallback Worldwide Nominatim API
        const nomUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&addressdetails=1&limit=10`;
        const nomRes = await axios.get(nomUrl, {
            headers: { "User-Agent": "TravelMindAI/1.0 (https://travelmind.ai; travelmindai2407@gmail.com)" },
            timeout: 4000
        });

        if (nomRes.data && nomRes.data.length > 0) {
            const apiResults = nomRes.data.map((item) => {
                const addr = item.address || {};
                const mainName = item.name || addr.city || addr.town || addr.village || addr.state || query;
                const districtName = addr.county || addr.district || addr.state_district || "";
                const stateName = addr.state || "";
                const countryName = addr.country || "Worldwide";
                const countryCode = (addr.country_code || getCountryCode(countryName)).toUpperCase();

                return {
                    name: mainName,
                    district: districtName !== mainName ? districtName : "",
                    state: stateName !== mainName ? stateName : "",
                    country: countryName,
                    countryCode,
                    flag: getCountryFlagEmoji(countryName),
                    icon: countryName === "India" ? "📍" : "🌍",
                    lat: parseFloat(item.lat),
                    lng: parseFloat(item.lon),
                    isApi: true
                };
            });

            const combined = [...localMatches];
            apiResults.forEach((apiItem) => {
                if (!combined.some((item) => item.name.toLowerCase() === apiItem.name.toLowerCase())) {
                    combined.push(apiItem);
                }
            });

            const finalResults = combined.slice(0, 15);
            searchCacheMap.set(q, finalResults);
            return finalResults;
        }
    } catch (nErr) {
        console.warn("[Nominatim Worldwide Search Notice]:", nErr.message);
    }

    searchCacheMap.set(q, localMatches);
    return localMatches;
};

/**
 * Reverse geocode user coordinates to get city/location worldwide
 */
export const reverseGeocodeIndia = async (lat, lng) => {
    try {
        const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&addressdetails=1`;
        const res = await axios.get(url, {
            headers: { "User-Agent": "TravelMindAI/1.0 (https://travelmind.ai; travelmindai2407@gmail.com)" },
            timeout: 5000
        });
        if (res.data && res.data.address) {
            const addr = res.data.address;
            const city = addr.city || addr.town || addr.village || addr.county || addr.state_district || addr.state || "Worldwide";
            const state = addr.state || "";
            const country = addr.country || "Worldwide";

            return {
                city,
                state,
                country,
                fullAddress: res.data.display_name
            };
        }
    } catch (err) {
        console.warn("Reverse geocoding notice:", err.message);
    }
    return null;
};

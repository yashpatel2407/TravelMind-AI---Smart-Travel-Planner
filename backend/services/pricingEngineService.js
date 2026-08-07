/**
 * Dynamic Travel Pricing Engine
 * Calculates real-market flight costs, hotel rates, daily food expenses, local transit,
 * visa fees, travel insurance, attraction fees, currency conversion, and 3-tier package budgets.
 */

// Comprehensive Geographic & Currency Catalog for Domestic & Worldwide Destinations
const WORLDWIDE_DESTINATIONS_MAP = {
    // Domestic India Cities
    "ahmedabad": { lat: 23.0225, lng: 72.5714, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "mumbai": { lat: 19.0760, lng: 72.8777, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "delhi": { lat: 28.6139, lng: 77.2090, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "new delhi": { lat: 28.6139, lng: 77.2090, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "bengaluru": { lat: 12.9716, lng: 77.5946, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "chennai": { lat: 13.0827, lng: 80.2707, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "kolkata": { lat: 22.5726, lng: 88.3639, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "hyderabad": { lat: 17.3850, lng: 78.4867, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "goa": { lat: 15.2993, lng: 74.1240, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "jaipur": { lat: 26.9124, lng: 75.7873, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "udaipur": { lat: 24.5854, lng: 73.7125, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "manali": { lat: 32.2432, lng: 77.1892, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "shimla": { lat: 31.1048, lng: 77.1734, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "srinagar": { lat: 34.0837, lng: 74.7973, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "leh": { lat: 34.1526, lng: 77.5771, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "kedarnath": { lat: 30.7346, lng: 79.0669, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "kathlal": { lat: 22.9566, lng: 73.0163, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "varanasi": { lat: 25.3176, lng: 82.9739, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "amritsar": { lat: 31.6340, lng: 74.8723, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "agra": { lat: 27.1767, lng: 78.0081, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "rishikesh": { lat: 30.0869, lng: 78.2676, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "haridwar": { lat: 29.9457, lng: 78.1642, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "pune": { lat: 18.5204, lng: 73.8567, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "surat": { lat: 21.1702, lng: 72.8311, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "vadodara": { lat: 22.3072, lng: 73.1812, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "rajkot": { lat: 22.3039, lng: 70.8022, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "indore": { lat: 22.7196, lng: 75.8577, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "bhopal": { lat: 23.2599, lng: 77.4126, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "nagpur": { lat: 21.1458, lng: 79.0882, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "nashik": { lat: 20.0059, lng: 73.7898, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "lucknow": { lat: 26.8467, lng: 80.9462, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "kanpur": { lat: 26.4499, lng: 80.3319, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "prayagraj": { lat: 25.4358, lng: 81.8463, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "ayodhya": { lat: 26.7922, lng: 82.1998, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "jodhpur": { lat: 26.2389, lng: 73.0243, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "jaisalmer": { lat: 26.9157, lng: 70.9083, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "pushkar": { lat: 26.4888, lng: 74.5509, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "mount abu": { lat: 24.5926, lng: 72.7156, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "kochi": { lat: 9.9312, lng: 76.2673, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "munnar": { lat: 10.0889, lng: 77.0595, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "alleppey": { lat: 9.4981, lng: 76.3388, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "wayanad": { lat: 11.6854, lng: 76.1320, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "gokarna": { lat: 14.5479, lng: 74.3188, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "hampi": { lat: 15.3350, lng: 76.4600, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "mysore": { lat: 12.2958, lng: 76.6394, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "pondicherry": { lat: 11.9416, lng: 79.8083, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "ooty": { lat: 11.4102, lng: 76.6950, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "darjeeling": { lat: 27.0410, lng: 88.2663, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "gangtok": { lat: 27.3389, lng: 88.6065, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "chandigarh": { lat: 30.7333, lng: 76.7794, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "dehradun": { lat: 30.3165, lng: 78.0322, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "dharamshala": { lat: 32.2190, lng: 76.3234, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },
    "dalhousie": { lat: 32.5401, lng: 75.9863, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" },

    // South Asian Regional Neighbor Cities (Pakistan, Nepal, Bhutan, Sri Lanka, Bangladesh, Maldives)
    "nankana sahib": { lat: 31.4492, lng: 73.7124, country: "Pakistan", isIntl: true, isRegional: true, currency: "PKR", rateToINR: 0.30, tier: "Affordable" },
    "nankana": { lat: 31.4492, lng: 73.7124, country: "Pakistan", isIntl: true, isRegional: true, currency: "PKR", rateToINR: 0.30, tier: "Affordable" },
    "lahore": { lat: 31.5204, lng: 74.3587, country: "Pakistan", isIntl: true, isRegional: true, currency: "PKR", rateToINR: 0.30, tier: "Affordable" },
    "kartarpur": { lat: 32.0833, lng: 75.0167, country: "Pakistan", isIntl: true, isRegional: true, currency: "PKR", rateToINR: 0.30, tier: "Affordable" },
    "kathmandu": { lat: 27.7172, lng: 85.3240, country: "Nepal", isIntl: true, isRegional: true, currency: "NPR", rateToINR: 0.625, tier: "Affordable" },
    "pokhara": { lat: 28.2096, lng: 83.9856, country: "Nepal", isIntl: true, isRegional: true, currency: "NPR", rateToINR: 0.625, tier: "Affordable" },
    "colombo": { lat: 6.9271, lng: 79.8612, country: "Sri Lanka", isIntl: true, isRegional: true, currency: "LKR", rateToINR: 0.27, tier: "Affordable" },
    "male": { lat: 4.1755, lng: 73.5093, country: "Maldives", isIntl: true, isRegional: true, currency: "MVR", rateToINR: 5.4, tier: "Moderate" },
    "thimphu": { lat: 27.4728, lng: 89.6393, country: "Bhutan", isIntl: true, isRegional: true, currency: "BTN", rateToINR: 1.0, tier: "Affordable" },
    "dhaka": { lat: 23.8103, lng: 90.4125, country: "Bangladesh", isIntl: true, isRegional: true, currency: "BDT", rateToINR: 0.76, tier: "Affordable" },

    // International Destinations - North & South America
    "mexico city": { lat: 19.4326, lng: -99.1332, country: "Mexico", isIntl: true, currency: "MXN", rateToINR: 4.85, tier: "Moderate" },
    "mexico": { lat: 19.4326, lng: -99.1332, country: "Mexico", isIntl: true, currency: "MXN", rateToINR: 4.85, tier: "Moderate" },
    "cancun": { lat: 21.1619, lng: -86.8515, country: "Mexico", isIntl: true, currency: "MXN", rateToINR: 4.85, tier: "Moderate" },
    "new york": { lat: 40.7128, lng: -74.0060, country: "United States", isIntl: true, currency: "USD", rateToINR: 83.5, tier: "Very High" },
    "los angeles": { lat: 34.0522, lng: -118.2437, country: "United States", isIntl: true, currency: "USD", rateToINR: 83.5, tier: "Very High" },
    "san francisco": { lat: 37.7749, lng: -122.4194, country: "United States", isIntl: true, currency: "USD", rateToINR: 83.5, tier: "Very High" },
    "chicago": { lat: 41.8781, lng: -87.6298, country: "United States", isIntl: true, currency: "USD", rateToINR: 83.5, tier: "Very High" },
    "toronto": { lat: 43.6532, lng: -79.3832, country: "Canada", isIntl: true, currency: "CAD", rateToINR: 61.5, tier: "High" },
    "vancouver": { lat: 49.2827, lng: -123.1207, country: "Canada", isIntl: true, currency: "CAD", rateToINR: 61.5, tier: "High" },
    "rio de janeiro": { lat: -22.9068, lng: -43.1729, country: "Brazil", isIntl: true, currency: "BRL", rateToINR: 15.2, tier: "Moderate" },
    "buenos aires": { lat: -34.6037, lng: -58.3816, country: "Argentina", isIntl: true, currency: "ARS", rateToINR: 0.09, tier: "Moderate" },

    // International Destinations - Europe & UK
    "paris": { lat: 48.8566, lng: 2.3522, country: "France", isIntl: true, currency: "EUR", rateToINR: 90.5, tier: "Very High" },
    "london": { lat: 51.5074, lng: -0.1278, country: "United Kingdom", isIntl: true, currency: "GBP", rateToINR: 106.0, tier: "Very High" },
    "zurich": { lat: 47.3769, lng: 8.5417, country: "Switzerland", isIntl: true, currency: "CHF", rateToINR: 95.0, tier: "Very High" },
    "rome": { lat: 41.9028, lng: 12.4964, country: "Italy", isIntl: true, currency: "EUR", rateToINR: 90.5, tier: "High" },
    "barcelona": { lat: 41.3851, lng: 2.1734, country: "Spain", isIntl: true, currency: "EUR", rateToINR: 90.5, tier: "High" },
    "amsterdam": { lat: 52.3676, lng: 4.9041, country: "Netherlands", isIntl: true, currency: "EUR", rateToINR: 90.5, tier: "High" },
    "berlin": { lat: 52.5200, lng: 13.4050, country: "Germany", isIntl: true, currency: "EUR", rateToINR: 90.5, tier: "High" },

    // International Destinations - Asia, Middle East & Australia
    "tokyo": { lat: 35.6762, lng: 139.6503, country: "Japan", isIntl: true, currency: "JPY", rateToINR: 0.56, tier: "Very High" },
    "kyoto": { lat: 35.0116, lng: 135.7681, country: "Japan", isIntl: true, currency: "JPY", rateToINR: 0.56, tier: "Very High" },
    "singapore": { lat: 1.3521, lng: 103.8198, country: "Singapore", isIntl: true, currency: "SGD", rateToINR: 62.0, tier: "Very High" },
    "dubai": { lat: 25.2048, lng: 55.2708, country: "United Arab Emirates", isIntl: true, currency: "AED", rateToINR: 22.7, tier: "High" },
    "bangkok": { lat: 13.7563, lng: 100.5018, country: "Thailand", isIntl: true, currency: "THB", rateToINR: 2.35, tier: "Affordable" },
    "bali": { lat: -8.4095, lng: 115.1889, country: "Indonesia", isIntl: true, currency: "IDR", rateToINR: 0.00535, tier: "Affordable" },
    "sydney": { lat: -33.8688, lng: 151.2093, country: "Australia", isIntl: true, currency: "AUD", rateToINR: 54.5, tier: "Very High" },
    "melbourne": { lat: -37.8136, lng: 144.9631, country: "Australia", isIntl: true, currency: "AUD", rateToINR: 54.5, tier: "Very High" }
};

/**
 * Haversine formula to compute distance in kilometers
 */
const calculateHaversineKm = (lat1, lon1, lat2, lon2) => {
    if (!lat1 || !lon1 || !lat2 || !lon2) return 500;
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return parseFloat((R * c).toFixed(0));
};

/**
 * Resolve destination details & check international status dynamically
 */
export const resolveCityCoords = (cityName) => {
    if (!cityName || typeof cityName !== "string") {
        return { lat: 20.5937, lng: 78.9629, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" };
    }
    const norm = cityName.toLowerCase().trim();

    for (const [key, val] of Object.entries(WORLDWIDE_DESTINATIONS_MAP)) {
        if (norm === key || norm.includes(key) || key.includes(norm)) {
            return val;
        }
    }

    // Dynamic International & Domestic Detection for any unlisted city
    const indianKeywords = [
        "india", "pakistan", "nepal", "bhutan", "sri lanka", "bangladesh", "maldives", "myanmar",
        "gujarat", "maharashtra", "rajasthan", "karnataka", "kerala", "tamil nadu", "punjab", "haryana",
        "uttar pradesh", "uttarakhand", "himachal", "kashmir", "ladakh", "sahib", "gurdwara", "dham", "mandir",
        "ahmedabad", "mumbai", "delhi", "bengaluru", "chennai", "kolkata", "hyderabad", "goa", "jaipur", "udaipur",
        "manali", "shimla", "srinagar", "leh", "kedarnath", "kathlal", "varanasi", "amritsar", "nankana", "lahore",
        "kartarpur", "agra", "rishikesh", "haridwar", "pune", "surat", "vadodara", "rajkot", "indore", "bhopal"
    ];
    const isDomesticOrRegional = indianKeywords.some(k => norm.includes(k));

    if (!isDomesticOrRegional) {
        return {
            lat: 40.7128,
            lng: -74.0060,
            country: cityName,
            isIntl: true,
            isRegional: false,
            currency: "USD",
            rateToINR: 83.5,
            tier: "Moderate"
        };
    }

    // Default for unlisted domestic / regional South Asian locations: Central India coordinates
    return { lat: 25.0000, lng: 78.0000, country: "India", isIntl: false, isRegional: true, currency: "INR", rateToINR: 1.0, tier: "Domestic" };
};

/**
 * Calculate dynamic flight prices (Economy vs Business)
 */
export const calculateDynamicFlightPrice = (originName, destinationName, travelStyle = "Leisure") => {
    const orig = resolveCityCoords(originName);
    const dest = resolveCityCoords(destinationName);

    const distKm = calculateHaversineKm(orig.lat, orig.lng, dest.lat, dest.lng);
    const isInternational = (dest.isIntl && !dest.isRegional) || distKm > 3000;
    const isRegionalIntl = dest.isIntl && dest.isRegional;

    let economyPrice = 4500;
    let businessPrice = 14000;

    if (isInternational) {
        if (distKm > 8000) {
            // Transcontinental / Long-haul (e.g., India to USA, Canada, Australia, South America)
            economyPrice = 65000 + Math.round((distKm - 8000) * 3);
            businessPrice = 180000 + Math.round((distKm - 8000) * 8);
        } else if (distKm > 4000) {
            // Medium-haul International (e.g., Europe, UK, Japan)
            economyPrice = 38000 + Math.round((distKm - 4000) * 2.5);
            businessPrice = 95000 + Math.round((distKm - 4000) * 6);
        } else {
            // Short-haul International (e.g., Dubai, Thailand, Singapore, Bali)
            economyPrice = 15000 + Math.round(distKm * 2.5);
            businessPrice = 42000 + Math.round(distKm * 5);
        }
    } else if (isRegionalIntl) {
        // Regional Neighbor Flights/Transit (e.g., India -> Pakistan, Nepal, Sri Lanka, Bhutan)
        economyPrice = 4500 + Math.round(distKm * 2.0);
        businessPrice = 12500 + Math.round(distKm * 4.5);
    } else {
        // Domestic India Flights / Transit
        if (distKm < 500) {
            economyPrice = 2200;
            businessPrice = 7500;
        } else if (distKm < 1500) {
            economyPrice = 4200;
            businessPrice = 12500;
        } else {
            economyPrice = 5800;
            businessPrice = 16500;
        }
    }

    const isLuxuryTier = travelStyle === "Luxury" || travelStyle === "Business";
    const chosenFlightCost = isLuxuryTier ? businessPrice : economyPrice;

    return {
        isInternational,
        isRegionalIntl,
        distanceKm: distKm,
        lowestEconomy: `₹${economyPrice.toLocaleString('en-IN')}`,
        businessClass: `₹${businessPrice.toLocaleString('en-IN')}`,
        chosenFlightCost,
        routeSummary: `${originName} ➔ ${destinationName} (${distKm.toLocaleString()} km)`
    };
};

/**
 * Calculate dynamic hotel nightly rates by country tier
 */
export const calculateDynamicHotelRate = (destinationName, budgetTier = "Medium", travelStyle = "Leisure") => {
    const dest = resolveCityCoords(destinationName);
    const isIntl = dest.isIntl && !dest.isRegional;
    const isRegional = dest.isRegional;
    const countryTier = dest.tier || "Domestic";

    let budgetHostel = 900;
    let standardHotel = 2800;
    let luxuryResort = 12000;

    if (isIntl) {
        if (countryTier === "Very High") {
            budgetHostel = 3800;
            standardHotel = 9500;
            luxuryResort = 32000;
        } else if (countryTier === "Affordable") {
            budgetHostel = 1200;
            standardHotel = 3500;
            luxuryResort = 14000;
        } else {
            // Moderate Country Tier (e.g. Mexico, Dubai, Italy, Spain, Canada)
            budgetHostel = 2400;
            standardHotel = 6500;
            luxuryResort = 22000;
        }
    } else if (isRegional) {
        budgetHostel = 1000;
        standardHotel = 3200;
        luxuryResort = 14000;
    }

    let selectedRate = standardHotel;
    let categoryName = "3-Star Standard Hotel";

    if (budgetTier === "Low" || travelStyle === "Backpacking") {
        selectedRate = budgetHostel;
        categoryName = "Hostel / Guesthouse";
    } else if (budgetTier === "Luxury" || travelStyle === "Luxury" || travelStyle === "Honeymoon") {
        selectedRate = luxuryResort;
        categoryName = "5-Star Luxury Resort";
    }

    return {
        budgetHostel: `₹${budgetHostel.toLocaleString('en-IN')}/night`,
        standardHotel: `₹${standardHotel.toLocaleString('en-IN')}/night`,
        luxuryResort: `₹${luxuryResort.toLocaleString('en-IN')}/night`,
        selectedRate,
        categoryName
    };
};

/**
 * Parse person count integer from string descriptor
 */
const parseTravelersCount = (travelerCategory, customCount) => {
    if (typeof customCount === "number" && customCount > 0) return customCount;
    if (typeof travelerCategory === "number" && travelerCategory > 0) return travelerCategory;
    const cat = String(travelerCategory || "").toLowerCase();
    if (cat.includes("2") || cat.includes("couple") || cat.includes("duo")) return 2;
    if (cat.includes("family") || cat.includes("4")) return 4;
    if (cat.includes("group") || cat.includes("6")) return 6;
    return 1; // Solo default
};

/**
 * Calculate complete dynamic travel budget (Flights, Hotels, Food, Transit, Visa, Insurance, Currency Conversion)
 */
export const calculateComprehensiveTravelBudget = ({
    originName = "Ahmedabad",
    destinationName = "Mexico City",
    days = 3,
    budgetTier = "Medium",
    travelStyle = "Leisure",
    travelType = "Solo",
    travelersCount: rawTravelersCount,
    attractionsList = []
}) => {
    const numDays = Math.max(1, parseInt(days) || 3);
    const count = parseTravelersCount(travelType, rawTravelersCount);

    const destMeta = resolveCityCoords(destinationName);
    const flightInfo = calculateDynamicFlightPrice(originName, destinationName, travelStyle);
    const hotelInfo = calculateDynamicHotelRate(destinationName, budgetTier, travelStyle);

    const isIntl = flightInfo.isInternational;
    const isRegional = destMeta.isRegional;
    const countryTier = destMeta.tier || "Domestic";

    // Daily per-person food cost
    let dailyFoodCostPerPerson = 900;
    if (isIntl) {
        if (countryTier === "Very High") dailyFoodCostPerPerson = budgetTier === "Luxury" ? 9500 : budgetTier === "Low" ? 2200 : 4500;
        else if (countryTier === "Affordable") dailyFoodCostPerPerson = budgetTier === "Luxury" ? 4500 : budgetTier === "Low" ? 800 : 1800;
        else dailyFoodCostPerPerson = budgetTier === "Luxury" ? 7500 : budgetTier === "Low" ? 1400 : 2800;
    } else {
        dailyFoodCostPerPerson = budgetTier === "Luxury" ? 3500 : budgetTier === "Low" ? 400 : 900;
    }

    // Daily per-room/cab local transit & commute
    let dailyTransitCostPerVehicle = 600;
    if (isIntl) {
        if (countryTier === "Very High") dailyTransitCostPerVehicle = budgetTier === "Luxury" ? 6500 : budgetTier === "Low" ? 1000 : 2800;
        else if (countryTier === "Affordable") dailyTransitCostPerVehicle = budgetTier === "Luxury" ? 2500 : budgetTier === "Low" ? 400 : 900;
        else dailyTransitCostPerVehicle = budgetTier === "Luxury" ? 4500 : budgetTier === "Low" ? 600 : 1500;
    } else {
        dailyTransitCostPerVehicle = budgetTier === "Luxury" ? 2000 : budgetTier === "Low" ? 200 : 600;
    }

    // Admission passes per person
    let attractionTicketsPerPerson = isIntl ? (numDays * 1200) : (numDays * 350);

    const isShortDomesticDrive = !isIntl && flightInfo.distanceKm < 300;
    const baseTravelCostPerPerson = isShortDomesticDrive ? 600 : flightInfo.chosenFlightCost;

    // Scale by person count & duration
    const totalFlightCost = baseTravelCostPerPerson * count;
    const roomCount = Math.ceil(count / 2);
    const totalHotelCost = hotelInfo.selectedRate * roomCount * Math.max(1, numDays - 1);
    const totalFoodCost = dailyFoodCostPerPerson * numDays * count;
    const totalTransitCost = dailyTransitCostPerVehicle * numDays * roomCount;
    const attractionTicketsTotal = attractionTicketsPerPerson * count;

    // Optional fees
    const visaCostPerPerson = (isIntl && !isRegional) ? 3500 : 0;
    const insuranceCostPerPerson = isIntl ? 1200 : 0;
    const airportTaxesPerPerson = (isIntl && !isRegional) ? 2500 : 0;

    const totalVisaCost = visaCostPerPerson * count;
    const totalInsuranceCost = insuranceCostPerPerson * count;
    const totalAirportTaxes = airportTaxesPerPerson * count;

    const shoppingEstimate = (isIntl ? (isRegional ? 2500 : 6000) : isShortDomesticDrive ? 800 : 1500) * count;
    const emergencyReserve = (isIntl ? (isRegional ? 1500 : 4000) : isShortDomesticDrive ? 500 : 1000) * roomCount;
    const taxesEstimate = Math.round(totalHotelCost * 0.12);

    let totalCalculatedBudget = totalFlightCost + totalHotelCost + totalFoodCost + totalTransitCost + attractionTicketsTotal + totalVisaCost + totalInsuranceCost + totalAirportTaxes + shoppingEstimate + emergencyReserve + taxesEstimate;

    const perPersonTotal = Math.round(totalCalculatedBudget / count);

    // Currency Conversion (Local Currency Display)
    const rate = destMeta.rateToINR || 1.0;
    const localTotalVal = Math.round(totalCalculatedBudget / rate);
    const localCurrencyFormatted = isIntl && destMeta.currency !== "INR"
        ? `${destMeta.currency} ${localTotalVal.toLocaleString()} (≈ ₹${totalCalculatedBudget.toLocaleString('en-IN')})`
        : `₹${totalCalculatedBudget.toLocaleString('en-IN')}`;

    return {
        isInternational: isIntl,
        destinationCountry: destMeta.country,
        currencyCode: destMeta.currency,
        localCurrencyFormatted,
        distanceKm: flightInfo.distanceKm,
        travelersCount: count,
        travelerLabel: count === 1 ? "1 Adult (Solo)" : count === 2 ? "2 Adults (Couple)" : count === 4 ? "Family (4 Persons)" : `${count} Travelers (Group)`,
        totalCalculatedBudget,
        totalCalculatedBudgetFormatted: `₹${totalCalculatedBudget.toLocaleString('en-IN')}`,
        perPersonTotal,
        perPersonTotalFormatted: `₹${perPersonTotal.toLocaleString('en-IN')}`,
        breakdown: {
            flights: {
                label: isShortDomesticDrive ? `Road Transit / Intercity Cab (${count} ${count === 1 ? 'Person' : 'Persons'})` : `Return Travel (${count} ${count === 1 ? 'Passenger' : 'Passengers'})`,
                cost: totalFlightCost + totalAirportTaxes,
                costFormatted: `₹${(totalFlightCost + totalAirportTaxes).toLocaleString('en-IN')}`,
                details: isShortDomesticDrive ? `Express highway route (${flightInfo.distanceKm} km)` : `${flightInfo.routeSummary} @ ₹${flightInfo.chosenFlightCost.toLocaleString('en-IN')}/person`
            },
            hotels: {
                label: `Lodging (${roomCount} ${roomCount === 1 ? 'Room' : 'Rooms'}, ${Math.max(1, numDays - 1)} Nights)`,
                cost: totalHotelCost,
                costFormatted: `₹${totalHotelCost.toLocaleString('en-IN')}`,
                nightlyRateFormatted: `₹${hotelInfo.selectedRate.toLocaleString('en-IN')}/night/room`
            },
            food: {
                label: `Dining & Meals (${count} ${count === 1 ? 'Person' : 'Persons'}, ${numDays} Days)`,
                cost: totalFoodCost,
                costFormatted: `₹${totalFoodCost.toLocaleString('en-IN')}`,
                dailyRateFormatted: `₹${dailyFoodCostPerPerson.toLocaleString('en-IN')}/person/day`
            },
            transit: {
                label: `Local Cabs & Transfers (${numDays} Days)`,
                cost: totalTransitCost,
                costFormatted: `₹${totalTransitCost.toLocaleString('en-IN')}`
            },
            tickets: {
                label: `Sightseeing & Excursions`,
                cost: attractionTicketsTotal,
                costFormatted: `₹${attractionTicketsTotal.toLocaleString('en-IN')}`
            },
            visa: {
                label: isIntl ? `Visa Fees & Processing` : `Travel Registration`,
                cost: totalVisaCost,
                costFormatted: `₹${totalVisaCost.toLocaleString('en-IN')}`
            },
            insurance: {
                label: isIntl ? `International Travel Insurance` : `Domestic Protection`,
                cost: totalInsuranceCost,
                costFormatted: `₹${totalInsuranceCost.toLocaleString('en-IN')}`
            },
            shopping: {
                label: `Shopping & Contingency`,
                cost: shoppingEstimate,
                costFormatted: `₹${shoppingEstimate.toLocaleString('en-IN')}`
            },
            taxes: {
                label: `Hotel & Service Taxes`,
                cost: taxesEstimate,
                costFormatted: `₹${taxesEstimate.toLocaleString('en-IN')}`
            }
        }
    };
};

/**
 * Calculate 3 Distinct Tier Plans (Budget, Standard, Luxury) with guaranteed distinct totals & inclusions
 */
export const calculateThreeTierPlans = ({ originName, destinationName, days, travelStyle = "Leisure", travelersCount = 1 }) => {
    const budgetPlan = calculateComprehensiveTravelBudget({
        originName,
        destinationName,
        days,
        budgetTier: "Low",
        travelStyle: "Backpacking",
        travelersCount
    });

    const standardPlan = calculateComprehensiveTravelBudget({
        originName,
        destinationName,
        days,
        budgetTier: "Medium",
        travelStyle: "Leisure",
        travelersCount
    });

    const luxuryPlan = calculateComprehensiveTravelBudget({
        originName,
        destinationName,
        days,
        budgetTier: "Luxury",
        travelStyle: "Luxury",
        travelersCount
    });

    return {
        budget: {
            tierKey: "budget",
            title: "Budget Plan",
            tagline: "Economy Flight, Hostels & Public Metro",
            totalCost: budgetPlan.totalCalculatedBudget,
            perPersonCost: budgetPlan.perPersonTotal,
            totalCostFormatted: budgetPlan.totalCalculatedBudgetFormatted,
            perPersonCostFormatted: budgetPlan.perPersonTotalFormatted,
            localCurrencyFormatted: budgetPlan.localCurrencyFormatted,
            hotelCategory: "Hostel / Guesthouse / Budget Hotel",
            transportType: "Economy Flight & Metro Transit",
            foodType: "Local Street Food & Authentic Dhaba Feasts",
            breakdown: budgetPlan.breakdown
        },
        standard: {
            tierKey: "standard",
            title: "Standard Plan",
            tagline: "Direct Flight, 3-4★ Hotel & Private Cabs",
            totalCost: standardPlan.totalCalculatedBudget,
            perPersonCost: standardPlan.perPersonTotal,
            totalCostFormatted: standardPlan.totalCalculatedBudgetFormatted,
            perPersonCostFormatted: standardPlan.perPersonTotalFormatted,
            localCurrencyFormatted: standardPlan.localCurrencyFormatted,
            hotelCategory: "3-Star / 4-Star Boutique Hotel",
            transportType: "Standard Flight & Private Taxis",
            foodType: "Popular Regional Dining & Rooftop Cafes",
            breakdown: standardPlan.breakdown
        },
        luxury: {
            tierKey: "luxury",
            title: "Luxury Plan",
            tagline: "Business Class, 5★ Resorts & Private Chauffeur",
            totalCost: luxuryPlan.totalCalculatedBudget,
            perPersonCost: luxuryPlan.perPersonTotal,
            totalCostFormatted: luxuryPlan.totalCalculatedBudgetFormatted,
            perPersonCostFormatted: luxuryPlan.perPersonTotalFormatted,
            localCurrencyFormatted: luxuryPlan.localCurrencyFormatted,
            hotelCategory: "5-Star Heritage Palace / Luxury Resort",
            transportType: "Business Class Airfare & Chauffeured SUV",
            foodType: "5-Star Fine Dining & Chef Tasting Menus",
            breakdown: luxuryPlan.breakdown
        }
    };
};

/**
 * Calculate realistic day-by-day cost distribution across trip itinerary
 */
export const calculateDayByDayBudgets = ({ numDays = 5, dynamicPricing }) => {
    const totalBudget = dynamicPricing.totalCalculatedBudget;
    const b = dynamicPricing.breakdown;
    const count = dynamicPricing.travelersCount || 1;

    const dayByDayList = [];

    // Day 1: Airfare/Travel + First Night Hotel + Airport Transfer + Visa/Insurance + Day 1 Food
    const day1Cost = Math.round(
        (b.flights?.cost || 0) +
        (b.visa?.cost || 0) +
        (b.insurance?.cost || 0) +
        (b.hotels.cost / Math.max(1, numDays - 1)) +
        (b.transit.cost / numDays * 1.5) +
        (b.food.cost / numDays)
    );
    
    // Final Day: Final Transit + Shopping + Final Meals
    const finalDayCost = Math.round((b.transit.cost / numDays) + (b.shopping?.cost || 0) + (b.food.cost / numDays));

    // Mid-Days (2..N-1): Regular Nightly Hotel + Local Transit + Admission Tickets + Meals
    const remainingDaysCount = Math.max(1, numDays - 2);
    const midDaysTotalPool = Math.max(0, totalBudget - day1Cost - finalDayCost);
    const midDayCost = Math.round(midDaysTotalPool / remainingDaysCount);

    for (let d = 1; d <= numDays; d++) {
        let currentCost = midDayCost;
        let itemsBreakdown = ["Nightly Hotel Room", "Local Metro / Taxi", "Sightseeing Tickets", "Lunch & Dinner"];

        if (d === 1) {
            currentCost = day1Cost;
            itemsBreakdown = [`Return Airfare (${count} Passengers)`, "Visa & Insurance Processing", "Airport Shuttle / Taxi", "Hotel Night 1 Check-In", "Day 1 Meals"];
        } else if (d === numDays) {
            currentCost = finalDayCost;
            itemsBreakdown = ["Airport Departure Taxi", "Souvenir & Local Market Shopping", "Final Day Dining"];
        }

        dayByDayList.push({
            day: d,
            totalCost: currentCost,
            totalCostFormatted: `₹${currentCost.toLocaleString('en-IN')}`,
            itemsBreakdown
        });
    }

    return dayByDayList;
};

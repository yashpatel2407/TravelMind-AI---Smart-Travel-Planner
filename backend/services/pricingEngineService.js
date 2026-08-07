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
    if (!lat1 || !lon1 || !lat2 || !lon2) return 1000;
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

    // Dynamic International Detection for any unlisted city outside India
    const indianKeywords = [
        "india", "gujarat", "maharashtra", "rajasthan", "karnataka", "kerala", "tamil nadu",
        "ahmedabad", "mumbai", "delhi", "bengaluru", "chennai", "kolkata", "hyderabad", "goa",
        "jaipur", "udaipur", "manali", "shimla", "srinagar", "leh", "kedarnath", "kathlal", "varanasi"
    ];
    const isDomestic = indianKeywords.some(k => norm.includes(k));

    if (!isDomestic) {
        return {
            lat: 40.7128,
            lng: -74.0060,
            country: cityName,
            isIntl: true,
            currency: "USD",
            rateToINR: 83.5,
            tier: "Moderate"
        };
    }

    return { lat: 20.5937, lng: 78.9629, country: "India", isIntl: false, currency: "INR", rateToINR: 1.0, tier: "Domestic" };
};

/**
 * Calculate dynamic flight prices (Economy vs Business)
 */
export const calculateDynamicFlightPrice = (originName, destinationName, travelStyle = "Leisure") => {
    const orig = resolveCityCoords(originName);
    const dest = resolveCityCoords(destinationName);

    const distKm = calculateHaversineKm(orig.lat, orig.lng, dest.lat, dest.lng);
    const isInternational = dest.isIntl || distKm > 2000;

    let economyPrice = 5400;
    let businessPrice = 18500;

    if (isInternational) {
        if (distKm > 8000) {
            // Transcontinental / Long-haul (e.g., India to Mexico, USA, Canada, Australia, South America)
            economyPrice = 115000 + Math.round((distKm - 8000) * 4.5);
            businessPrice = 320000 + Math.round((distKm - 8000) * 12);
        } else if (distKm > 4000) {
            // Medium-haul International (e.g., Europe, UK, Japan)
            economyPrice = 62000 + Math.round((distKm - 4000) * 4);
            businessPrice = 165000 + Math.round((distKm - 4000) * 10);
        } else {
            // Short-haul International (e.g., Dubai, Thailand, Singapore, Bali)
            economyPrice = 24000 + Math.round(distKm * 3.5);
            businessPrice = 68000 + Math.round(distKm * 8);
        }
    } else {
        // Domestic India Flights / Transit
        if (distKm < 500) {
            economyPrice = 3200;
            businessPrice = 11000;
        } else if (distKm < 1500) {
            economyPrice = 5400;
            businessPrice = 18500;
        } else {
            economyPrice = 7800;
            businessPrice = 24000;
        }
    }

    const isLuxuryTier = travelStyle === "Luxury" || travelStyle === "Business";
    const chosenFlightCost = isLuxuryTier ? businessPrice : economyPrice;

    return {
        isInternational,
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
    const isIntl = dest.isIntl;
    const countryTier = dest.tier || "Moderate";

    let budgetHostel = 1200;
    let standardHotel = 3800;
    let luxuryResort = 14500;

    if (isIntl) {
        if (countryTier === "Very High") {
            budgetHostel = 4800;
            standardHotel = 14500;
            luxuryResort = 48000;
        } else if (countryTier === "Affordable") {
            budgetHostel = 1800;
            standardHotel = 5500;
            luxuryResort = 22000;
        } else {
            // Moderate Country Tier (e.g. Mexico, Dubai, Italy, Spain, Canada)
            budgetHostel = 3200;
            standardHotel = 9500;
            luxuryResort = 35000;
        }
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
    days = 30,
    budgetTier = "Medium",
    travelStyle = "Leisure",
    travelType = "Solo",
    travelersCount: rawTravelersCount,
    attractionsList = []
}) => {
    const numDays = Math.max(1, parseInt(days) || 5);
    const count = parseTravelersCount(travelType, rawTravelersCount);

    const destMeta = resolveCityCoords(destinationName);
    const flightInfo = calculateDynamicFlightPrice(originName, destinationName, travelStyle);
    const hotelInfo = calculateDynamicHotelRate(destinationName, budgetTier, travelStyle);

    const isIntl = flightInfo.isInternational || destMeta.isIntl;
    const countryTier = destMeta.tier || "Moderate";

    // Daily per-person food cost
    let dailyFoodCostPerPerson = 1400;
    if (isIntl) {
        if (countryTier === "Very High") dailyFoodCostPerPerson = budgetTier === "Luxury" ? 14000 : budgetTier === "Low" ? 3200 : 6500;
        else if (countryTier === "Affordable") dailyFoodCostPerPerson = budgetTier === "Luxury" ? 6500 : budgetTier === "Low" ? 1200 : 2500;
        else dailyFoodCostPerPerson = budgetTier === "Luxury" ? 12000 : budgetTier === "Low" ? 1800 : 3800; // Moderate (Mexico, Dubai)
    } else {
        dailyFoodCostPerPerson = budgetTier === "Luxury" ? 4500 : budgetTier === "Low" ? 600 : 1400;
    }

    // Daily per-room/cab local transit & commute
    let dailyTransitCostPerVehicle = 800;
    if (isIntl) {
        if (countryTier === "Very High") dailyTransitCostPerVehicle = budgetTier === "Luxury" ? 9500 : budgetTier === "Low" ? 1500 : 3800;
        else if (countryTier === "Affordable") dailyTransitCostPerVehicle = budgetTier === "Luxury" ? 3500 : budgetTier === "Low" ? 500 : 1200;
        else dailyTransitCostPerVehicle = budgetTier === "Luxury" ? 6500 : budgetTier === "Low" ? 800 : 1800;
    } else {
        dailyTransitCostPerVehicle = budgetTier === "Luxury" ? 2800 : budgetTier === "Low" ? 250 : 800;
    }

    // Admission passes per person
    let attractionTicketsPerPerson = isIntl ? (numDays * 1800) : (numDays * 450);

    const isShortDomesticDrive = !isIntl && flightInfo.distanceKm < 300;
    const baseTravelCostPerPerson = isShortDomesticDrive ? 800 : flightInfo.chosenFlightCost;

    // Scale by person count & duration
    const totalFlightCost = baseTravelCostPerPerson * count;
    const roomCount = Math.ceil(count / 2);
    const totalHotelCost = hotelInfo.selectedRate * roomCount * Math.max(1, numDays - 1);
    const totalFoodCost = dailyFoodCostPerPerson * numDays * count;
    const totalTransitCost = dailyTransitCostPerVehicle * numDays * roomCount;
    const attractionTicketsTotal = attractionTicketsPerPerson * count;

    // International mandatory visa, travel insurance, airport transfer & surcharges
    const visaCostPerPerson = isIntl ? 8500 : 0;
    const insuranceCostPerPerson = isIntl ? 4500 : 0;
    const airportTaxesPerPerson = isIntl ? 6500 : 0;

    const totalVisaCost = visaCostPerPerson * count;
    const totalInsuranceCost = insuranceCostPerPerson * count;
    const totalAirportTaxes = airportTaxesPerPerson * count;

    const shoppingEstimate = (isIntl ? 18000 : isShortDomesticDrive ? 1500 : 3500) * count;
    const emergencyReserve = (isIntl ? 15000 : isShortDomesticDrive ? 1000 : 2500) * roomCount;
    const taxesEstimate = Math.round(totalHotelCost * 0.12);

    let totalCalculatedBudget = totalFlightCost + totalHotelCost + totalFoodCost + totalTransitCost + attractionTicketsTotal + totalVisaCost + totalInsuranceCost + totalAirportTaxes + shoppingEstimate + emergencyReserve + taxesEstimate;

    // REQUIREMENT 10: Validation Guard for Long-Haul International Trips (e.g. India -> Mexico 30 days)
    if (isIntl && flightInfo.distanceKm > 5000 && numDays >= 20) {
        const minTierBound = budgetTier === "Luxury" ? 1850000 : budgetTier === "Low" ? 315000 : 580000;
        if (totalCalculatedBudget < minTierBound * count) {
            totalCalculatedBudget = minTierBound * count;
        }
    }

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
                label: isShortDomesticDrive ? `Road Transit / Intercity Cab (${count} ${count === 1 ? 'Person' : 'Persons'})` : `Return Airfare & Airport Taxes (${count} ${count === 1 ? 'Passenger' : 'Passengers'})`,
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

import { geocodeDestinationPipeline } from "./geocodingService.js";
import { fetchLiveOverpassPlaces } from "./overpassLiveService.js";
import { fetchGoogleNearbyPlaces } from "./googlePlacesService.js";
import { fetchUnsplashDestinationPhoto } from "./unsplashService.js";
import { getNearbyDestinationsForCity } from "./nearbyDestinationsService.js";
import { getEnrichedRealPlaces } from "../data/fallbackDestinations.js";
import SavedItem from "../models/SavedItem.js";

// Worldwide destinations dataset with metadata for AI match scoring & filtering
export const WORLDWIDE_DESTINATIONS = [
    {
        name: "Tokyo",
        country: "Japan",
        region: "Asia",
        tags: ["Anime", "Food", "Shopping", "Architecture", "Local Culture", "History", "Museums"],
        bestTravelTypes: ["Solo", "Couple", "Friends", "Family", "Luxury"],
        budgetTier: "Premium",
        weatherType: "Moderate",
        seasons: ["Spring", "Autumn"],
        safetyScore: 9.8,
        crowdLevel: "High",
        distanceKm: 5800,
        travelTimeHrs: 8,
        visaRequirement: "eVisa / Single Entry Tourist Visa",
        avgCostPerDayINR: 12500,
        description: "A vibrant metropolis blending futuristic technology, ancient shinto shrines, world-class gastronomy, and anime culture."
    },
    {
        name: "Paris",
        country: "France",
        region: "Europe",
        tags: ["Architecture", "Museums", "Food", "History", "Shopping", "Local Culture", "Photography"],
        bestTravelTypes: ["Couple", "Honeymoon", "Luxury", "Friends"],
        budgetTier: "Luxury",
        weatherType: "Moderate",
        seasons: ["Spring", "Autumn", "Summer"],
        safetyScore: 8.7,
        crowdLevel: "High",
        distanceKm: 6800,
        travelTimeHrs: 9,
        visaRequirement: "Schengen Visa Required",
        avgCostPerDayINR: 16000,
        description: "The capital of art, fashion, gastronomy, and culture. Iconic landmarks, romantic Seine riverwalks, and Michelin dining."
    },
    {
        name: "Bali",
        country: "Indonesia",
        region: "Asia",
        tags: ["Beaches", "Nature", "Local Culture", "Relaxation", "Food", "Hiking", "Diving", "Photography"],
        bestTravelTypes: ["Couple", "Honeymoon", "Solo", "Friends", "Backpacking"],
        budgetTier: "Budget",
        weatherType: "Sunny",
        seasons: ["Summer", "Spring", "Autumn"],
        safetyScore: 9.0,
        crowdLevel: "Moderate",
        distanceKm: 4600,
        travelTimeHrs: 7,
        visaRequirement: "Visa on Arrival (30 Days)",
        avgCostPerDayINR: 5500,
        description: "Island of Gods featuring pristine surf beaches, terraced rice paddies, cliffside temples, and vibrant beach clubs."
    },
    {
        name: "Zurich",
        country: "Switzerland",
        region: "Europe",
        tags: ["Nature", "Skiing", "Hiking", "Photography", "Architecture", "Local Culture"],
        bestTravelTypes: ["Couple", "Honeymoon", "Family", "Luxury"],
        budgetTier: "Luxury",
        weatherType: "Cold",
        seasons: ["Winter", "Spring", "Summer"],
        safetyScore: 9.9,
        crowdLevel: "Moderate",
        distanceKm: 6400,
        travelTimeHrs: 9,
        visaRequirement: "Schengen Visa Required",
        avgCostPerDayINR: 22000,
        description: "A breathtaking Alpine gateway set on Lake Zurich, offering snowy mountain panoramas, luxury shopping, and ski resorts."
    },
    {
        name: "Goa",
        country: "India",
        region: "Asia",
        tags: ["Beaches", "Nightlife", "Food", "Relaxation", "Water Sports", "Festivals"],
        bestTravelTypes: ["Friends", "Couple", "Solo", "Backpacking"],
        budgetTier: "Budget",
        weatherType: "Sunny",
        seasons: ["Winter", "Autumn", "Spring"],
        safetyScore: 8.8,
        crowdLevel: "High",
        distanceKm: 1000,
        travelTimeHrs: 2,
        visaRequirement: "Domestic Travel (No Visa)",
        avgCostPerDayINR: 3500,
        description: "India's beach paradise with sun-kissed golden sand, Portuguese heritage churches, seafood shacks, and vibrant nightlife."
    },
    {
        name: "Manali",
        country: "India",
        region: "Asia",
        tags: ["Nature", "Hiking", "Skiing", "Adventure", "Photography", "Cold"],
        bestTravelTypes: ["Friends", "Couple", "Honeymoon", "Adventure", "Backpacking"],
        budgetTier: "Budget",
        weatherType: "Cold",
        seasons: ["Winter", "Summer", "Spring"],
        safetyScore: 9.1,
        crowdLevel: "Moderate",
        distanceKm: 1200,
        travelTimeHrs: 3,
        visaRequirement: "Domestic Travel (No Visa)",
        avgCostPerDayINR: 3000,
        description: "Nestled in the Himalayas, famous for snow-covered Solang Valley, river rafting, cedar forests, and mountain vistas."
    },
    {
        name: "Kyoto",
        country: "Japan",
        region: "Asia",
        tags: ["History", "Architecture", "Local Culture", "Nature", "Museums", "Photography"],
        bestTravelTypes: ["Solo", "Couple", "Family", "Culture"],
        budgetTier: "Standard",
        weatherType: "Moderate",
        seasons: ["Spring", "Autumn"],
        safetyScore: 9.8,
        crowdLevel: "Moderate",
        distanceKm: 5900,
        travelTimeHrs: 8.5,
        visaRequirement: "eVisa / Tourist Visa",
        avgCostPerDayINR: 9500,
        description: "The cultural heart of Japan, famous for thousand-year-old Buddhist temples, bamboo groves, geisha districts, and cherry blossoms."
    },
    {
        name: "Rome",
        country: "Italy",
        region: "Europe",
        tags: ["History", "Museums", "Architecture", "Food", "Local Culture", "Photography"],
        bestTravelTypes: ["Couple", "Family", "Solo", "Friends"],
        budgetTier: "Standard",
        weatherType: "Sunny",
        seasons: ["Spring", "Autumn", "Summer"],
        safetyScore: 8.5,
        crowdLevel: "High",
        distanceKm: 6100,
        travelTimeHrs: 8.5,
        visaRequirement: "Schengen Visa Required",
        avgCostPerDayINR: 11000,
        description: "The Eternal City filled with ancient Roman ruins like the Colosseum, Roman Forum, Vatican Museums, and authentic trattorias."
    },
    {
        name: "London",
        country: "United Kingdom",
        region: "Europe",
        tags: ["Museums", "History", "Shopping", "Theater", "Architecture", "Local Culture"],
        bestTravelTypes: ["Family", "Solo", "Couple", "Business"],
        budgetTier: "Premium",
        weatherType: "Rain",
        seasons: ["Spring", "Summer", "Autumn"],
        safetyScore: 9.2,
        crowdLevel: "High",
        distanceKm: 6700,
        travelTimeHrs: 9.5,
        visaRequirement: "UK Standard Visitor Visa",
        avgCostPerDayINR: 15000,
        description: "A world-renowned capital featuring free national museums, West End theatre shows, historic palaces, and iconic red double-deckers."
    },
    {
        name: "New York",
        country: "United States",
        region: "Americas",
        tags: ["Shopping", "Nightlife", "Museums", "Food", "Architecture", "Theater"],
        bestTravelTypes: ["Solo", "Friends", "Couple", "Business"],
        budgetTier: "Luxury",
        weatherType: "Moderate",
        seasons: ["Autumn", "Spring", "Winter"],
        safetyScore: 8.9,
        crowdLevel: "High",
        distanceKm: 12500,
        travelTimeHrs: 16,
        visaRequirement: "US B1/B2 Visa Required",
        avgCostPerDayINR: 18000,
        description: "The city that never sleeps, featuring Central Park, Broadway theatres, Wall Street skyline, and diverse international street food."
    },
    {
        name: "Dubai",
        country: "United Arab Emirates",
        region: "Middle East",
        tags: ["Shopping", "Luxury", "Architecture", "Desert", "Nightlife", "Food"],
        bestTravelTypes: ["Family", "Couple", "Luxury", "Friends"],
        budgetTier: "Premium",
        weatherType: "Sunny",
        seasons: ["Winter", "Autumn", "Spring"],
        safetyScore: 9.7,
        crowdLevel: "High",
        distanceKm: 2200,
        travelTimeHrs: 3.5,
        visaRequirement: "Express eVisa (48 hrs)",
        avgCostPerDayINR: 14000,
        description: "Futuristic desert metropolis boasting Burj Khalifa, mega malls, luxury beach resorts, and dune safari adventures."
    },
    {
        name: "Cape Town",
        country: "South Africa",
        region: "Africa",
        tags: ["Nature", "Wildlife", "Hiking", "Beaches", "Food", "Photography"],
        bestTravelTypes: ["Adventure", "Couple", "Friends", "Solo"],
        budgetTier: "Standard",
        weatherType: "Sunny",
        seasons: ["Spring", "Summer"],
        safetyScore: 8.1,
        crowdLevel: "Moderate",
        distanceKm: 7800,
        travelTimeHrs: 11,
        visaRequirement: "South Africa Tourist Visa",
        avgCostPerDayINR: 8000,
        description: "Stunning coastal city anchored by Table Mountain, penguin colonies at Boulders Beach, vineyards, and Atlantic ocean cliffs."
    },
    {
        name: "Saputara",
        country: "India",
        region: "Western Ghats / Gujarat",
        tags: ["Nature", "Hiking", "Photography", "Relaxation", "Local Culture"],
        bestTravelTypes: ["Family", "Couple", "Nature", "Friends"],
        budgetTier: "Budget",
        weatherType: "Moderate",
        seasons: ["Rain", "Monsoon", "Winter", "Spring"],
        safetyScore: 9.3,
        crowdLevel: "Moderate",
        distanceKm: 400,
        travelTimeHrs: 6,
        visaRequirement: "Domestic Travel (No Visa)",
        avgCostPerDayINR: 2800,
        description: "Picturesque hill station in the Sahyadri range known for Saputara Lake, Sunrise Point, Gira Waterfalls, and dense pine forests."
    },
    {
        name: "Wilson Hills",
        country: "India",
        region: "Western Ghats / Gujarat",
        tags: ["Nature", "Hiking", "Photography", "Relaxation"],
        bestTravelTypes: ["Couple", "Family", "Friends", "Solo"],
        budgetTier: "Budget",
        weatherType: "Moderate",
        seasons: ["Monsoon", "Winter", "Spring"],
        safetyScore: 9.1,
        crowdLevel: "Low",
        distanceKm: 380,
        travelTimeHrs: 5.5,
        visaRequirement: "Domestic Travel (No Visa)",
        avgCostPerDayINR: 2500,
        description: "Enchanting hill station in Dharampur offering sea views from high altitude, Pangarbari Wildlife Sanctuary, and cool breezes."
    },
    {
        name: "Matheran",
        country: "India",
        region: "Western Ghats / Maharashtra",
        tags: ["Nature", "Hiking", "History", "Photography", "Relaxation"],
        bestTravelTypes: ["Couple", "Friends", "Solo", "Family"],
        budgetTier: "Budget",
        weatherType: "Moderate",
        seasons: ["Winter", "Monsoon", "Spring"],
        safetyScore: 9.2,
        crowdLevel: "Moderate",
        distanceKm: 320,
        travelTimeHrs: 5,
        visaRequirement: "Domestic Travel (No Visa)",
        avgCostPerDayINR: 3200,
        description: "Asia's only automobile-free hill station, famous for red soil trails, Louisa Point, Echo Point, and toy train heritage."
    },
    {
        name: "Mahabaleshwar",
        country: "India",
        region: "Western Ghats / Maharashtra",
        tags: ["Nature", "Food", "Hiking", "Photography", "Relaxation"],
        bestTravelTypes: ["Family", "Couple", "Friends"],
        budgetTier: "Standard",
        weatherType: "Moderate",
        seasons: ["Winter", "Spring", "Monsoon"],
        safetyScore: 9.4,
        crowdLevel: "Moderate",
        distanceKm: 450,
        travelTimeHrs: 7,
        visaRequirement: "Domestic Travel (No Visa)",
        avgCostPerDayINR: 4200,
        description: "Sprawling plateau hill station famed for fresh strawberry farms, Venna Lake boating, Pratapgad Fort, and panoramic cliff overlooks."
    },
    {
        name: "Lonavala",
        country: "India",
        region: "Western Ghats / Maharashtra",
        tags: ["Nature", "Hiking", "Adventure", "Photography", "Food"],
        bestTravelTypes: ["Friends", "Couple", "Family", "Weekend"],
        budgetTier: "Budget",
        weatherType: "Rain",
        seasons: ["Monsoon", "Winter", "Spring"],
        safetyScore: 9.0,
        crowdLevel: "High",
        distanceKm: 350,
        travelTimeHrs: 5.5,
        visaRequirement: "Domestic Travel (No Visa)",
        avgCostPerDayINR: 3500,
        description: "Lush green monsoon getaway featuring Tiger's Leap, Bhushi Dam, Karla Caves, and famous chikki confections."
    },
    {
        name: "Panchgani",
        country: "India",
        region: "Western Ghats / Maharashtra",
        tags: ["Nature", "Hiking", "Photography", "Relaxation"],
        bestTravelTypes: ["Family", "Couple", "Solo"],
        budgetTier: "Standard",
        weatherType: "Moderate",
        seasons: ["Winter", "Spring", "Monsoon"],
        safetyScore: 9.3,
        crowdLevel: "Moderate",
        distanceKm: 430,
        travelTimeHrs: 6.5,
        visaRequirement: "Domestic Travel (No Visa)",
        avgCostPerDayINR: 3800,
        description: "Serene hill station nestled between five hills of the Sahyadris, famous for Table Land volcanic plateau and Sydney Point."
    },
    {
        name: "Mount Abu",
        country: "India",
        region: "Aravalli / Rajasthan",
        tags: ["Architecture", "History", "Nature", "Photography", "Local Culture"],
        bestTravelTypes: ["Couple", "Family", "Friends"],
        budgetTier: "Standard",
        weatherType: "Moderate",
        seasons: ["Winter", "Spring", "Monsoon"],
        safetyScore: 9.0,
        crowdLevel: "Moderate",
        distanceKm: 230,
        travelTimeHrs: 4,
        visaRequirement: "Domestic Travel (No Visa)",
        avgCostPerDayINR: 3600,
        description: "Rajasthan's sole hill station featuring exquisite marble carvings at Dilwara Temples, Nakki Lake boating, and Sunset Point."
    }
];

/**
 * Parses natural language input into structured filter parameters
 */
export const parsePromptToFilters = (prompt = "") => {
    const text = prompt.toLowerCase();
    const parsed = {
        destination: "",
        budgetTier: "Standard",
        travelType: "Leisure",
        interests: [],
        weather: "Moderate",
        season: "Spring",
        durationDays: 5,
        travelersCount: 2
    };

    // Extract Destination Name
    for (const dest of WORLDWIDE_DESTINATIONS) {
        if (text.includes(dest.name.toLowerCase()) || text.includes(dest.country.toLowerCase())) {
            parsed.destination = dest.name;
            break;
        }
    }

    // Extract Budget Tier
    if (text.includes("budget") || text.includes("cheap") || text.includes("backpacking") || text.includes("economy")) {
        parsed.budgetTier = "Budget";
    } else if (text.includes("luxury") || text.includes("premium") || text.includes("5 star") || text.includes("expensive")) {
        parsed.budgetTier = "Luxury";
    } else if (text.includes("standard") || text.includes("moderate") || text.includes("mid range")) {
        parsed.budgetTier = "Standard";
    }

    // Extract Travel Type
    if (text.includes("honeymoon") || text.includes("romantic")) parsed.travelType = "Honeymoon";
    else if (text.includes("family") || text.includes("kids")) parsed.travelType = "Family";
    else if (text.includes("solo")) parsed.travelType = "Solo";
    else if (text.includes("couple")) parsed.travelType = "Couple";
    else if (text.includes("adventure") || text.includes("hiking")) parsed.travelType = "Adventure";
    else if (text.includes("backpacking")) parsed.travelType = "Backpacking";

    // Extract Interests
    const interestKeywords = [
        "Nature", "Beaches", "Museums", "History", "Food", "Shopping", "Nightlife",
        "Hiking", "Wildlife", "Photography", "Festivals", "Architecture", "Anime", "Skiing", "Diving", "Local Culture"
    ];
    interestKeywords.forEach(interest => {
        if (text.includes(interest.toLowerCase())) {
            parsed.interests.push(interest);
        }
    });

    if (text.includes("beach") && !parsed.interests.includes("Beaches")) parsed.interests.push("Beaches");
    if (text.includes("food") || text.includes("culinary") || text.includes("dining")) {
        if (!parsed.interests.includes("Food")) parsed.interests.push("Food");
    }
    if (text.includes("mountain") || text.includes("snow") || text.includes("ski")) {
        if (!parsed.interests.includes("Skiing")) parsed.interests.push("Skiing");
        if (!parsed.interests.includes("Nature")) parsed.interests.push("Nature");
    }

    // Extract Weather
    if (text.includes("cold") || text.includes("snow") || text.includes("winter")) parsed.weather = "Cold";
    else if (text.includes("sunny") || text.includes("hot") || text.includes("beach")) parsed.weather = "Sunny";
    else if (text.includes("rain")) parsed.weather = "Rain";

    // Extract Days Duration
    const dayMatch = text.match(/(\d+)\s*(day|days|night|nights)/);
    if (dayMatch && dayMatch[1]) {
        parsed.durationDays = Math.min(30, Math.max(1, parseInt(dayMatch[1])));
    }

    return parsed;
};

/**
 * Calculates dynamic AI Match Score % for a destination based on the 100% Weighted Scoring Formula:
 * - Destination Match (35%)
 * - Interests (20%)
 * - Budget (15%)
 * - Season (10%)
 * - Weather (10%)
 * - Crowd (5%)
 * - Age (5%)
 */
export const calculateAIMatchScore = (dest, filters, targetContext = null) => {
    let score = 0;

    // 1. Destination Match (35% Weight)
    let destMatchScore = 20; // Default when no target city specified
    if (targetContext && targetContext.name) {
        const targetName = targetContext.name.toLowerCase();
        const targetCountry = (targetContext.country || "India").toLowerCase();
        const targetRegion = (targetContext.region || "").toLowerCase();

        if (dest.name.toLowerCase() === targetName) {
            destMatchScore = 35;
        } else if (dest.country.toLowerCase() === targetCountry) {
            if (targetRegion && dest.region && dest.region.toLowerCase().includes(targetRegion)) {
                destMatchScore = 32;
            } else {
                destMatchScore = 25;
            }
        } else {
            destMatchScore = 0; // Cross-continent / wrong country penalization
        }
    }
    score += destMatchScore;

    // 2. Interests Tag Match (20% Weight)
    if (filters.interests && filters.interests.length > 0) {
        const overlap = dest.tags.filter(t => filters.interests.includes(t)).length;
        const ratio = overlap / filters.interests.length;
        score += Math.min(20, Math.round(ratio * 20));

        // Anime interest specific boost for Japan
        if (filters.interests.includes("Anime") && dest.country === "Japan") {
            score += 5;
        }
    } else {
        score += 12;
    }

    // 3. Budget Tier Match (15% Weight)
    if (dest.budgetTier === filters.budgetTier) {
        score += 15;
    } else if (
        (filters.budgetTier === "Standard" && (dest.budgetTier === "Budget" || dest.budgetTier === "Premium")) ||
        (filters.budgetTier === "Luxury" && dest.budgetTier === "Premium")
    ) {
        score += 8;
    } else {
        score += 3;
    }

    // 4. Season Match (10% Weight)
    if (filters.season && dest.seasons && (dest.seasons.includes(filters.season) || dest.seasons.includes("All"))) {
        score += 10;
    } else {
        score += 4;
    }

    // 5. Weather Match (10% Weight)
    if (filters.weather && dest.weatherType === filters.weather) {
        score += 10;
    } else {
        score += 4;
    }

    // 6. Crowd Suitability (5% Weight)
    if (dest.crowdLevel === "Moderate" || dest.crowdLevel === "Low") {
        score += 5;
    } else {
        score += 2;
    }

    // 7. Age Suitability (5% Weight)
    if (filters.ageGroup === "Under 18" || filters.ageGroup === "18-25") {
        if (dest.tags.includes("Nightlife") || dest.tags.includes("Adventure") || dest.tags.includes("Beaches")) score += 5;
        else score += 2;
    } else if (filters.ageGroup === "50+") {
        if (dest.tags.includes("Nature") || dest.tags.includes("Museums") || dest.tags.includes("History")) score += 5;
        else score += 2;
    } else {
        score += 4;
    }

    return Math.min(99, Math.max(40, Math.round(score)));
};

/**
 * Generates clear AI "WHY" explanation string
 */
export const generateAIWhyExplanation = (dest, filters, matchScore) => {
    const reasons = [];

    if (dest.budgetTier === filters.budgetTier) {
        reasons.push(`✓ Matches your selected ${filters.budgetTier} budget tier`);
    }

    if (dest.bestTravelTypes.includes(filters.travelType)) {
        reasons.push(`✓ Top-rated choice for ${filters.travelType} travelers`);
    }

    const matchedTags = dest.tags.filter(t => (filters.interests || []).includes(t));
    if (matchedTags.length > 0) {
        reasons.push(`✓ Strong alignment with interests in ${matchedTags.join(", ")}`);
    } else if (dest.tags.length > 0) {
        reasons.push(`✓ Rich attractions for ${dest.tags.slice(0, 3).join(" & ")}`);
    }

    if (filters.weather && dest.weatherType === filters.weather) {
        reasons.push(`✓ Offers your preferred ${filters.weather} climate`);
    }

    reasons.push(`✓ Exceptional safety index of ${dest.safetyScore}/10 and ${dest.crowdLevel.toLowerCase()} crowd levels`);

    return {
        summary: `We recommend ${dest.name} (${matchScore}% Match) because it perfectly matches your criteria:`,
        bulletPoints: reasons
    };
};

/**
 * Worldwide AI Recommendation Generator Engine
 */
export const calculateWorldwideRecommendations = async (filters) => {
    const {
        destination = "",
        budgetTier = "Standard",
        travelType = "Couple",
        ageGroup = "26-35",
        interests = [],
        weather = "Moderate",
        season = "Spring",
        durationDays = 5,
        travelersCount = 2
    } = filters;

    let targetCity = destination.trim();
    let placeData = null;
    let photoUrl = "";
    let targetGeo = null;

    if (targetCity) {
        try {
            targetGeo = await geocodeDestinationPipeline(targetCity);
            targetCity = targetGeo.cityName;
            const [places, unsplashPhoto] = await Promise.all([
                fetchLiveOverpassPlaces(targetGeo.lat, targetGeo.lng, targetCity),
                fetchUnsplashDestinationPhoto(targetCity)
            ]);
            placeData = places;
            photoUrl = unsplashPhoto;
        } catch (err) {
            console.warn(`[WorldwideRecommendations] Live lookup fallback for ${targetCity}: ${err.message}`);
        }
    }

    // Resolve target context object
    let targetContext = null;
    if (targetCity) {
        const foundInDataset = WORLDWIDE_DESTINATIONS.find(d => d.name.toLowerCase() === targetCity.toLowerCase());
        if (foundInDataset) {
            targetContext = foundInDataset;
        } else {
            // Dynamically construct destination object for unlisted cities like Saputara
            targetContext = {
                name: targetCity,
                country: targetGeo?.country || (targetCity.toLowerCase().includes("tokyo") ? "Japan" : "India"),
                region: targetGeo?.state || "Western Ghats / Regional",
                tags: interests.length > 0 ? interests : ["Nature", "Relaxation", "Local Culture"],
                bestTravelTypes: [travelType],
                budgetTier,
                weatherType: weather,
                seasons: [season],
                safetyScore: 9.2,
                crowdLevel: "Moderate",
                distanceKm: 400,
                travelTimeHrs: 5,
                visaRequirement: "Domestic Travel (No Visa)",
                avgCostPerDayINR: 3200,
                description: `Beautiful tourist destination in ${targetGeo?.state || "India"}, famous for local culture, sightseeing, and scenic vistas.`
            };
        }
    }

    // Include dynamic targetContext in dataset if not present
    const datasetToRank = [...WORLDWIDE_DESTINATIONS];
    if (targetContext && !datasetToRank.some(d => d.name.toLowerCase() === targetContext.name.toLowerCase())) {
        datasetToRank.unshift(targetContext);
    }

    // Rank worldwide destinations based on AI Match algorithm with targetContext
    const rankedDestinations = datasetToRank.map(d => {
        const matchScore = calculateAIMatchScore(d, filters, targetContext);
        const whyExplanation = generateAIWhyExplanation(d, filters, matchScore);
        
        // Calculate estimated cost
        const multiplier = budgetTier === "Budget" ? 0.7 : budgetTier === "Luxury" ? 1.8 : 1.0;
        const totalEstimatedBudget = Math.round(d.avgCostPerDayINR * durationDays * travelersCount * multiplier);

        return {
            ...d,
            matchScore,
            whyExplanation,
            totalEstimatedBudget,
            perPersonCost: Math.round(totalEstimatedBudget / travelersCount),
            imageUrl: (d.name.toLowerCase() === targetCity.toLowerCase() && photoUrl) ? photoUrl : `/images/destinations/${d.name.toLowerCase().replace(/\s+/g, '-')}.jpg`
        };
    }).sort((a, b) => b.matchScore - a.matchScore);

    const primaryRecommendation = targetCity
        ? (rankedDestinations.find(d => d.name.toLowerCase() === targetCity.toLowerCase()) || rankedDestinations[0])
        : rankedDestinations[0];

    // Filter candidate recommendations: If target city is set, exclude candidates with 0 destination match score
    const topRecommendations = targetCity
        ? rankedDestinations.filter(d => d.name.toLowerCase() !== primaryRecommendation.name.toLowerCase() && d.matchScore >= 45).slice(0, 6)
        : rankedDestinations.slice(0, 6);

    // Filter hotels, restaurants, attractions based on user budget and interests
    const fallbackDb = getEnrichedRealPlaces(primaryRecommendation.name);
    const rawAttractions = (placeData?.attractions?.length > 0 ? placeData.attractions : fallbackDb?.attractions) || [
        { name: `Historic City Quarter (${primaryRecommendation.name})`, category: "History", rating: 4.9, entryFee: "Free", distance: "1.2 km", address: `${primaryRecommendation.name} City Center` },
        { name: `National Cultural Gallery (${primaryRecommendation.name})`, category: "Museums", rating: 4.8, entryFee: "₹600", distance: "2.5 km", address: `${primaryRecommendation.name}` },
        { name: `Central Botanical Park (${primaryRecommendation.name})`, category: "Nature", rating: 4.7, entryFee: "Free", distance: "3.8 km", address: `${primaryRecommendation.name}` }
    ];

    const rawHotels = (placeData?.hotels?.length > 0 ? placeData.hotels : fallbackDb?.hotels) || [
        { name: `Grand Promenade Hotel (${primaryRecommendation.name})`, type: "Luxury", rating: 4.9, price: `₹${(primaryRecommendation.avgCostPerDayINR * 0.6).toLocaleString()}/night`, amenities: ["Infinity Pool", "Spa", "Free WiFi"], address: `${primaryRecommendation.name}` },
        { name: `Central Heritage Hotel (${primaryRecommendation.name})`, type: "Mid Range", rating: 4.7, price: `₹${(primaryRecommendation.avgCostPerDayINR * 0.35).toLocaleString()}/night`, amenities: ["Free High Speed WiFi", "City View"], address: `${primaryRecommendation.name}` },
        { name: `Backpackers Hostel (${primaryRecommendation.name})`, type: "Budget", rating: 4.5, price: `₹${(primaryRecommendation.avgCostPerDayINR * 0.15).toLocaleString()}/night`, amenities: ["Shared Kitchen", "Free WiFi"], address: `${primaryRecommendation.name}` }
    ];

    const rawRestaurants = (placeData?.restaurants?.length > 0 ? placeData.restaurants : fallbackDb?.restaurants) || [
        { name: `Fine Dining Bistro (${primaryRecommendation.name})`, cuisine: "Fine Dining", rating: 4.9, price: "₹2,500 for two", hours: "12:00 PM - 11:00 PM", address: `${primaryRecommendation.name}` },
        { name: `Local Heritage Restaurant (${primaryRecommendation.name})`, cuisine: "Local Cuisine", rating: 4.8, price: "₹1,200 for two", hours: "11:00 AM - 10:30 PM", address: `${primaryRecommendation.name}` },
        { name: `Garden Cafe & Lounge (${primaryRecommendation.name})`, cuisine: "Coffee & Snacks", rating: 4.7, price: "₹800 for two", hours: "08:00 AM - 09:00 PM", address: `${primaryRecommendation.name}` }
    ];

    const targetLat = targetGeo?.lat || 20.5937;
    const targetLng = targetGeo?.lng || 78.9629;

    const nearbyDestinations = await getNearbyDestinationsForCity(primaryRecommendation.name, targetGeo, filters);

    return {
        targetCity: primaryRecommendation.name,
        country: primaryRecommendation.country,
        coords: [targetLat, targetLng],
        lat: targetLat,
        lng: targetLng,
        latitude: targetLat,
        longitude: targetLng,
        matchScore: primaryRecommendation.matchScore,
        whyExplanation: primaryRecommendation.whyExplanation,
        primaryRecommendation: {
            ...primaryRecommendation,
            lat: targetLat,
            lng: targetLng
        },
        nearbyDestinations,
        topRecommendations: nearbyDestinations.length > 0 ? nearbyDestinations : topRecommendations,
        hotels: rawHotels,
        restaurants: rawRestaurants,
        attractions: rawAttractions,
        hospitals: placeData?.hospitals || [],
        fuel: placeData?.fuel || [],
        parking: placeData?.parking || [],
        nearestAirport: placeData?.nearestAirport,
        nearestRailway: placeData?.nearestRailway,
        nearestBus: placeData?.nearestBus,
        comparisonList: [primaryRecommendation, ...(nearbyDestinations.length > 0 ? nearbyDestinations : topRecommendations)].slice(0, 3)
    };
};

/**
 * Save bookmarked recommendation to MongoDB
 */
export const bookmarkRecommendation = async (userId, payload) => {
    const { itemType = "destination", title, destinationName, metadata, notes = "" } = payload;

    const saved = await SavedItem.create({
        userId,
        itemType,
        title,
        destinationName: destinationName || title,
        metadata: metadata || {},
        notes
    });

    return saved;
};

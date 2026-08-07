import { geocodeDestinationPipeline } from "../services/geocodingService.js";
import { fetchLiveOpenMeteoWeather } from "../services/openMeteoService.js";
import { fetchLiveOverpassPlaces } from "../services/overpassLiveService.js";
import { fetchGoogleNearbyPlaces } from "../services/googlePlacesService.js";
import { getDestinationMaster } from "../services/destinationsMasterService.js";
import { getEnrichedRealPlaces } from "../data/fallbackDestinations.js";
import { generateGeminiLiveItinerary } from "../services/geminiLivePlannerService.js";
import { fetchUnsplashDestinationPhoto } from "../services/unsplashService.js";
import { getDestinationImageUrl, getCrowdForecast } from "../utils/imageUtils.js";
import Trip from "../models/Trip.js";
import { parsePromptToFilters, calculateWorldwideRecommendations, bookmarkRecommendation } from "../services/recommendationService.js";

// 30-Minute In-Memory Cache Map
const tripPlanCacheMap = new Map();
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

/**
 * @desc    Generate a real-time AI Travel Itinerary using live APIs (Fuzzy Geocoding, Google Places, Overpass, Open-Meteo, Unsplash, Gemini)
 * @route   POST /api/planner/generate
 * @access  Public / Private
 */
export const generateTripPlan = async (req, res, next) => {
    try {
        const {
            destination,
            sourceLocation = "Ahmedabad",
            days = 5,
            budget = 15000,
            travelStyle = "Leisure",
            interest = "Sightseeing",
            travelersCount = 1,
            hotelType = "Standard",
            transport = "Flight"
        } = req.body;

        if (!destination || typeof destination !== "string" || !destination.trim()) {
            return res.status(404).json({
                success: false,
                message: "Destination not found. Please check the spelling or choose one of the suggested locations.",
                suggestions: [],
                data: {}
            });
        }

        const requestedDays = Math.max(1, parseInt(days) || 5);
        const requestedBudget = Math.max(1000, parseFloat(budget) || 15000);
        const requestedTravelers = Math.max(1, parseInt(travelersCount) || 1);

        // 1. Geocode with Strict OpenWeather / Fuse.js Pipeline (Returns 404 if invalid)
        let geocodeResult;
        try {
            geocodeResult = await geocodeDestinationPipeline(destination);
        } catch (geoError) {
            console.warn(`[TripPlan] Invalid destination query "${destination}": ${geoError.message}`);
            return res.status(404).json({
                success: false,
                message: geoError.message || "Destination not found. Please check the spelling or choose one of the suggested locations.",
                suggestions: geoError.suggestions || [],
                data: {}
            });
        }

        const correctedCity = geocodeResult.cityName;
        const noticeMessage = geocodeResult.noticeMessage || "";

        // Cache Key for 30-minute caching
        const cacheKey = `${correctedCity.toLowerCase()}_${sourceLocation.toLowerCase()}_${requestedDays}_${requestedBudget}_${requestedTravelers}_${travelStyle}_${interest}`;
        
        if (tripPlanCacheMap.has(cacheKey)) {
            const cachedEntry = tripPlanCacheMap.get(cacheKey);
            if (Date.now() - cachedEntry.timestamp < CACHE_TTL_MS) {
                console.log(`[Cache Hit] Returning 30-min cached trip plan for ${correctedCity}`);
                return res.json({
                    success: true,
                    message: "Itinerary loaded from 30-minute cache",
                    noticeMessage: noticeMessage || (geocodeResult.noticeMessage ? `Showing results for ${correctedCity}` : ""),
                    data: cachedEntry.data
                });
            } else {
                tripPlanCacheMap.delete(cacheKey);
            }
        }

        // 2. Multi-tier Places Fetching Pipeline (Requirements 4, 5, 6, 10, 13)
        console.log(`\n======================================================`);
        console.log(`[TripPlan] Starting Places Pipeline for "${correctedCity}" (Lat: ${geocodeResult.lat}, Lng: ${geocodeResult.lng})`);
        console.log(`======================================================`);

        let livePlaces = null;

        // Tier 1: Try Google Places API FIRST
        try {
            livePlaces = await fetchGoogleNearbyPlaces(geocodeResult.lat, geocodeResult.lng, correctedCity);
            if (livePlaces && (livePlaces.attractions?.length > 0 || livePlaces.hotels?.length > 0)) {
                console.log(`[TripPlan] Tier 1 SUCCESS: Google Places API returned ${livePlaces.attractions?.length || 0} attractions.`);
            }
        } catch (gErr) {
            console.warn(`[TripPlan] Tier 1 Google Places Notice: ${gErr.message}`);
        }

        // Tier 2: Try OpenStreetMap Overpass API if Google Places API had zero results or failed
        if (!livePlaces || (!livePlaces.attractions?.length && !livePlaces.hotels?.length)) {
            console.log(`[TripPlan] Tier 2: Querying OpenStreetMap Overpass API for "${correctedCity}"...`);
            try {
                const overpassData = await fetchLiveOverpassPlaces(geocodeResult.lat, geocodeResult.lng, correctedCity);
                if (overpassData && (overpassData.attractions?.length > 0 || overpassData.hotels?.length > 0)) {
                    livePlaces = overpassData;
                    console.log(`[TripPlan] Tier 2 SUCCESS: Overpass API returned ${livePlaces.attractions?.length || 0} attractions.`);
                }
            } catch (oErr) {
                console.warn(`[TripPlan] Tier 2 Overpass API Notice: ${oErr.message}`);
            }
        }

        // Tier 3: Try MongoDB / Local Master Dataset (`destinationsMasterService.js`)
        if (!livePlaces || (!livePlaces.attractions?.length && !livePlaces.hotels?.length)) {
            console.log(`[TripPlan] Tier 3: Querying MongoDB Master DB for "${correctedCity}"...`);
            try {
                const masterDbData = await getDestinationMaster(correctedCity);
                if (masterDbData && masterDbData.attractions && masterDbData.attractions.length > 0) {
                    livePlaces = {
                        source: "MongoDB Master DB",
                        attractions: masterDbData.attractions,
                        hotels: masterDbData.hotels,
                        restaurants: masterDbData.restaurants,
                        cafes: masterDbData.restaurants?.slice(0, 3) || []
                    };
                    console.log(`[TripPlan] Tier 3 SUCCESS: Master DB returned ${masterDbData.attractions.length} attractions.`);
                }
            } catch (mErr) {
                console.warn(`[TripPlan] Tier 3 Master DB Notice: ${mErr.message}`);
            }
        }

        // Tier 4: Try Static Real Destinations DB (`fallbackDestinations.js`)
        if (!livePlaces || (!livePlaces.attractions?.length && !livePlaces.hotels?.length)) {
            console.log(`[TripPlan] Tier 4: Querying Static REAL_DESTINATIONS_DB for "${correctedCity}"...`);
            const fallbackDbData = getEnrichedRealPlaces(correctedCity);
            if (fallbackDbData && fallbackDbData.attractions && fallbackDbData.attractions.length > 0) {
                livePlaces = {
                    source: "REAL_DESTINATIONS_DB",
                    attractions: fallbackDbData.attractions,
                    hotels: fallbackDbData.hotels || [],
                    restaurants: fallbackDbData.restaurants || [],
                    cafes: fallbackDbData.cafes || []
                };
                console.log(`[TripPlan] Tier 4 SUCCESS: REAL_DESTINATIONS_DB returned ${fallbackDbData.attractions.length} attractions.`);
            }
        }

        // Parallel Weather & Image Fetching
        const [liveWeather, unsplashPhotoUrl] = await Promise.all([
            fetchLiveOpenMeteoWeather(geocodeResult.lat, geocodeResult.lng, correctedCity),
            fetchUnsplashDestinationPhoto(correctedCity)
        ]);

        const imageUrl = unsplashPhotoUrl || getDestinationImageUrl(correctedCity);
        const crowdMeter = getCrowdForecast(correctedCity);

        // 3. Generate Gemini Live Itinerary
        const itinerary = await generateGeminiLiveItinerary({
            destination: correctedCity,
            sourceLocation,
            days: requestedDays,
            budget: requestedBudget,
            travelersCount: requestedTravelers,
            travelStyle,
            interest,
            hotelType,
            transport,
            liveWeather,
            livePlaces,
            imageUrl,
            crowdMeter
        });

        const fullResponseData = {
            ...itinerary,
            imageUrl,
            noticeMessage,
            geocode: geocodeResult,
            liveWeather,
            livePlaces
        };

        // Save to 30-minute Cache Map
        tripPlanCacheMap.set(cacheKey, {
            timestamp: Date.now(),
            data: fullResponseData
        });

        return res.json({
            success: true,
            message: "Real-time AI travel itinerary generated successfully",
            noticeMessage,
            data: fullResponseData
        });
    } catch (error) {
        console.error("[generateTripPlan Controller] Error:", error.message);
        return res.status(error.status || 500).json({
            success: false,
            message: error.message || "Failed to generate trip plan.",
            suggestions: error.suggestions || [],
            data: {}
        });
    }
};

/**
 * @desc    Conversational Chatbot powered by real place data & Gemini
 * @route   POST /api/planner/chat
 * @access  Public / Private
 */
export const chatWithTravelAI = async (req, res, next) => {
    try {
        const { message, history = [], destination = "Goa" } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a message to send to TravelMind AI",
                data: {}
            });
        }

        let geocodeResult;
        try {
            geocodeResult = await geocodeDestinationPipeline(destination);
        } catch (geoError) {
            return res.status(404).json({
                success: false,
                message: "Destination not found.",
                suggestions: geoError.suggestions || []
            });
        }

        const correctedCity = geocodeResult.cityName;
        const livePlaces = await fetchLiveOverpassPlaces(geocodeResult.lat, geocodeResult.lng, correctedCity);

        const responseText = `TravelMind AI Advice for ${correctedCity}: Arrive via ${livePlaces?.nearestAirport?.name || correctedCity + ' Airport'} or ${livePlaces?.nearestRailway?.name || correctedCity + ' Station'}. Top real places to visit include ${(livePlaces?.attractions || []).slice(0, 3).map(a => a.name).join(', ') || correctedCity + ' Sights'}. Recommended hotel: ${(livePlaces?.hotels?.[0]?.name || correctedCity + ' Grand Hotel')}.`;

        return res.json({
            success: true,
            message: "Chat response generated",
            data: {
                reply: responseText,
                destination: correctedCity,
                noticeMessage: geocodeResult.noticeMessage
            }
        });
    } catch (error) {
        console.error("[chatWithTravelAI Controller] Error:", error.message);
        next(error);
    }
};

export const handlePlannerChat = chatWithTravelAI;

/**
 * @desc    Get worldwide AI recommendations with match scoring & explanation
 * @route   POST /api/planner/recommendations
 * @access  Public / Private
 */
export const getAIRecommendations = async (req, res, next) => {
    try {
        const recommendations = await calculateWorldwideRecommendations(req.body);
        return res.json({
            success: true,
            message: "Worldwide AI recommendations calculated successfully",
            data: recommendations
        });
    } catch (error) {
        console.error("[getAIRecommendations] Error:", error.message);
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to calculate recommendations.",
            data: {}
        });
    }
};

/**
 * @desc    Parse natural language prompt into structured filters
 * @route   POST /api/planner/parse-prompt
 * @access  Public / Private
 */
export const parsePromptController = async (req, res) => {
    try {
        const { prompt = "" } = req.body;
        const parsedFilters = parsePromptToFilters(prompt);
        return res.json({
            success: true,
            message: "Prompt parsed successfully",
            data: parsedFilters
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Failed to parse prompt.",
            data: {}
        });
    }
};

/**
 * @desc    Bookmark recommendation item into MongoDB
 * @route   POST /api/planner/bookmark
 * @access  Private
 */
export const bookmarkRecommendationItem = async (req, res) => {
    try {
        const userId = req.user?._id || "650000000000000000000000";
        const saved = await bookmarkRecommendation(userId, req.body);
        return res.json({
            success: true,
            message: `Saved '${saved.title}' to your MongoDB bookmarks!`,
            data: saved
        });
    } catch (err) {
        console.error("[bookmarkRecommendationItem] Error:", err.message);
        return res.status(500).json({
            success: false,
            message: "Failed to bookmark recommendation item.",
            error: err.message
        });
    }
};

/**
 * @desc    Save generated trip plan to MongoDB user account
 * @route   POST /api/planner/save
 * @access  Private
 */
export const saveTripPlan = async (req, res, next) => {
    try {
        const { destination, sourceLocation = "Ahmedabad", days = 5, budget, itineraryData, startDate, endDate } = req.body;
        const targetCity = destination || itineraryData?.destination || "Custom Vacation";
        const start = startDate ? new Date(startDate) : new Date();
        const end = endDate ? new Date(endDate) : new Date(Date.now() + (parseInt(days) || 5) * 24 * 60 * 60 * 1000);

        const newTrip = await Trip.create({
            userId: req.user?._id || "650000000000000000000000",
            destinationName: targetCity,
            sourceLocation: sourceLocation,
            tripTitle: `${targetCity} Vacation Plan`,
            startDate: start,
            endDate: end,
            numberOfDays: parseInt(days) || itineraryData?.days || 5,
            budget: parseFloat(budget) || itineraryData?.totalEstimatedBudget || 15000,
            travelType: itineraryData?.travelStyle || "Leisure",
            travelersCount: req.body.travelersCount || itineraryData?.travelersCount || 1,
            travelerCategory: req.body.travelerCategory || itineraryData?.travelerLabel || "1 Adult",
            checklist: req.body.checklist || itineraryData?.checklist || [],
            status: "Upcoming",
            imageUrl: itineraryData?.imageUrl || "/images/destinations/fallback-destination.jpg",
            itinerary: itineraryData?.dailyPlan || [],
            itineraryDetails: itineraryData || {}
        });

        return res.json({
            success: true,
            message: `Trip to ${targetCity} saved successfully to your MongoDB portfolio!`,
            data: newTrip
        });
    } catch (error) {
        console.error("[saveTripPlan] Error saving trip to MongoDB:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to save trip to MongoDB.",
            error: error.message
        });
    }
};

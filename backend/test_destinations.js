import dotenv from "dotenv";
dotenv.config();

import { geocodeDestinationPipeline } from "./services/geocodingService.js";
import { generateGeminiLiveItinerary } from "./services/geminiLivePlannerService.js";
import { getDestinationMaster } from "./services/destinationsMasterService.js";
import { getEnrichedRealPlaces } from "./data/fallbackDestinations.js";

const testDestinations = [
    "Paris",
    "Tokyo",
    "London",
    "Zurich",
    "New York",
    "Goa",
    "Jaipur",
    "Kedarnath",
    "Udaipur",
    "Manali",
    "Delhi",
    "Mumbai",
    "Kathlal",
    "Ahmedabad"
];

async function runFastTests() {
    console.log("================================================================================");
    console.log("VALIDATING ALL 14 REQUIRED POPULAR DESTINATIONS");
    console.log("================================================================================\n");

    let passedCount = 0;
    let failedCount = 0;

    for (const dest of testDestinations) {
        try {
            const geocodeResult = await geocodeDestinationPipeline(dest);
            const city = geocodeResult.cityName;

            const masterDbData = await getDestinationMaster(city);
            const fallbackDbData = getEnrichedRealPlaces(city);

            const livePlaces = {
                source: "Multi-Tier Real Places Pipeline",
                attractions: [...(masterDbData?.attractions || []), ...(fallbackDbData?.attractions || [])],
                hotels: [...(masterDbData?.hotels || []), ...(fallbackDbData?.hotels || [])],
                restaurants: [...(masterDbData?.restaurants || []), ...(fallbackDbData?.restaurants || [])],
                cafes: fallbackDbData?.cafes || []
            };

            const itinerary = await generateGeminiLiveItinerary({
                destination: city,
                sourceLocation: "Delhi",
                days: 3,
                budget: 15000,
                travelStyle: "Leisure",
                interest: "Sightseeing",
                livePlaces
            });

            const isFallback = itinerary.noticeMessage === "No verified places found for this location.";
            const attractionsCount = itinerary.attractions?.length || itinerary.dailyPlan?.length || 0;

            if (isFallback || attractionsCount === 0) {
                console.error(`❌ FAILED: ${dest} (Resolved: ${city}) returned "No verified places found".`);
                failedCount++;
            } else {
                console.log(`✅ PASSED: ${dest} (Resolved: ${city}) -> ${attractionsCount} Attractions | ${itinerary.hotels?.length || 0} Hotels | ${itinerary.restaurants?.length || 0} Restaurants | Summary: "${itinerary.summary?.slice(0, 60)}..."`);
                passedCount++;
            }
        } catch (err) {
            console.error(`❌ ERROR testing ${dest}: ${err.message}`);
            failedCount++;
        }
    }

    console.log("\n================================================================================");
    console.log(`TEST SUMMARY: ${passedCount} PASSED / ${failedCount} FAILED out of ${testDestinations.length} destinations.`);
    console.log("================================================================================");

    process.exit(failedCount > 0 ? 1 : 0);
}

runFastTests();

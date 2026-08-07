import dotenv from "dotenv";
dotenv.config();

import { generateGeminiLiveItinerary } from "./services/geminiLivePlannerService.js";
import { fetchLiveOverpassPlaces } from "./services/overpassLiveService.js";

async function testItineraryUniqueness() {
    const testCities = [
        { name: "Udaipur", lat: 24.5854, lng: 73.7125 },
        { name: "Jaipur", lat: 26.9124, lng: 75.7873 },
        { name: "Tokyo", lat: 35.6762, lng: 139.6503 },
        { name: "Paris", lat: 48.8566, lng: 2.3522 }
    ];

    const forbiddenPhrases = [
        "panoramic sunset overlook",
        "central courtyard bistro",
        "heritage kitchen",
        "historic square",
        "landmark 1",
        "landmark 2",
        "central heritage quarter",
        "district ",
        "branch ",
        "spot "
    ];

    let allTestsPassed = true;

    for (const cityObj of testCities) {
        console.log(`\n======================================================`);
        console.log(`TESTING 5-DAY ITINERARY FOR: ${cityObj.name}`);
        console.log(`======================================================`);

        const livePlaces = await fetchLiveOverpassPlaces(cityObj.lat, cityObj.lng, cityObj.name);

        const itinerary = await generateGeminiLiveItinerary({
            destination: cityObj.name,
            sourceLocation: "Ahmedabad",
            days: 5,
            budget: 25000,
            travelStyle: "Leisure",
            interest: "Sightseeing",
            livePlaces
        });

        const dailyPlan = itinerary.dailyPlan || [];
        console.log(`Daily Plan length: ${dailyPlan.length} days`);

        const seenNamesInTrip = new Set();
        let cityHasDuplicates = false;
        let cityHasForbidden = false;

        dailyPlan.forEach((dayObj) => {
            console.log(`\n--- Day ${dayObj.day}: ${dayObj.title} ---`);
            (dayObj.timeline || []).forEach(item => {
                const rawName = item.name || "";
                const cleanName = rawName.replace(/^(Breakfast|Lunch|Dinner)\s+at\s+/i, "").trim().toLowerCase();

                console.log(`  [${item.time}] (${item.category}): ${item.name}`);

                if (seenNamesInTrip.has(cleanName)) {
                    console.error(`  ❌ DUPLICATE FOUND IN TRIP: "${rawName}"`);
                    cityHasDuplicates = true;
                }
                seenNamesInTrip.add(cleanName);

                forbiddenPhrases.forEach(forbidden => {
                    if (cleanName.includes(forbidden)) {
                        console.error(`  ❌ FORBIDDEN PLACEHOLDER / FAKE SUFFIX FOUND: "${rawName}"`);
                        cityHasForbidden = true;
                    }
                });
            });
        });

        if (!cityHasDuplicates && !cityHasForbidden) {
            console.log(`\n✅ PASSED: ${cityObj.name} itinerary has ZERO duplicates, ZERO fake suffixes, and ZERO placeholders.`);
        } else {
            console.error(`\n❌ FAILED: ${cityObj.name} itinerary validation failed.`);
            allTestsPassed = false;
        }
    }

    if (allTestsPassed) {
        console.log("\n======================================================");
        console.log("🎉 ALL ITINERARY UNIQUENESS & SUFFIX TESTS PASSED!");
        console.log("======================================================");
    } else {
        console.error("\n❌ TEST SUITE FAILED");
    }
}

testItineraryUniqueness().catch(err => {
    console.error("Test execution error:", err);
});

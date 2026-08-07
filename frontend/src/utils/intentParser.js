import { INDIAN_LOCATIONS } from "../services/api/locationService";

/**
 * Natural Language Intent Extractor
 * Parses natural language travel prompts and extracts structured parameters:
 * Destination, Source, Duration, Travelers Count, Travel Style, Budget Tier, Travel Mode, Travel Interest.
 *
 * Examples:
 * - "3 days in Udaipur with 3 friends" -> { destination: "Udaipur", days: 3, travelersCount: 4, travelStyle: "Friends" }
 * - "5 days honeymoon in Bali" -> { destination: "Bali", days: 5, travelersCount: 2, travelStyle: "Couple" }
 * - "7 day family trip to London with parents" -> { destination: "London", days: 7, travelersCount: 4, travelStyle: "Family" }
 * - "3 days Udaipur" -> { destination: "Udaipur", days: 3, travelersCount: 1, travelStyle: "Solo" }
 */
export const parseNaturalLanguageIntent = (queryText) => {
    if (!queryText || typeof queryText !== "string") return {};

    const text = queryText.trim();
    const lower = text.toLowerCase();
    const extracted = {};

    // 1. Extract Travel Duration / Days
    const daysMatch = lower.match(/\b(\d+)\s*-?\s*days?\b/i);
    if (daysMatch && daysMatch[1]) {
        const d = parseInt(daysMatch[1], 10);
        if (d >= 1 && d <= 30) {
            extracted.days = d;
        }
    }

    // 2. Extract Travel Mode
    if (/\b(flight|fly|air|airplane)\b/i.test(lower)) {
        extracted.travelMode = "Flight";
    } else if (/\b(train|rail|railway)\b/i.test(lower)) {
        extracted.travelMode = "Train";
    } else if (/\b(bus|volvo)\b/i.test(lower)) {
        extracted.travelMode = "Bus";
    } else if (/\b(car|drive|road trip|cab)\b/i.test(lower)) {
        extracted.travelMode = "Car";
    }

    // 3. Extract Budget Tier
    if (/\b(budget|cheap|backpacker|student|economy|low cost|affordable)\b/i.test(lower)) {
        extracted.budgetTier = "Low";
    } else if (/\b(luxury|5 star|five star|expensive|premium|vip)\b/i.test(lower)) {
        extracted.budgetTier = "Luxury";
    } else if (/\b(standard|medium|moderate|3 star)\b/i.test(lower)) {
        extracted.budgetTier = "Medium";
    }

    // 4. Extract Travel Style & Travelers Count
    // Pattern: "with N friends" -> N + 1
    const withFriendsMatch = lower.match(/\bwith\s+(\d+)\s+(?:friends?|buddies|pals|guys?)\b/i);
    const withPeopleMatch = lower.match(/\bwith\s+(\d+)\s+(?:people|persons?|adults?)\b/i);
    const numAdultsMatch = lower.match(/\b(\d+)\s+(?:adults?|people|persons?|travelers?)\b/i);

    if (withFriendsMatch && withFriendsMatch[1]) {
        const count = parseInt(withFriendsMatch[1], 10) + 1; // Me + N friends
        extracted.travelersCount = count;
        extracted.travelerCategory = `${count} Adults`;
        extracted.travelStyle = "Friends";
        extracted.travelInterest = "Friends";
    } else if (/\b(friends?|buddies|group of friends)\b/i.test(lower)) {
        extracted.travelStyle = "Friends";
        extracted.travelInterest = "Friends";
        extracted.travelersCount = 4;
        extracted.travelerCategory = "Group";
    } else if (/\b(honeymoon|couple|romantic|with my (?:wife|husband|partner|gf|bf))\b/i.test(lower)) {
        extracted.travelStyle = "Couple";
        extracted.travelInterest = "Honeymoon";
        extracted.travelersCount = 2;
        extracted.travelerCategory = "2 Adults";
    } else if (/\b(family|with parents|with kids|with children)\b/i.test(lower)) {
        extracted.travelStyle = "Family";
        extracted.travelInterest = "Family";
        extracted.travelersCount = 4;
        extracted.travelerCategory = "Family";
    } else if (/\b(solo|myself|alone|single traveler)\b/i.test(lower)) {
        extracted.travelStyle = "Solo";
        extracted.travelInterest = "Sightseeing";
        extracted.travelersCount = 1;
        extracted.travelerCategory = "1 Adult";
    } else if (withPeopleMatch && withPeopleMatch[1]) {
        const count = parseInt(withPeopleMatch[1], 10) + 1;
        extracted.travelersCount = count;
        extracted.travelerCategory = `${count} Adults`;
        extracted.travelStyle = count > 2 ? "Family" : "Couple";
    } else if (numAdultsMatch && numAdultsMatch[1]) {
        const count = parseInt(numAdultsMatch[1], 10);
        extracted.travelersCount = count;
        extracted.travelerCategory = `${count} Adults`;
        extracted.travelStyle = count === 1 ? "Solo" : count === 2 ? "Couple" : "Family";
    } else {
        // Default solo if unspecified
        extracted.travelersCount = 1;
        extracted.travelerCategory = "1 Adult";
        extracted.travelStyle = "Solo";
    }

    // 5. Extract Travel Interest Override if explicit
    if (/\b(beach|coastal|sea|water sports)\b/i.test(lower)) {
        extracted.travelInterest = "Beach";
    } else if (/\b(adventure|trek|trekking|hike|hiking|camping)\b/i.test(lower)) {
        extracted.travelInterest = "Adventure";
    } else if (/\b(heritage|historical|palace|fort|history)\b/i.test(lower)) {
        extracted.travelInterest = "Historical";
    } else if (/\b(spiritual|temple|pilgrimage|holy|religious|darshan)\b/i.test(lower)) {
        extracted.travelInterest = "Spiritual";
    } else if (/\b(nature|wildlife|forest|jungle|national park|tea garden)\b/i.test(lower)) {
        extracted.travelInterest = "Nature";
    } else if (/\b(food|culinary|street food)\b/i.test(lower)) {
        extracted.travelInterest = "Food";
    }

    // 6. Extract Source Location ("from <city>")
    const fromMatch = lower.match(/\bfrom\s+([a-zA-Z\s]+?)(?=\s+to|\s+for|\s+in|\s+by|\s+with|\s+under|\.|\!|\?|$)/i);
    if (fromMatch && fromMatch[1]) {
        const candidate = fromMatch[1].trim();
        const matchedLoc = INDIAN_LOCATIONS.find(
            (loc) => loc.name.toLowerCase() === candidate.toLowerCase()
        );
        if (matchedLoc) {
            extracted.sourceLocation = matchedLoc.name;
        } else if (candidate.length > 2) {
            extracted.sourceLocation = candidate.charAt(0).toUpperCase() + candidate.slice(1);
        }
    }

    // 7. Extract Target Destination ("to <city>", "visit <city>", "trip to <city>")
    const toMatch = lower.match(/(?:trip to|travel to|visit|going to|plan.*for|itinerary.*for|in|at|to)\s+([a-zA-Z\s]+?)(?=\s+from|\s+for|\s+in|\s+by|\s+with|\s+under|\.|\!|\?|$)/i);
    if (toMatch && toMatch[1]) {
        const candidate = toMatch[1].trim();
        const matchedLoc = INDIAN_LOCATIONS.find(
            (loc) => loc.name.toLowerCase() === candidate.toLowerCase()
        );
        if (matchedLoc) {
            extracted.destination = matchedLoc.name;
        } else if (candidate.length > 2 && !["the", "a", "an", "my", "our"].includes(candidate.toLowerCase())) {
            extracted.destination = candidate.charAt(0).toUpperCase() + candidate.slice(1);
        }
    }

    // Direct fallback for destination matching from known dataset if not caught by regex
    if (!extracted.destination) {
        for (const loc of INDIAN_LOCATIONS) {
            if (lower.includes(loc.name.toLowerCase())) {
                extracted.destination = loc.name;
                break;
            }
        }
    }

    return extracted;
};

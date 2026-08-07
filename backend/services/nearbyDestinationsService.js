import { fetchUnsplashDestinationPhoto } from "./unsplashService.js";
import { geocodeDestinationPipeline } from "./geocodingService.js";

// Haversine distance calculator between two lat/lng coordinates in km
const calculateDistanceKm = (lat1, lon1, lat2, lon2) => {
    if (!lat1 || !lon1 || !lat2 || !lon2) return 50;
    const R = 6371;
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c);
};

// Curated regional clusters of nearby destinations commonly visited together (50–300 km radius)
const CURATED_NEARBY_CLUSTERS = {
    "udaipur": [
        { name: "Nathdwara", state: "Rajasthan", country: "India", distanceKm: 48, travelTime: "1h 10m", recommendedTransport: "Car / Bus", bestDuration: "1 Day", budgetEstimate: "₹1,800", rating: 4.8, topAttraction: "Shrinathji Temple", bestSeason: "Winter / Monsoon", crowdLevel: "High" },
        { name: "Kumbhalgarh Fort", state: "Rajasthan", country: "India", distanceKm: 84, travelTime: "2h 00m", recommendedTransport: "Car / Bus", bestDuration: "1 Day", budgetEstimate: "₹2,500", rating: 4.9, topAttraction: "Badal Mahal & 36km Wall", bestSeason: "Winter / Monsoon", crowdLevel: "Moderate" },
        { name: "Ranakpur Jain Temple", state: "Rajasthan", country: "India", distanceKm: 93, travelTime: "2h 15m", recommendedTransport: "Car", bestDuration: "1 Day", budgetEstimate: "₹2,800", rating: 4.9, topAttraction: "1444 Carved Marble Pillars", bestSeason: "Winter / Spring", crowdLevel: "Moderate" },
        { name: "Mount Abu", state: "Rajasthan", country: "India", distanceKm: 163, travelTime: "3h 30m", recommendedTransport: "Car / Bus", bestDuration: "2 Days", budgetEstimate: "₹4,200", rating: 4.7, topAttraction: "Dilwara Temples & Nakki Lake", bestSeason: "Winter / Monsoon", crowdLevel: "High" },
        { name: "Chittorgarh Fort", state: "Rajasthan", country: "India", distanceKm: 115, travelTime: "2h 30m", recommendedTransport: "Car / Train", bestDuration: "1 Day", budgetEstimate: "₹2,200", rating: 4.8, topAttraction: "Vijay Stambha & Padmini Palace", bestSeason: "Winter", crowdLevel: "Moderate" },
        { name: "Eklingji Temple", state: "Rajasthan", country: "India", distanceKm: 22, travelTime: "45m", recommendedTransport: "Car / Bus", bestDuration: "Half Day", budgetEstimate: "₹1,200", rating: 4.7, topAttraction: "108 Temple Complex", bestSeason: "Winter", crowdLevel: "Moderate" },
        { name: "Haldighati", state: "Rajasthan", country: "India", distanceKm: 40, travelTime: "50m", recommendedTransport: "Car", bestDuration: "Half Day", budgetEstimate: "₹1,400", rating: 4.6, topAttraction: "Maharana Pratap Museum", bestSeason: "Winter", crowdLevel: "Low" },
        { name: "Jaisamand Lake", state: "Rajasthan", country: "India", distanceKm: 48, travelTime: "1h 15m", recommendedTransport: "Car", bestDuration: "Half Day", budgetEstimate: "₹1,600", rating: 4.6, topAttraction: "Dhebar Lake Islands", bestSeason: "Monsoon / Winter", crowdLevel: "Low" }
    ],
    "saputara": [
        { name: "Gira Waterfalls", state: "Gujarat", country: "India", distanceKm: 49, travelTime: "1h 00m", recommendedTransport: "Car / Bus", bestDuration: "Half Day", budgetEstimate: "₹1,200", rating: 4.8, topAttraction: "75ft Cascading Waterfalls", bestSeason: "Monsoon", crowdLevel: "High" },
        { name: "Vansda National Park", state: "Gujarat", country: "India", distanceKm: 40, travelTime: "50m", recommendedTransport: "Car", bestDuration: "1 Day", budgetEstimate: "₹1,800", rating: 4.6, topAttraction: "Dense Bamboo Forest Canopy", bestSeason: "Winter / Monsoon", crowdLevel: "Low" },
        { name: "Waghai Botanical Garden", state: "Gujarat", country: "India", distanceKm: 52, travelTime: "1h 10m", recommendedTransport: "Car / Bus", bestDuration: "Half Day", budgetEstimate: "₹1,000", rating: 4.5, topAttraction: "Rare Medicinal Plant Species", bestSeason: "Winter", crowdLevel: "Low" },
        { name: "Don Hill Station", state: "Gujarat", country: "India", distanceKm: 30, travelTime: "45m", recommendedTransport: "Car", bestDuration: "1 Day", budgetEstimate: "₹2,000", rating: 4.7, topAttraction: "High Altitude Tribal Village", bestSeason: "Monsoon / Winter", crowdLevel: "Low" },
        { name: "Purna Wildlife Sanctuary", state: "Gujarat", country: "India", distanceKm: 65, travelTime: "1h 30m", recommendedTransport: "Car", bestDuration: "1 Day", budgetEstimate: "₹2,200", rating: 4.6, topAttraction: "Teak Forests & Jungle Trek", bestSeason: "Winter", crowdLevel: "Low" },
        { name: "Wilson Hills", state: "Gujarat", country: "India", distanceKm: 110, travelTime: "2h 30m", recommendedTransport: "Car", bestDuration: "1 Day", budgetEstimate: "₹2,500", rating: 4.7, topAttraction: "Barumal Temple & Sea View", bestSeason: "Monsoon / Winter", crowdLevel: "Moderate" }
    ],
    "jaipur": [
        { name: "Amer Fort", state: "Rajasthan", country: "India", distanceKm: 11, travelTime: "25m", recommendedTransport: "Car / Auto", bestDuration: "Half Day", budgetEstimate: "₹1,500", rating: 4.9, topAttraction: "Sheesh Mahal & Elephant Ride", bestSeason: "Winter / Spring", crowdLevel: "High" },
        { name: "Nahargarh Fort", state: "Rajasthan", country: "India", distanceKm: 15, travelTime: "35m", recommendedTransport: "Car", bestDuration: "Half Day", budgetEstimate: "₹1,200", rating: 4.8, topAttraction: "Jaipur Sunset Viewpoint", bestSeason: "Winter", crowdLevel: "High" },
        { name: "Pushkar", state: "Rajasthan", country: "India", distanceKm: 145, travelTime: "2h 30m", recommendedTransport: "Car / Train", bestDuration: "1 Day", budgetEstimate: "₹3,200", rating: 4.7, topAttraction: "Brahma Temple & Sacred Lake", bestSeason: "Winter / Autumn", crowdLevel: "High" },
        { name: "Ajmer", state: "Rajasthan", country: "India", distanceKm: 135, travelTime: "2h 20m", recommendedTransport: "Car / Train", bestDuration: "1 Day", budgetEstimate: "₹2,800", rating: 4.7, topAttraction: "Ajmer Sharif Dargah", bestSeason: "Winter", crowdLevel: "Very High" },
        { name: "Bhangarh Fort", state: "Rajasthan", country: "India", distanceKm: 85, travelTime: "2h 00m", recommendedTransport: "Car", bestDuration: "1 Day", budgetEstimate: "₹2,200", rating: 4.6, topAttraction: "Haunted Archaeological Ruins", bestSeason: "Winter", crowdLevel: "Moderate" }
    ],
    "ahmedabad": [
        { name: "Statue of Unity", state: "Gujarat", country: "India", distanceKm: 198, travelTime: "3h 30m", recommendedTransport: "Car / Train", bestDuration: "2 Days", budgetEstimate: "₹4,800", rating: 4.9, topAttraction: "182m World's Tallest Statue", bestSeason: "Winter / Monsoon", crowdLevel: "Very High" },
        { name: "Modhera Sun Temple", state: "Gujarat", country: "India", distanceKm: 98, travelTime: "2h 00m", recommendedTransport: "Car / Bus", bestDuration: "1 Day", budgetEstimate: "₹2,200", rating: 4.8, topAttraction: "11th-Century Surya Kund", bestSeason: "Winter", crowdLevel: "Moderate" },
        { name: "Patan", state: "Gujarat", country: "India", distanceKm: 125, travelTime: "2h 30m", recommendedTransport: "Car / Bus", bestDuration: "1 Day", budgetEstimate: "₹2,500", rating: 4.8, topAttraction: "Rani ki Vav UNESCO Stepwell", bestSeason: "Winter", crowdLevel: "Moderate" },
        { name: "Polo Forest", state: "Gujarat", country: "India", distanceKm: 150, travelTime: "3h 00m", recommendedTransport: "Car", bestDuration: "1 Day", budgetEstimate: "₹2,800", rating: 4.7, topAttraction: "Ancient Jain Temples & Harnav River", bestSeason: "Monsoon / Winter", crowdLevel: "Moderate" },
        { name: "Lothal", state: "Gujarat", country: "India", distanceKm: 75, travelTime: "1h 30m", recommendedTransport: "Car", bestDuration: "Half Day", budgetEstimate: "₹1,800", rating: 4.6, topAttraction: "Harappan Civilization Port", bestSeason: "Winter", crowdLevel: "Low" }
    ],
    "tokyo": [
        { name: "Yokohama", state: "Kanagawa", country: "Japan", distanceKm: 30, travelTime: "30m", recommendedTransport: "Train", bestDuration: "1 Day", budgetEstimate: "₹4,500", rating: 4.8, topAttraction: "Minato Mirai 21 & Chinatown", bestSeason: "Spring / Autumn", crowdLevel: "High" },
        { name: "Kamakura", state: "Kanagawa", country: "Japan", distanceKm: 50, travelTime: "50m", recommendedTransport: "Train", bestDuration: "1 Day", budgetEstimate: "₹5,200", rating: 4.8, topAttraction: "Great Buddha Kotoku-in", bestSeason: "Spring / Autumn", crowdLevel: "High" },
        { name: "Nikko", state: "Tochigi", country: "Japan", distanceKm: 150, travelTime: "2h 00m", recommendedTransport: "Tobu Express Train", bestDuration: "1 Day", budgetEstimate: "₹7,500", rating: 4.9, topAttraction: "Toshogu Shrine & Kegon Falls", bestSeason: "Autumn / Spring", crowdLevel: "Moderate" },
        { name: "Hakone", state: "Kanagawa", country: "Japan", distanceKm: 90, travelTime: "1h 30m", recommendedTransport: "Romancecar Train", bestDuration: "2 Days", budgetEstimate: "₹9,500", rating: 4.9, topAttraction: "Lake Ashi Cruise & Onsens", bestSeason: "Autumn / Winter", crowdLevel: "High" },
        { name: "Mount Fuji (Kawaguchiko)", state: "Yamanashi", country: "Japan", distanceKm: 100, travelTime: "2h 00m", recommendedTransport: "Express Bus / Train", bestDuration: "1 Day", budgetEstimate: "₹8,500", rating: 5.0, topAttraction: "Chureito Pagoda & Mt Fuji View", bestSeason: "Spring / Autumn", crowdLevel: "Very High" }
    ],
    "paris": [
        { name: "Versailles", state: "Île-de-France", country: "France", distanceKm: 22, travelTime: "35m", recommendedTransport: "RER C Train", bestDuration: "1 Day", budgetEstimate: "₹5,500", rating: 4.9, topAttraction: "Palace & Hall of Mirrors", bestSeason: "Spring / Summer", crowdLevel: "Very High" },
        { name: "Giverny", state: "Normandy", country: "France", distanceKm: 75, travelTime: "1h 00m", recommendedTransport: "Train + Shuttle", bestDuration: "1 Day", budgetEstimate: "₹6,800", rating: 4.8, topAttraction: "Claude Monet Water Lily Gardens", bestSeason: "Spring / Summer", crowdLevel: "Moderate" },
        { name: "Disneyland Paris", state: "Île-de-France", country: "France", distanceKm: 32, travelTime: "40m", recommendedTransport: "RER A Train", bestDuration: "1 Day", budgetEstimate: "₹11,000", rating: 4.8, topAttraction: "Sleeping Beauty Castle", bestSeason: "Spring / Autumn", crowdLevel: "Very High" },
        { name: "Reims", state: "Grand Est", country: "France", distanceKm: 145, travelTime: "45m", recommendedTransport: "TGV High Speed Train", bestDuration: "1 Day", budgetEstimate: "₹9,500", rating: 4.7, topAttraction: "Champagne Houses & Gothic Cathedral", bestSeason: "Spring / Autumn", crowdLevel: "Moderate" }
    ],
    "london": [
        { name: "Windsor", state: "Berkshire", country: "United Kingdom", distanceKm: 35, travelTime: "40m", recommendedTransport: "Train", bestDuration: "1 Day", budgetEstimate: "₹4,800", rating: 4.8, topAttraction: "Windsor Castle & Great Park", bestSeason: "Spring / Summer", crowdLevel: "High" },
        { name: "Oxford", state: "Oxfordshire", country: "United Kingdom", distanceKm: 90, travelTime: "1h 00m", recommendedTransport: "Express Train", bestDuration: "1 Day", budgetEstimate: "₹5,500", rating: 4.9, topAttraction: "Bodleian Library & Colleges", bestSeason: "Spring / Autumn", crowdLevel: "High" },
        { name: "Cambridge", state: "Cambridgeshire", country: "United Kingdom", distanceKm: 95, travelTime: "1h 00m", recommendedTransport: "Express Train", bestDuration: "1 Day", budgetEstimate: "₹5,500", rating: 4.8, topAttraction: "River Cam Punting & King's College", bestSeason: "Spring / Summer", crowdLevel: "High" },
        { name: "Bath", state: "Somerset", country: "United Kingdom", distanceKm: 180, travelTime: "1h 25m", recommendedTransport: "GWR High Speed Train", bestDuration: "1 Day", budgetEstimate: "₹7,200", rating: 4.8, topAttraction: "Roman Baths & Georgian Architecture", bestSeason: "Spring / Autumn", crowdLevel: "Moderate" },
        { name: "Stonehenge", state: "Wiltshire", country: "United Kingdom", distanceKm: 140, travelTime: "2h 00m", recommendedTransport: "Train + Tour Bus", bestDuration: "1 Day", budgetEstimate: "₹6,800", rating: 4.6, topAttraction: "5,000-Year-Old Stone Circle", bestSeason: "Summer / Spring", crowdLevel: "High" }
    ]
};

/**
 * Fetch context-aware nearby excursions for a given destination city within 50-300 km radius
 */
export const getNearbyDestinationsForCity = async (cityName, targetGeo = null, filters = {}) => {
    if (!cityName) return [];

    const cleanCity = cityName.trim().toLowerCase();
    
    // Check if curated cluster exists
    let candidateList = CURATED_NEARBY_CLUSTERS[cleanCity];

    if (!candidateList || candidateList.length === 0) {
        // Fallback spatial distance calculation from target coordinates
        const lat = targetGeo?.lat || 20.5937;
        const lng = targetGeo?.lng || 78.9629;
        
        // General worldwide candidate pools
        const pool = [
            { name: "Mount Abu", state: "Rajasthan", country: "India", lat: 24.5926, lng: 72.7156, topAttraction: "Dilwara Temples & Nakki Lake", budgetEstimate: "₹3,500" },
            { name: "Udaipur", state: "Rajasthan", country: "India", lat: 24.5854, lng: 73.7125, topAttraction: "City Palace & Lake Pichola", budgetEstimate: "₹4,200" },
            { name: "Kumbhalgarh", state: "Rajasthan", country: "India", lat: 25.1479, lng: 73.5872, topAttraction: "Great Wall of India", budgetEstimate: "₹2,500" },
            { name: "Ranakpur", state: "Rajasthan", country: "India", lat: 25.1167, lng: 73.4667, topAttraction: "Marble Jain Temple", budgetEstimate: "₹2,200" },
            { name: "Goa", state: "Goa", country: "India", lat: 15.2993, lng: 74.1240, topAttraction: "Baga & Calangute Beaches", budgetEstimate: "₹4,500" },
            { name: "Lonavala", state: "Maharashtra", country: "India", lat: 18.7557, lng: 73.4091, topAttraction: "Tiger's Leap & Bhushi Dam", budgetEstimate: "₹3,000" },
            { name: "Mahabaleshwar", state: "Maharashtra", country: "India", lat: 17.9259, lng: 73.6577, topAttraction: "Venna Lake & Pratapgad Fort", budgetEstimate: "₹3,800" },
            { name: "Matheran", state: "Maharashtra", country: "India", lat: 18.9867, lng: 73.2679, topAttraction: "Louisa Point & Toy Train", budgetEstimate: "₹2,800" }
        ];

        candidateList = pool.map(item => {
            const dist = calculateDistanceKm(lat, lng, item.lat, item.lng);
            const hrs = (dist / 50).toFixed(1);
            return {
                name: item.name,
                state: item.state,
                country: item.country,
                distanceKm: dist,
                travelTime: `${hrs}h`,
                recommendedTransport: dist > 150 ? "Train / Car" : "Car / Bus",
                bestDuration: "1-2 Days",
                budgetEstimate: item.budgetEstimate,
                rating: 4.7,
                topAttraction: item.topAttraction,
                bestSeason: "Winter / Spring",
                crowdLevel: "Moderate"
            };
        }).filter(item => item.distanceKm >= 15 && item.distanceKm <= 350)
          .sort((a, b) => a.distanceKm - b.distanceKm);
    }

    // Enrich every nearby candidate with authentic photography and match score
    const enrichedList = await Promise.all(candidateList.map(async (item) => {
        const photoUrl = await fetchUnsplashDestinationPhoto(item.name);
        
        // Calculate AI Match Score based on filters
        let matchScore = 95 - Math.min(15, Math.round(item.distanceKm / 20));
        if (filters.budgetTier === "Budget" && item.budgetEstimate.includes("₹1") || item.budgetEstimate.includes("₹2")) matchScore += 3;
        if (filters.season && item.bestSeason.includes(filters.season)) matchScore += 2;
        matchScore = Math.min(99, Math.max(82, matchScore));

        return {
            ...item,
            photoUrl,
            imageUrl: photoUrl,
            matchScore,
            description: `Scenic excursion destination situated ${item.distanceKm} km from ${cityName}, featuring ${item.topAttraction}.`
        };
    }));

    return enrichedList;
};

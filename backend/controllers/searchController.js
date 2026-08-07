import Destination from "../models/Destination.js";
import Trip from "../models/Trip.js";
import Review from "../models/Review.js";
import axios from "axios";

/**
 * @desc    Global keyword index search across destinations, trips, reviews, and saved items
 * @route   GET /api/search/global
 * @access  Private
 */
export const searchGlobal = async (req, res, next) => {
    try {
        const { q } = req.query;

        if (!q || q.trim() === "") {
            return res.json({
                success: true,
                message: "Empty search query",
                data: { destinations: [], trips: [], reviews: [], savedItems: [] }
            });
        }

        const query = { $regex: q, $options: "i" };

        const destinations = await Destination.find({
            $or: [
                { destinationName: query },
                { state: query },
                { country: query },
                { category: query }
            ]
        }).limit(5);

        const tripQuery = { $or: [{ tripTitle: query }, { notes: query }] };
        if (req.user.role !== "Admin") tripQuery.userId = req.user._id;
        const trips = await Trip.find(tripQuery).limit(5);

        const reviews = await Review.find({ comment: query }).populate("destination", "destinationName").limit(5);

        // Include user's saved items matching query
        const savedItems = (req.user?.savedItems || []).filter(item =>
            item.title?.toLowerCase().includes(q.toLowerCase()) ||
            (item.destination && item.destination.toLowerCase().includes(q.toLowerCase()))
        ).slice(0, 5);

        return res.json({
            success: true,
            message: `Global query matches for key: ${q}`,
            data: { destinations, trips, reviews, savedItems }
        });

    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Smart Search recommends travel spots based on origin city using AI (any origin city)
 * @route   GET /api/search/recommend-smart
 * @access  Private
 */
export const recommendSmart = async (req, res, next) => {
    try {
        const origin = req.query.origin || "Ahmedabad";
        const apiKey = process.env.GEMINI_API_KEY;
        const openAIKey = process.env.OPENAI_API_KEY;

        let recommendations = null;

        const prompt = `You are a travel recommendation engine. Based on the origin city "${origin}", recommend 6 nearby or popular travel destinations that a tourist from ${origin} would enjoy.
Return ONLY a JSON array (no markdown, no extra keys) like this:
[
  { "name": "Real Destination Name", "distance": "XXX km", "rating": 4.8, "popularity": "Very High", "budget": "₹X,XXX - ₹X,XXX", "travelType": "Type / Interest", "season": "Best season" }
]
All destination names MUST BE REAL CITIES/PLACES and distances should be realistic driving/flight distances from ${origin}. Include a mix of nearby weekend getaways and popular longer-trip destinations. Return exactly 6 items.`;

        if (apiKey) {
            try {
                const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
                const res = await axios.post(geminiUrl, {
                    contents: [{ parts: [{ text: prompt }] }],
                    generationConfig: { responseMimeType: "application/json" }
                }, { timeout: 10000 });
                if (res.status === 200) {
                    const text = res.data.candidates[0].content.parts[0].text.trim();
                    const parsed = JSON.parse(text);
                    recommendations = Array.isArray(parsed) ? parsed : (parsed.recommendations || parsed.destinations || parsed.data || []);
                }
            } catch (err) {
                console.warn("[recommendSmart] Gemini error:", err.message);
            }
        } else if (openAIKey) {
            try {
                const res = await axios.post("https://api.openai.com/v1/chat/completions", {
                    model: "gpt-4o-mini",
                    messages: [{ role: "user", content: prompt }],
                    response_format: { type: "json_object" }
                }, {
                    headers: { Authorization: `Bearer ${openAIKey}` },
                    timeout: 10000
                });
                if (res.status === 200) {
                    const parsed = JSON.parse(res.data.choices[0].message.content.trim());
                    recommendations = Array.isArray(parsed) ? parsed : (parsed.recommendations || parsed.destinations || []);
                }
            } catch (err) {
                console.warn("[recommendSmart] OpenAI error:", err.message);
            }
        }

        // Real origin-bound fallback matching origin location
        if (!recommendations || !Array.isArray(recommendations) || recommendations.length === 0) {
            const originLower = origin.toLowerCase();
            if (originLower.includes("mumbai") || originLower.includes("pune")) {
                recommendations = [
                    { name: "Lonavala", distance: "83 km", rating: 4.6, popularity: "Very High", budget: "₹4,000 - ₹8,000", travelType: "Hill Station / Nature", season: "Monsoon / Winter" },
                    { name: "Mahabaleshwar", distance: "230 km", rating: 4.7, popularity: "High", budget: "₹6,000 - ₹12,000", travelType: "Scenic Hill Station", season: "Winter" },
                    { name: "Goa", distance: "580 km", rating: 4.9, popularity: "Extreme", budget: "₹10,000 - ₹25,000", travelType: "Beach & Nightlife", season: "November to March" },
                    { name: "Alibaug", distance: "95 km", rating: 4.5, popularity: "High", budget: "₹5,000 - ₹10,000", travelType: "Coastal Weekend Getaway", season: "Winter" },
                    { name: "Udaipur", distance: "750 km", rating: 4.8, popularity: "Very High", budget: "₹12,000 - ₹22,000", travelType: "Royal Lakes & Heritage", season: "Winter" },
                    { name: "Manali", distance: "1,600 km", rating: 4.8, popularity: "High", budget: "₹18,000 - ₹30,000", travelType: "Snow & Adventure", season: "October to June" }
                ];
            } else if (originLower.includes("delhi") || originLower.includes("gurgaon") || originLower.includes("noida")) {
                recommendations = [
                    { name: "Agra", distance: "230 km", rating: 4.8, popularity: "Very High", budget: "₹3,000 - ₹8,000", travelType: "Heritage / Wonder of World", season: "Winter" },
                    { name: "Jaipur", distance: "280 km", rating: 4.9, popularity: "Extreme", budget: "₹6,000 - ₹15,000", travelType: "Forts & Palaces", season: "October to March" },
                    { name: "Rishikesh", distance: "240 km", rating: 4.7, popularity: "High", budget: "₹4,000 - ₹9,000", travelType: "Yoga & Rafting", season: "Spring / Autumn" },
                    { name: "Shimla", distance: "340 km", rating: 4.6, popularity: "Very High", budget: "₹8,000 - ₹16,000", travelType: "Pine Valley & Ridge Walk", season: "Summer / Winter Snow" },
                    { name: "Manali", distance: "530 km", rating: 4.8, popularity: "Extreme", budget: "₹12,000 - ₹22,000", travelType: "Himalayan Snow & Adventure", season: "Year Round" },
                    { name: "Varanasi", distance: "800 km", rating: 4.9, popularity: "High", budget: "₹7,000 - ₹14,000", travelType: "Spiritual Ghats & Aarti", season: "Winter" }
                ];
            } else {
                // Default origin (e.g. Ahmedabad, Surat, Vadodara, Bengaluru, Hyderabad, Kolkata)
                recommendations = [
                    { name: "Udaipur", distance: "260 km", rating: 4.9, popularity: "Very High", budget: "₹8,000 - ₹16,000", travelType: "Lake City / Royal Heritage", season: "October to March" },
                    { name: "Mount Abu", distance: "220 km", rating: 4.6, popularity: "High", budget: "₹5,000 - ₹10,000", travelType: "Hill Station & Dilwara Temples", season: "Year Round" },
                    { name: "Rann of Kutch", distance: "400 km", rating: 4.8, popularity: "Extreme", budget: "₹10,000 - ₹18,000", travelType: "White Desert Festival", season: "November to February" },
                    { name: "Goa", distance: "870 km", rating: 4.9, popularity: "Extreme", budget: "₹12,000 - ₹25,000", travelType: "Beaches & Water Sports", season: "November to March" },
                    { name: "Manali", distance: "1,150 km", rating: 4.8, popularity: "High", budget: "₹15,000 - ₹28,000", travelType: "Snow Mountains & Valleys", season: "Summer / Winter" },
                    { name: "Saputara", distance: "400 km", rating: 4.5, popularity: "Moderate", budget: "₹4,000 - ₹8,000", travelType: "Monsoon Hill Station", season: "July to February" }
                ];
            }
        }

        return res.json({
            success: true,
            message: `Smart recommendations for origin: ${origin}`,
            data: recommendations
        });

    } catch (error) {
        next(error);
    }
};

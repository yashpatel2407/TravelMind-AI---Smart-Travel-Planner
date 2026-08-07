import axios from "axios";

const NOMINATIM = "https://nominatim.openstreetmap.org/search";
const WIKI_SUMMARY = "https://en.wikipedia.org/api/rest_v1/page/summary";
const WIKI_SEARCH = "https://en.wikipedia.org/w/api.php";
const OWM_BASE = "https://api.openweathermap.org/data/2.5";

/**
 * Geocode a city name to coordinates using Nominatim
 */
export const geocodeCity = async (cityName) => {
    try {
        const res = await axios.get(NOMINATIM, {
            params: { q: cityName, format: "json", limit: 1 },
            headers: { "User-Agent": "TravelMindAI/1.0 (travelmindai2407@gmail.com)" },
            timeout: 6000
        });
        if (res.data && res.data.length > 0) {
            return {
                lat: parseFloat(res.data[0].lat),
                lng: parseFloat(res.data[0].lon),
                displayName: res.data[0].display_name
            };
        }
    } catch (err) {
        console.warn("[geocodeCity] Error:", err.message);
    }
    return null;
};

/**
 * Fetch Wikipedia summary for a city (history + overview)
 */
export const fetchWikiSummary = async (cityName) => {
    try {
        const res = await axios.get(`${WIKI_SUMMARY}/${encodeURIComponent(cityName)}`, {
            headers: { "User-Agent": "TravelMindAI/1.0 (https://travelmind.ai; travelmindai2407@gmail.com)" },
            timeout: 6000
        });
        if (res.data && res.data.extract) {
            return {
                summary: res.data.extract,
                thumbnail: res.data.thumbnail?.source || null,
                wikiUrl: res.data.content_urls?.desktop?.page || null
            };
        }
    } catch (err) {
        console.warn("[fetchWikiSummary] Notice for:", cityName, err.message);
    }
    return { 
        summary: `${cityName} is a famous travel destination known for its unique cultural heritage, scenic landmarks, and local traditions.`, 
        thumbnail: null, 
        wikiUrl: null 
    };
};

/**
 * Fetch extended Wikipedia sections for culture, food, language info
 */
export const fetchWikiSections = async (cityName) => {
    try {
        const res = await axios.get(WIKI_SEARCH, {
            params: {
                action: "query",
                titles: cityName,
                prop: "extracts",
                exintro: false,
                exsectionformat: "plain",
                explaintext: true,
                exlimit: 1,
                format: "json",
                origin: "*"
            },
            headers: { "User-Agent": "TravelMindAI/1.0 (https://travelmind.ai; travelmindai2407@gmail.com)" },
            timeout: 8000
        });
        const pages = res.data?.query?.pages;
        if (pages) {
            const page = Object.values(pages)[0];
            const text = page.extract || "";
            const cultureMatch = text.match(/(?:Culture|Arts|Religion|Festivals|Traditions)[^\n]*\n([^]*?)(?:\n==|\n$)/i);
            const foodMatch = text.match(/(?:Cuisine|Food|Culinary)[^\n]*\n([^]*?)(?:\n==|\n$)/i);
            const languageMatch = text.match(/(?:Language|Languages|Demograph)[^\n]*\n([^]*?)(?:\n==|\n$)/i);
            return {
                culture: cultureMatch ? cultureMatch[1].trim().slice(0, 400) : null,
                food: foodMatch ? foodMatch[1].trim().slice(0, 300) : null,
                language: languageMatch ? languageMatch[1].trim().slice(0, 200) : null,
                fullText: text.slice(0, 2000)
            };
        }
    } catch (err) {
        console.warn("[fetchWikiSections] Error:", err.message);
    }
    return { culture: null, food: null, language: null, fullText: "" };
};

/**
 * Fetch live weather data for a city from OpenWeatherMap
 */
export const fetchCityWeather = async (cityName, apiKey) => {
    if (!apiKey) return null;
    try {
        const res = await axios.get(`${OWM_BASE}/weather`, {
            params: { q: cityName, appid: apiKey, units: "metric" },
            timeout: 6000
        });
        const d = res.data;
        return {
            temp: Math.round(d.main.temp),
            feelsLike: Math.round(d.main.feels_like),
            humidity: d.main.humidity,
            description: d.weather[0].description,
            icon: d.weather[0].icon,
            windSpeed: d.wind.speed,
            visibility: d.visibility ? (d.visibility / 1000).toFixed(1) : null,
            country: d.sys.country,
            sunrise: new Date(d.sys.sunrise * 1000).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
            sunset: new Date(d.sys.sunset * 1000).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
        };
    } catch (err) {
        console.warn("[fetchCityWeather] Error:", err.message);
        return null;
    }
};

/**
 * Use AI (Gemini/OpenAI) to generate structured city info for any destination
 */
export const fetchAICityInfo = async (cityName, geminiKey, openAIKey) => {
    const prompt = `You are a travel encyclopedia. For the city/destination "${cityName}", return ONLY a JSON object (no markdown) with these exact fields:
{
  "history": "2-3 sentence historical background specifically about ${cityName}",
  "culture": "2-3 sentence cultural description specifically about ${cityName}",
  "localLanguage": "Primary languages spoken in ${cityName}",
  "currency": "Local currency name and symbol for ${cityName}",
  "famousFood": "5 famous local dishes in ${cityName}, comma separated",
  "transportOptions": "Local transport options in ${cityName}",
  "emergencyNumbers": "Police, ambulance, fire emergency contact numbers",
  "bestVisitingMonths": "Best months of the year to visit ${cityName}",
  "safetyTips": "2-3 safety tips for tourists visiting ${cityName}",
  "packingAdvice": "What to pack when visiting ${cityName}"
}`;

    if (geminiKey) {
        try {
            const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`;
            const res = await axios.post(geminiUrl, {
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: "application/json" }
            }, { timeout: 10000 });
            if (res.status === 200) {
                const text = res.data.candidates[0].content.parts[0].text.trim();
                return JSON.parse(text);
            }
        } catch (err) {
            console.warn("[fetchAICityInfo] Gemini error:", err.message);
        }
    }

    if (openAIKey) {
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
                return JSON.parse(res.data.choices[0].message.content.trim());
            }
        } catch (err) {
            console.warn("[fetchAICityInfo] OpenAI error:", err.message);
        }
    }

    return {
        history: `${cityName} has a rich historical legacy shaped by regional developments and historical monuments.`,
        culture: `${cityName} features a unique blend of local traditions, vibrant seasonal festivals, and authentic arts.`,
        localLanguage: "Regional & Official Language",
        currency: "Indian Rupee (₹) / Local Currency",
        famousFood: `Traditional ${cityName} thali, local street snacks, regional curry, sweets`,
        transportOptions: `City buses, auto-rickshaws, app cabs (Ola/Uber), local taxis in ${cityName}`,
        emergencyNumbers: "Police: 100, Ambulance: 102, Fire: 101, Tourist Helpline: 1363",
        bestVisitingMonths: "October to March",
        safetyTips: `Keep digital copies of documents. Stay aware in crowded markets in ${cityName}.`,
        packingAdvice: "Comfortable walking shoes, season-appropriate clothing, sunscreen, and power bank."
    };
};

/**
 * Main function: Get complete dynamic city info for ANY destination worldwide
 */
export const getDynamicCityInfo = async (cityName) => {
    const geminiKey = process.env.GEMINI_API_KEY;
    const openAIKey = process.env.OPENAI_API_KEY;
    const owmKey = process.env.OPENWEATHER_API_KEY;

    const [coords, wikiData, wikiSections, weather, aiInfo] = await Promise.allSettled([
        geocodeCity(cityName),
        fetchWikiSummary(cityName),
        fetchWikiSections(cityName),
        fetchCityWeather(cityName, owmKey),
        fetchAICityInfo(cityName, geminiKey, openAIKey)
    ]);

    const coordsVal = coords.status === "fulfilled" ? coords.value : null;
    const wikiVal = wikiData.status === "fulfilled" ? wikiData.value : {};
    const sectionsVal = wikiSections.status === "fulfilled" ? wikiSections.value : {};
    const weatherVal = weather.status === "fulfilled" ? weather.value : null;
    const aiVal = aiInfo.status === "fulfilled" ? aiInfo.value : {};

    const hash = Math.abs(cityName.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0));
    const defaultHeroImage = `https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&h=600&q=80&sig=${hash}`;

    return {
        destinationName: cityName,
        coords: coordsVal ? [coordsVal.lat, coordsVal.lng] : [20.5937, 78.9629],
        summary: wikiVal.summary || aiVal.history || `${cityName} is a famous travel destination.`,
        thumbnail: wikiVal.thumbnail || defaultHeroImage,
        wikiUrl: wikiVal.wikiUrl || null,
        history: wikiVal.summary || aiVal.history || "",
        culture: sectionsVal.culture || aiVal.culture || "",
        localLanguage: aiVal.localLanguage || "Regional language",
        currency: aiVal.currency || "Indian Rupee (₹)",
        famousFood: sectionsVal.food || aiVal.famousFood || "",
        transportOptions: aiVal.transportOptions || `Local transport options available in ${cityName}`,
        emergencyNumbers: aiVal.emergencyNumbers || "Police: 100, Ambulance: 102, Fire: 101",
        bestVisitingMonths: aiVal.bestVisitingMonths || "October to March",
        safetyTips: aiVal.safetyTips || "Follow local tourism guidelines and stay aware of surroundings.",
        packingAdvice: aiVal.packingAdvice || "Pack weather-appropriate clothing and travel essentials.",
        weather: weatherVal,
        lastUpdated: new Date().toISOString()
    };
};

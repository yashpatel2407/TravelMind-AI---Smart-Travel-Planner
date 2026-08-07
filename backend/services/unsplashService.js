import axios from "axios";

const unsplashImageCache = new Map();

/**
 * Fetch high-resolution authentic photography from Unsplash API & Wikimedia Commons API
 * Fallback gracefully if rate-limited or key missing.
 */
export const fetchUnsplashDestinationPhoto = async (query) => {
    if (!query || typeof query !== "string") {
        return "/images/destinations/fallback-destination.jpg";
    }

    const cleanQuery = query.trim().toLowerCase();
    if (unsplashImageCache.has(cleanQuery)) {
        return unsplashImageCache.get(cleanQuery);
    }

    // 1. Try Unsplash API
    const accessKey = process.env.UNSPLASH_ACCESS_KEY || "0871AzKbBra0Mjbmii3i84zQTH60cG9ZX43C8TNYJ-4";

    if (accessKey) {
        try {
            const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(cleanQuery + " travel tourism landmark")}&per_page=1&orientation=landscape`;
            const res = await axios.get(url, {
                headers: { Authorization: `Client-ID ${accessKey}` },
                timeout: 4000
            });

            if (res.data?.results && Array.isArray(res.data.results) && res.data.results.length > 0) {
                const photoUrl = res.data.results[0].urls?.regular || res.data.results[0].urls?.small;
                if (photoUrl) {
                    unsplashImageCache.set(cleanQuery, photoUrl);
                    return photoUrl;
                }
            }
        } catch (err) {
            console.warn(`[Unsplash API] Notice for "${cleanQuery}":`, err.message);
        }
    }

    // 2. Try Wikipedia / Wikimedia Commons REST API (100% Free real photos)
    try {
        const wikiUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query.trim())}`;
        const wikiRes = await axios.get(wikiUrl, { timeout: 3500 });
        if (wikiRes.data && (wikiRes.data.thumbnail?.source || wikiRes.data.originalimage?.source)) {
            const wikiPhoto = wikiRes.data.originalimage?.source || wikiRes.data.thumbnail?.source;
            unsplashImageCache.set(cleanQuery, wikiPhoto);
            return wikiPhoto;
        }
    } catch (wikiErr) {
        console.warn(`[Wikimedia API] Notice for "${cleanQuery}":`, wikiErr.message);
    }

    // High quality Unsplash direct CDN fallback photos for major destinations
    const directFallbackMap = {
        "goa": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        "manali": "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
        "udaipur": "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80",
        "jaipur": "https://images.unsplash.com/photo-1477584305882-3d7c8fc3afb2?auto=format&fit=crop&w=800&q=80",
        "ahmedabad": "https://images.unsplash.com/photo-1609825488888-3a766db05542?auto=format&fit=crop&w=800&q=80",
        "kashmir": "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=800&q=80",
        "leh ladakh": "https://images.unsplash.com/photo-1597079910443-60c43fc4f929?auto=format&fit=crop&w=800&q=80",
        "munnar": "https://images.unsplash.com/photo-1602216056096-3c40cc0c9944?auto=format&fit=crop&w=800&q=80",
        "coorg": "https://images.unsplash.com/photo-1589982441113-ffdf95df5be4?auto=format&fit=crop&w=800&q=80",
        "saputara": "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=800&q=80",
        "wilson hills": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        "matheran": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
        "mahabaleshwar": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80",
        "rann of kutch": "https://images.unsplash.com/photo-1615959189197-484c0fc98817?auto=format&fit=crop&w=800&q=80"
    };

    const fallbackUrl = directFallbackMap[cleanQuery] || "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80";
    unsplashImageCache.set(cleanQuery, fallbackUrl);
    return fallbackUrl;
};

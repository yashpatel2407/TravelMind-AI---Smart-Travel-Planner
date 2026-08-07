import Fuse from "fuse.js";
import fs from "fs";
import path from "path";

// Load comprehensive cities dataset
let CITIES_LIST = [];
try {
    const __dirname = path.resolve();
    const filePath = path.join(__dirname, "data", "cities.json");
    if (fs.existsSync(filePath)) {
        const fileData = fs.readFileSync(filePath, "utf-8");
        CITIES_LIST = JSON.parse(fileData);
    }
} catch (err) {
    console.warn("[fuzzySearchService] Notice loading cities.json:", err.message);
}

if (!CITIES_LIST || CITIES_LIST.length === 0) {
    CITIES_LIST = [
        { name: "Kathlal", state: "Gujarat", country: "India" },
        { name: "Kathua", state: "Jammu & Kashmir", country: "India" },
        { name: "Kathgodam", state: "Uttarakhand", country: "India" },
        { name: "Kheda", state: "Gujarat", country: "India" },
        { name: "Ahmedabad", state: "Gujarat", country: "India" },
        { name: "Manali", state: "Himachal Pradesh", country: "India" },
        { name: "Goa", state: "Goa", country: "India" },
        { name: "Udaipur", state: "Rajasthan", country: "India" },
        { name: "Jaipur", state: "Rajasthan", country: "India" },
        { name: "Leh Ladakh", state: "Ladakh", country: "India" },
        { name: "Kashmir", state: "Jammu & Kashmir", country: "India" },
        { name: "Munnar", state: "Kerala", country: "India" },
        { name: "Coorg", state: "Karnataka", country: "India" },
        { name: "Saputara", state: "Gujarat", country: "India" },
        { name: "Rann of Kutch", state: "Gujarat", country: "India" }
    ];
}

/**
 * Backend Validation - normalize input string
 * - Convert lowercase
 * - Remove extra spaces & punctuation
 * - Remove excessive repeated characters (e.g. maaaanali -> manali)
 * - Strip common travel descriptor suffixes (e.g. "Udaipur Lakes" -> "Udaipur")
 */
export const normalizeInputString = (str) => {
    if (!str || typeof str !== "string") return "";
    let clean = str.toLowerCase().trim();
    clean = clean.replace(/[^\w\s]/gi, "");
    clean = clean.replace(/\s+/g, " ");
    clean = clean.replace(/(.)\1{2,}/g, "$1");

    // Strip travel descriptor suffixes so "Udaipur Lakes" -> "udaipur"
    const travelSuffixes = [
        "beachside", "beach side", "beaches", "beach",
        "lakes", "lake", "peaks", "peak", "hills", "hill",
        "forts", "fort", "pass", "valley", "valleys",
        "highlands", "highlands", "mountains", "mountain",
        "plateau", "desert", "forests", "forest",
        "islands", "island", "waterfalls", "waterfall",
        "city", "town", "heritage", "historical", "cultural",
        "adventure", "nature", "wildlife", "backwaters"
    ];
    for (const suffix of travelSuffixes) {
        if (clean.endsWith(" " + suffix)) {
            clean = clean.slice(0, clean.length - suffix.length - 1).trim();
            break;
        }
    }

    return clean;
};

// Fuse.js Options: threshold 0.25 (~75% similarity required)
const fuseOptions = {
    keys: ["name"],
    threshold: 0.25,
    distance: 100,
    ignoreLocation: true,
    includeScore: true,
    minMatchCharLength: 3
};

const fuseInstance = new Fuse(CITIES_LIST, fuseOptions);

/**
 * Smart Destination Resolver using strict score threshold <= 0.15
 */
export const resolveSmartDestination = (inputName) => {
    if (!inputName || typeof inputName !== "string" || !inputName.trim()) {
        return {
            originalInput: "",
            correctedName: "",
            wasCorrected: false,
            found: false,
            confidenceScore: 0,
            noticeMessage: "Destination not found. Please check the spelling or choose one of the suggested locations.",
            suggestions: []
        };
    }

    const rawTrimmed = inputName.trim();
    const normalized = normalizeInputString(rawTrimmed);

    // 1. Exact or Case-insensitive match check
    const exactMatch = CITIES_LIST.find(c => c.name.toLowerCase() === normalized);
    if (exactMatch) {
        return {
            originalInput: rawTrimmed,
            correctedName: exactMatch.name,
            wasCorrected: rawTrimmed !== exactMatch.name,
            found: true,
            confidenceScore: 1,
            noticeMessage: rawTrimmed !== exactMatch.name ? `Showing results for "${exactMatch.name}"` : "",
            matchDetails: exactMatch,
            suggestions: []
        };
    }

    // Common typo aliases mapping
    const commonAliases = {
        "kathll": "Kathlal",
        "kathlal": "Kathlal",
        "manli": "Manali",
        "mnli": "Manali",
        "udipur": "Udaipur",
        "udaypur": "Udaipur",
        "jaipr": "Jaipur",
        "jaypur": "Jaipur",
        "ahmdabad": "Ahmedabad",
        "ahmedbad": "Ahmedabad",
        "kashmr": "Kashmir",
        "kasmir": "Kashmir",
        "leh ladak": "Leh Ladakh",
        "munar": "Munnar",
        "coorg": "Coorg",
        "kodagu": "Coorg",
        "kerala": "Munnar",
        "gulmarg": "Kashmir",
        "srinagar": "Kashmir",
        "pahalgam": "Kashmir",
        "shimla": "Shimla",
        "simla": "Shimla",
        "ooti": "Ooty",
        "ootacamund": "Ooty",
        "udhagamandalam": "Ooty",
        "darjeeling": "Darjeeling",
        "darjiling": "Darjeeling",
        "varnasi": "Varanasi",
        "benaras": "Varanasi",
        "benares": "Varanasi",
        "haridwaar": "Haridwar",
        "rishikesh": "Rishikesh",
        "rann kutch": "Rann of Kutch",
        "rann of kutch": "Rann of Kutch",
        "kutch": "Rann of Kutch",
        "saputara": "Saputara",
        "mussorie": "Mussoorie",
        "mussoori": "Mussoorie",
        "nainital": "Nainital",
        "nanital": "Nainital",
        "puri": "Puri",
        "ajmer": "Ajmer",
        "jodhpur": "Jodhpur",
        "amritsar": "Amritsar",
        "amritsar golden temple": "Amritsar",
        "port blair": "Port Blair",
        "andaman": "Port Blair",
        "andamans": "Port Blair",
        "lakshadweep": "Kavaratti",
        "ladakh": "Leh Ladakh",
        "leh": "Leh Ladakh",
        "spiti": "Spiti Valley",
        "hampi": "Hampi",
        "khajuraho": "Khajuraho",
        "mahabaleshwar": "Mahabaleshwar",
        "lonavala": "Lonavala",
        "lonavla": "Lonavala",
        "kochi": "Kochi",
        "cochin": "Kochi",
        "alleppey": "Alleppey",
        "alappuzha": "Alleppey",
        "trivandrum": "Thiruvananthapuram",
        "tirupati": "Tirupati",
        "mysore": "Mysore",
        "mysuru": "Mysore",
        "agra": "Agra",
        "taj mahal": "Agra",
        "vrindavan": "Mathura",
        "mathura vrindavan": "Mathura",
    };

    if (commonAliases[normalized]) {
        const target = commonAliases[normalized];
        const cityItem = CITIES_LIST.find(c => c.name.toLowerCase() === target.toLowerCase()) || { name: target, state: "India", country: "India" };
        return {
            originalInput: rawTrimmed,
            correctedName: cityItem.name,
            wasCorrected: true,
            found: true,
            confidenceScore: 0.95,
            noticeMessage: `Showing results for "${cityItem.name}"`,
            matchDetails: cityItem,
            suggestions: []
        };
    }

    // 2. Fuse.js Search with relaxed threshold check
    const results = fuseInstance.search(normalized);

    if (results.length === 0 || results[0].score > 0.25) {
        // Similarity < 75%: Return Destination not found error.
        const suggestions = (results || []).slice(0, 4).map(r => r.item.name);
        return {
            originalInput: rawTrimmed,
            correctedName: rawTrimmed,
            wasCorrected: false,
            found: false,
            confidenceScore: results[0] ? 1 - results[0].score : 0,
            noticeMessage: "Destination not found. Please check the spelling or choose one of the suggested locations.",
            suggestions
        };
    }

    // Similarity >= 85% (score <= 0.15)
    const bestMatch = results[0].item;
    const suggestions = results.slice(0, 4).map(r => r.item.name);

    return {
        originalInput: rawTrimmed,
        correctedName: bestMatch.name,
        wasCorrected: true,
        found: true,
        confidenceScore: 1 - results[0].score,
        noticeMessage: `Showing results for "${bestMatch.name}"`,
        matchDetails: bestMatch,
        suggestions
    };
};

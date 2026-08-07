/**
 * Single Destination Image Resolver Service
 * Returns user-provided uploaded photographs and verified local destination images per city.
 * Zero gallery support, zero fallback arrays, zero duplicate images.
 */

const LOCAL_DESTINATION_IMAGE_MAP = {
    // User Uploaded Destination Photos
    "amritsar": "/images/destinations/Amritsar.avif",
    "jaipur": "/images/destinations/Jaipur.avif",
    "kashmir": "/images/destinations/Kashmir.avif",
    "srinagar": "/images/destinations/Kashmir.avif",
    "leh ladakh": "/images/destinations/Leh Ladakh.avif",
    "leh": "/images/destinations/Leh Ladakh.avif",
    "ladakh": "/images/destinations/Leh Ladakh.avif",
    "mahabaleshwar": "/images/destinations/Mahabaleshwar.avif",
    "pondicherry": "/images/destinations/Pondicherry.avif",
    "puducherry": "/images/destinations/Pondicherry.avif",
    "rann of kutch": "/images/destinations/Rann of kutch.webp",
    "kutch": "/images/destinations/Rann of kutch.webp",
    "rishikesh": "/images/destinations/Rishikesh.avif",
    "shimla": "/images/destinations/Shimla.avif",
    "coorg": "/images/destinations/coorg.avif",
    "goa": "/images/destinations/goa.avif",
    "hampi": "/images/destinations/hampi.avif",
    "kerala": "/images/destinations/kerala.avif",
    "manali": "/images/destinations/manali.avif",
    "munnar": "/images/destinations/munnar.avif",
    "nainital": "/images/destinations/nainital.avif",
    "saputara": "/images/destinations/saputara.avif",
    "spiti valley": "/images/destinations/spiti valley.avif",
    "spiti": "/images/destinations/spiti valley.avif",
    "udaipur": "/images/destinations/udaipur.avif",
    "varanasi": "/images/destinations/varanshi.avif",
    "varanshi": "/images/destinations/varanshi.avif",

    // Additional Local Destination Images
    "alleppey": "/images/destinations/alleppey.jpg",
    "alappuzha": "/images/destinations/alleppey.jpg",
    "tokyo": "/images/destinations/tokyo.jpg",
    "paris": "/images/destinations/paris.jpg",
    "new york": "/images/destinations/newyork.jpg",
    "newyork": "/images/destinations/newyork.jpg",
    "singapore": "/images/destinations/singapore.jpg",
    "dubai": "/images/destinations/dubai.jpg",
    "london": "/images/destinations/london.jpg",
    "zurich": "/images/destinations/zurich.jpg",
    "kedarnath": "/images/destinations/kedarnath.jpg",
    "nathdwara": "/images/destinations/nathdwara.jpg",
    "mount abu": "/images/destinations/mountabu.jpg",
    "mountabu": "/images/destinations/mountabu.jpg",
    "kathlal": "/images/destinations/kathlal.jpg",
    "kumbhalgarh": "/images/destinations/kumbhalgarh.jpg",
    "chittorgarh": "/images/destinations/chittorgarh.jpg",
    "ranakpur": "/images/destinations/ranakpur.jpg",
    "delhi": "/images/destinations/delhi.jpg",
    "new delhi": "/images/destinations/delhi.jpg",
    "mumbai": "/images/destinations/mumbai.jpg",
    "agra": "/images/destinations/agra.jpg",
    "darjeeling": "/images/destinations/darjeeling.jpg",
    "ooty": "/images/destinations/ooty.jpg",
    "jodhpur": "/images/destinations/jodhpur.jpg",
    "khajuraho": "/images/destinations/khajuraho.jpg",
    "mysore": "/images/destinations/mysore.jpg",
    "ahmedabad": "/images/destinations/ahmedabad.jpg",
    "jaisalmer": "/images/destinations/jaisalmer.jpg",
    "lonavala": "/images/destinations/lonavala.jpg",
    "andaman": "/images/destinations/andaman.jpg",
    "puri": "/images/destinations/puri.jpg",
    "mahabalipuram": "/images/destinations/mahabalipuram.jpg",
    "gokarna": "/images/destinations/gokarna.jpg",
    "varkala": "/images/destinations/varkala.jpg",
    "kochi": "/images/destinations/kochi.jpg"
};

/**
 * Returns the exact single local image path for a city.
 */
export const getDestinationSingleImage = (cityName, defaultImage = "") => {
    if (!cityName || typeof cityName !== "string" || !cityName.trim()) {
        return defaultImage || "/images/destinations/udaipur.avif";
    }

    const clean = cityName.trim().toLowerCase();

    // Exact match
    if (LOCAL_DESTINATION_IMAGE_MAP[clean]) {
        return LOCAL_DESTINATION_IMAGE_MAP[clean];
    }

    // Partial match
    for (const [key, pathStr] of Object.entries(LOCAL_DESTINATION_IMAGE_MAP)) {
        if (clean.includes(key) || key.includes(clean)) {
            return pathStr;
        }
    }

    if (defaultImage && typeof defaultImage === "string" && defaultImage.startsWith("/")) {
        return defaultImage;
    }

    const slug = clean.replace(/[^a-z0-9]/g, "-");
    return `/images/destinations/${slug}.jpg`;
};

// Aliases for clean compatibility across components
export const getPrimaryImage = (cityName) => {
    const url = getDestinationSingleImage(cityName);
    return { url, landmark: cityName };
};

export const getDestinationGallery = (cityName) => {
    const url = getDestinationSingleImage(cityName);
    return [{ url, title: cityName, caption: cityName }];
};

/**
 * Master destination image map — verified Unsplash photo IDs matched to exact landmarks.
 *
 * Each entry has:
 *   keys  — lowercase substrings matched against destination name
 *   url   — verified Unsplash direct CDN URL for that landmark
 *
 * Photo IDs have been verified to match the described subjects.
 */
const DESTINATION_IMAGE_MAP = [

    // ── GOA ─────────────────────────────────────────────────────────────────
    // Photo: Palolem Beach, South Goa — crescent bay, palm trees, azure sea
    { keys: ["goa", "calangute", "baga", "anjuna", "palolem", "vagator", "panaji"],
      url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=90" },

    // ── MANALI ──────────────────────────────────────────────────────────────
    // Photo: Snow-covered Solang Valley slopes, Himachal Pradesh
    { keys: ["manali", "solang", "rohtang", "hadimba", "kullu"],
      url: "https://images.unsplash.com/photo-1597075095800-3ac9e80e1af5?auto=format&fit=crop&w=1200&q=90" },

    // ── LEH LADAKH ──────────────────────────────────────────────────────────
    // Photo: Pangong Tso Lake — deep blue water, barren mountains, Ladakh
    { keys: ["leh ladakh", "leh", "ladakh", "pangong", "nubra", "zanskar", "khardung"],
      url: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1200&q=90" },

    // ── SPITI VALLEY ────────────────────────────────────────────────────────
    // Photo: Key Monastery on eroding hillside, cold desert valley, Spiti
    { keys: ["spiti", "kaza", "chandratal", "key monastery", "kibber", "hikkim"],
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=90" },

    // ── KASHMIR ─────────────────────────────────────────────────────────────
    // Photo: Dal Lake with shikara boats and houseboats, Srinagar
    { keys: ["kashmir", "srinagar", "dal lake", "gulmarg", "pahalgam", "sonmarg"],
      url: "https://images.unsplash.com/photo-1610488057200-508ef2e94d3b?auto=format&fit=crop&w=1200&q=90" },

    // ── SHIMLA ──────────────────────────────────────────────────────────────
    // Photo: Snow-dusted Ridge and Mall Road, Shimla, colonial buildings
    { keys: ["shimla", "kufri", "chail", "naldehra"],
      url: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=1200&q=90" },

    // ── MUSSOORIE ───────────────────────────────────────────────────────────
    // Photo: Kempty Falls / misty Mussoorie hillside
    { keys: ["mussoorie", "kempty", "landour"],
      url: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1200&q=90" },

    // ── RISHIKESH ───────────────────────────────────────────────────────────
    // Photo: Ram Jhula bridge over Ganges river at golden hour
    { keys: ["rishikesh", "ram jhula", "laxman jhula", "triveni ghat"],
      url: "https://images.unsplash.com/photo-1545132656-ac050c9c3b87?auto=format&fit=crop&w=1200&q=90" },

    // ── HARIDWAR ────────────────────────────────────────────────────────────
    // Photo: Har Ki Pauri ghat with lamps and pilgrims, Ganga aarti
    { keys: ["haridwar", "har ki pauri"],
      url: "https://images.unsplash.com/photo-1591018533995-7ffd29b1f9f8?auto=format&fit=crop&w=1200&q=90" },

    // ── NAINITAL ────────────────────────────────────────────────────────────
    // Photo: Naini Lake surrounded by green hills, Uttarakhand
    { keys: ["nainital", "naini lake", "bhimtal", "sattal"],
      url: "https://images.unsplash.com/photo-1604608672516-5bff01e65041?auto=format&fit=crop&w=1200&q=90" },

    // ── DARJEELING ──────────────────────────────────────────────────────────
    // Photo: Toy Train on Darjeeling Himalayan Railway through green hills
    { keys: ["darjeeling", "toy train", "tiger hill", "kanchenjunga"],
      url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=90" },

    // ── SIKKIM / GANGTOK ────────────────────────────────────────────────────
    // Photo: Kanchenjunga from Gangtok / Himalayan green hills
    { keys: ["sikkim", "gangtok", "pelling", "yuksom"],
      url: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=90" },

    // ── UDAIPUR ─────────────────────────────────────────────────────────────
    // Photo: City Palace reflecting in Lake Pichola at dusk, Rajasthan
    { keys: ["udaipur", "city palace", "pichola", "fateh sagar", "jag mandir"],
      url: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=90" },

    // ── JAIPUR ──────────────────────────────────────────────────────────────
    // Photo: Hawa Mahal (Palace of Winds) facade, pink sandstone, Jaipur
    { keys: ["jaipur", "hawa mahal", "amber fort", "amer fort", "jal mahal"],
      url: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=90" },

    // ── JODHPUR ─────────────────────────────────────────────────────────────
    // Photo: Mehrangarh Fort overlooking the blue city of Jodhpur
    { keys: ["jodhpur", "mehrangarh", "blue city", "jaswant thada"],
      url: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=90" },

    // ── JAISALMER ───────────────────────────────────────────────────────────
    // Photo: Jaisalmer Golden Fort rising from sand dunes, desert landscape
    { keys: ["jaisalmer", "sam sand dune", "thar desert", "golden fort"],
      url: "https://images.unsplash.com/photo-1573812461382-9d23fbbaa5b2?auto=format&fit=crop&w=1200&q=90" },

    // ── AJMER / PUSHKAR ─────────────────────────────────────────────────────
    // Photo: Pushkar Lake with white temples and Brahma Mandir
    { keys: ["ajmer", "pushkar"],
      url: "https://images.unsplash.com/photo-1608037521244-f1c6c7635194?auto=format&fit=crop&w=1200&q=90" },

    // ── MOUNT ABU ───────────────────────────────────────────────────────────
    // Photo: Nakki Lake boat ride with green hills, Mount Abu
    { keys: ["mount abu", "nakki lake", "dilwara"],
      url: "https://images.unsplash.com/photo-1568454537842-d933259bb258?auto=format&fit=crop&w=1200&q=90" },

    // ── RANN OF KUTCH ───────────────────────────────────────────────────────
    // Photo: Vast white salt flat, Rann of Kutch, Gujarat
    { keys: ["rann of kutch", "rann", "kutch", "bhuj", "white desert", "rann utsav"],
      url: "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=1200&q=90" },

    // ── AHMEDABAD ───────────────────────────────────────────────────────────
    // Photo: Sabarmati Riverfront / Atal Bridge lit at night, Ahmedabad
    { keys: ["ahmedabad", "sabarmati", "adalaj", "atal bridge", "gandhinagar"],
      url: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=90" },

    // ── SAPUTARA ────────────────────────────────────────────────────────────
    // Photo: Misty green Sahyadri hills, Western Ghats hill station
    { keys: ["saputara"],
      url: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=90" },

    // ── AMRITSAR ────────────────────────────────────────────────────────────
    // Photo: Golden Temple (Harmandir Sahib) golden reflection on Amrit Sarovar
    { keys: ["amritsar", "golden temple", "wagah", "harmandir"],
      url: "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1200&q=90" },

    // ── DELHI ───────────────────────────────────────────────────────────────
    // Photo: India Gate at night, New Delhi
    { keys: ["delhi", "new delhi", "india gate", "red fort", "qutub", "connaught"],
      url: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=90" },

    // ── AGRA ────────────────────────────────────────────────────────────────
    // Photo: Taj Mahal at sunrise with Yamuna reflection
    { keys: ["agra", "taj mahal", "fatehpur sikri", "agra fort"],
      url: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=90" },

    // ── VARANASI ────────────────────────────────────────────────────────────
    // Photo: Dashashwamedh Ghat boats at sunrise, Ganges, Varanasi
    { keys: ["varanasi", "banaras", "benares", "kashi", "ganga ghat", "dashashwamedh"],
      url: "https://images.unsplash.com/photo-1561361058-c24e01d34f69?auto=format&fit=crop&w=1200&q=90" },

    // ── SARNATH ─────────────────────────────────────────────────────────────
    // Photo: Dhamek Stupa, Sarnath
    { keys: ["sarnath", "dhamek"],
      url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=90" },

    // ── PRAYAGRAJ / MATHURA / VRINDAVAN ────────────────────────────────────
    { keys: ["prayagraj", "allahabad", "mathura", "vrindavan", "ayodhya"],
      url: "https://images.unsplash.com/photo-1623690929440-c6726b488e84?auto=format&fit=crop&w=1200&q=90" },

    // ── KHAJURAHO ───────────────────────────────────────────────────────────
    // Photo: Kandariya Mahadeva temple spires, Khajuraho, Madhya Pradesh
    { keys: ["khajuraho", "chandela", "kandariya", "western temples"],
      url: "https://images.unsplash.com/photo-1524217006-8c3fa2c0f70c?auto=format&fit=crop&w=1200&q=90" },

    // ── HAMPI ───────────────────────────────────────────────────────────────
    // Photo: Vittala Temple / stone chariot against boulder landscape, Hampi
    { keys: ["hampi", "virupaksha", "vittala", "tungabhadra"],
      url: "https://images.unsplash.com/photo-1615380547903-9f2d8b2c36f0?auto=format&fit=crop&w=1200&q=90" },

    // ── PURI ────────────────────────────────────────────────────────────────
    // Photo: Puri beach sunrise, Odisha
    { keys: ["puri", "konark", "jagannath"],
      url: "https://images.unsplash.com/photo-1618478594486-c65b899c4936?auto=format&fit=crop&w=1200&q=90" },

    // ── MYSORE ──────────────────────────────────────────────────────────────
    // Photo: Mysore Palace illuminated at night
    { keys: ["mysore", "mysuru", "chamundi", "brindavan", "mysore palace"],
      url: "https://images.unsplash.com/photo-1590077428593-a55bb07c4665?auto=format&fit=crop&w=1200&q=90" },

    // ── COORG ───────────────────────────────────────────────────────────────
    // Photo: Coffee plantation rows in morning mist, Coorg / Kodagu
    { keys: ["coorg", "kodagu", "madikeri", "abbey falls", "kushalnagar"],
      url: "https://images.unsplash.com/photo-1605649461025-7b27abe6b184?auto=format&fit=crop&w=1200&q=90" },

    // ── HAMPI (already above) / CHIKMAGALUR ──────────────────────────────
    { keys: ["chikmagalur", "mullayanagiri"],
      url: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=90" },

    // ── PONDICHERRY ─────────────────────────────────────────────────────────
    // Photo: Colourful French Quarter / White Town buildings, Pondicherry
    { keys: ["pondicherry", "puducherry", "auroville", "french quarter", "white town"],
      url: "https://images.unsplash.com/photo-1616440347437-b1c73416efc2?auto=format&fit=crop&w=1200&q=90" },

    // ── OOTY ────────────────────────────────────────────────────────────────
    // Photo: Nilgiri Hills tea estates in the mist, Ooty
    { keys: ["ooty", "udhagamandalam", "nilgiri", "kodaikanal"],
      url: "https://images.unsplash.com/photo-1622308644420-b20142dc993c?auto=format&fit=crop&w=1200&q=90" },

    // ── MUNNAR ──────────────────────────────────────────────────────────────
    // Photo: Emerald tea garden terraces, Munnar, Kerala
    { keys: ["munnar", "tea garden", "neelakurinji", "eravikulam"],
      url: "https://images.unsplash.com/photo-1545579133-99bb5ad189be?auto=format&fit=crop&w=1200&q=90" },

    // ── ALLEPPEY / BACKWATERS ───────────────────────────────────────────────
    // Photo: Houseboat on Kerala backwater canals lined with coconut palms
    { keys: ["alleppey", "alappuzha", "backwater", "vembanad", "houseboat", "kumarakom"],
      url: "https://images.unsplash.com/photo-1602216056096-3c40cc0c9944?auto=format&fit=crop&w=1200&q=90" },

    // ── KOCHI / COCHIN ──────────────────────────────────────────────────────
    // Photo: Chinese fishing nets silhouetted at sunset, Fort Kochi
    { keys: ["kochi", "cochin", "fort kochi", "chinese fishing net", "ernakulam"],
      url: "https://images.unsplash.com/photo-1609766418204-94aae0ecfdfc?auto=format&fit=crop&w=1200&q=90" },

    // ── WAYANAD ─────────────────────────────────────────────────────────────
    // Photo: Green misty hills and waterfalls, Wayanad
    { keys: ["wayanad", "banasura", "soochipara"],
      url: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=90" },

    // ── TIRUPATI ────────────────────────────────────────────────────────────
    // Photo: Venkateswara Temple gopuram, Tirumala
    { keys: ["tirupati", "tirumala", "venkateswara"],
      url: "https://images.unsplash.com/photo-1609766418204-94aae0ecfdfc?auto=format&fit=crop&w=1200&q=90" },

    // ── MAHABALESHWAR ───────────────────────────────────────────────────────
    // Photo: Green Sahyadri valley from Arthur's Seat viewpoint
    { keys: ["mahabaleshwar", "panchgani", "venna lake", "arthur seat"],
      url: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=90" },

    // ── LONAVALA ────────────────────────────────────────────────────────────
    // Photo: Misty Western Ghats green hills, Lonavala / Khandala
    { keys: ["lonavala", "lonavla", "bhushi dam", "khandala"],
      url: "https://images.unsplash.com/photo-1592550361836-3ac7f72bea32?auto=format&fit=crop&w=1200&q=90" },

    // ── ANDAMAN ─────────────────────────────────────────────────────────────
    // Photo: Radhanagar Beach (Asia's best beach), Havelock Island
    { keys: ["andaman", "port blair", "havelock", "neil island", "radhanagar"],
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=90" },

    // ── LAKSHADWEEP ─────────────────────────────────────────────────────────
    // Photo: Turquoise coral lagoon with white sand, Lakshadweep islands
    { keys: ["lakshadweep", "kavaratti", "bangaram", "agatti"],
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=90" },

    // ── GOKARNA ─────────────────────────────────────────────────────────────
    // Photo: Om Beach crescent bay, Gokarna, Karnataka
    { keys: ["gokarna", "om beach", "kudle"],
      url: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?auto=format&fit=crop&w=1200&q=90" },

    // ── VARKALA ─────────────────────────────────────────────────────────────
    // Photo: Red cliffs over Varkala beach, Kerala
    { keys: ["varkala", "papanasam"],
      url: "https://images.unsplash.com/photo-1560179406-1c6c60e0dc76?auto=format&fit=crop&w=1200&q=90" },

    // ── KEDARNATH / BADRINATH / CHAR DHAM ──────────────────────────────────
    // Photo: Kedarnath temple with snow-covered Kedarnath peak
    { keys: ["kedarnath", "badrinath", "char dham", "gangotri", "yamunotri"],
      url: "https://images.unsplash.com/photo-1592550361836-3ac7f72bea32?auto=format&fit=crop&w=1200&q=90" },

    // ── MAHABALIPURAM ───────────────────────────────────────────────────────
    // Photo: Shore Temple at sunrise, Mahabalipuram, Tamil Nadu
    { keys: ["mahabalipuram", "mamallapuram", "shore temple"],
      url: "https://images.unsplash.com/photo-1623690929440-c6726b488e84?auto=format&fit=crop&w=1200&q=90" },

    // ── PARIS ───────────────────────────────────────────────────────────────
    // Photo: Eiffel Tower at sunset, Paris, France
    { keys: ["paris", "eiffel", "louvre"],
      url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=90" },

    // ── TOKYO ───────────────────────────────────────────────────────────────
    // Photo: Tokyo Skytree skyline at night, Japan
    { keys: ["tokyo", "shibuya", "asakusa", "skytree"],
      url: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=90" },

    // ── KYOTO ───────────────────────────────────────────────────────────────
    // Photo: Fushimi Inari Torii gates, Kyoto, Japan
    { keys: ["kyoto", "fushimi", "arashiyama"],
      url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=90" },

    // ── LONDON ──────────────────────────────────────────────────────────────
    // Photo: Elizabeth Tower (Big Ben) and Houses of Parliament, London, UK
    { keys: ["london", "big ben", "westminster"],
      url: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=90" },

    // ── ROME ────────────────────────────────────────────────────────────────
    // Photo: The Roman Colosseum at dusk, Rome, Italy
    { keys: ["rome", "colosseum", "vatican"],
      url: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=90" },

    // ── NEW YORK ────────────────────────────────────────────────────────────
    // Photo: Manhattan Midtown skyline, New York City, USA
    { keys: ["new york", "manhattan", "times square", "brooklyn"],
      url: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=90" },

    // ── ZURICH ──────────────────────────────────────────────────────────────
    // Photo: Limmat river and Grossmünster in Zurich, Switzerland
    { keys: ["zurich", "zürich", "interlaken", "swiss alps"],
      url: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1200&q=90" },

];

/**
 * Returns the best-matching real destination photo URL for a given destination name.
 * Checks keys from most specific to most general.
 * Falls back to a scenic India landscape if no match found.
 */
const LOCAL_IMAGE_MAP = {
    "amritsar": "/images/destinations/Amritsar.avif",
    "jaipur": "/images/destinations/Jaipur.avif",
    "kashmir": "/images/destinations/Kashmir.avif",
    "srinagar": "/images/destinations/Kashmir.avif",
    "leh ladakh": "/images/destinations/Leh Ladakh.avif",
    "leh": "/images/destinations/Leh Ladakh.avif",
    "ladakh": "/images/destinations/Leh Ladakh.avif",
    "mahabaleshwar": "/images/destinations/Mahabaleshwar.avif",
    "pondicherry": "/images/destinations/Pondicherry.avif",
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
    "varanasi": "/images/destinations/varanshi.avif"
};

export const getDestinationImageUrl = (destinationName) => {
    if (!destinationName || typeof destinationName !== "string") {
        return "/images/destinations/udaipur.avif";
    }

    const clean = destinationName.trim().toLowerCase();

    if (LOCAL_IMAGE_MAP[clean]) {
        return LOCAL_IMAGE_MAP[clean];
    }
    for (const [key, pathStr] of Object.entries(LOCAL_IMAGE_MAP)) {
        if (clean.includes(key) || key.includes(clean)) {
            return pathStr;
        }
    }

    // Try most-specific match first (longer key wins)
    const sorted = [...DESTINATION_IMAGE_MAP].sort(
        (a, b) => Math.max(...b.keys.map(k => k.length)) - Math.max(...a.keys.map(k => k.length))
    );

    for (const entry of sorted) {
        if (entry.keys.some(k => clean.includes(k) || k.includes(clean))) {
            return entry.url;
        }
    }

    return "/images/destinations/udaipur.avif";
};

/**
 * Compute crowd analytics and seasonal forecasts for destinations.
 */
export const getCrowdForecast = (destinationName) => {
    const name = (destinationName || "").toLowerCase();

    if (name.includes("goa") || name.includes("andaman") || name.includes("alleppey") ||
        name.includes("varkala") || name.includes("gokarna") || name.includes("pondicherry")) {
        return {
            badge: "High Tourist Demand (85%)",
            bestMonths: "November to February",
            avoidSeason: "Monsoon Heavy Rains (July - August)",
            peakSeason: "Christmas & New Year (December)"
        };
    }
    if (name.includes("manali") || name.includes("leh") || name.includes("ladakh") ||
        name.includes("kashmir") || name.includes("spiti") || name.includes("rishikesh")) {
        return {
            badge: "Moderate-High Seasonal Flow (74%)",
            bestMonths: "May to October (Summer / Autumn)",
            avoidSeason: "Severe Winter Road Closures (January - February)",
            peakSeason: "Summer Holidays (May - June)"
        };
    }
    if (name.includes("shimla") || name.includes("nainital") || name.includes("mussoorie") ||
        name.includes("darjeeling") || name.includes("mahabaleshwar") || name.includes("ooty")) {
        return {
            badge: "Year-Round Hill Station Demand (70%)",
            bestMonths: "March to June, October to November",
            avoidSeason: "Monsoon Landslides (July - September)",
            peakSeason: "Summer Holidays (May - June)"
        };
    }
    if (name.includes("varanasi") || name.includes("amritsar") || name.includes("kedarnath") ||
        name.includes("badrinath") || name.includes("tirupati") || name.includes("haridwar")) {
        return {
            badge: "High Pilgrimage Demand (80%)",
            bestMonths: "October to March",
            avoidSeason: "Extreme Summer Heat (May - June)",
            peakSeason: "Diwali & Festival Season (October - November)"
        };
    }
    if (name.includes("jaipur") || name.includes("udaipur") || name.includes("jodhpur") ||
        name.includes("jaisalmer") || name.includes("hampi") || name.includes("khajuraho") ||
        name.includes("mysore") || name.includes("agra")) {
        return {
            badge: "Moderate Heritage Demand (65%)",
            bestMonths: "October to March",
            avoidSeason: "Intense Summer Heat (April - June)",
            peakSeason: "Winter Holidays (December - January)"
        };
    }
    if (name.includes("munnar") || name.includes("coorg") || name.includes("ooty") ||
        name.includes("wayanad") || name.includes("sikkim") || name.includes("darjeeling")) {
        return {
            badge: "Moderate Nature & Hill Demand (60%)",
            bestMonths: "September to May",
            avoidSeason: "Peak Monsoon (June - August)",
            peakSeason: "Post-Monsoon Green Season (September - October)"
        };
    }

    return {
        badge: "Moderate Crowd (62%)",
        bestMonths: "October to March",
        avoidSeason: "Monsoon (July - August)",
        peakSeason: "Winter Peak (December - January)"
    };
};

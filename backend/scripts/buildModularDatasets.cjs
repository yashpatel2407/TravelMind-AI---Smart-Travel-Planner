const fs = require('fs');
const path = require('path');

const dataDir = path.resolve('backend', 'data');

const buildDataset = (name, state, category, desc, history, culture, food, budget, lat, lng, image, attractions, hotels, restaurants, shopping) => ({
  destinationName: name,
  state: state,
  country: "India",
  category: category,
  description: desc,
  history: history,
  culture: culture,
  famousFood: food,
  bestSeason: "October to March",
  estimatedBudget: budget,
  rating: 4.8,
  imageUrl: image,
  image: image,
  latitude: lat,
  longitude: lng,
  languages: "Hindi, English, Regional",
  emergencyNumbers: "Police: 100, Ambulance: 108, Fire: 101",
  weatherTips: "Check local seasonal weather recommendations before travel.",
  airports: [{ name: `${name} Regional Airport`, code: name.slice(0,3).toUpperCase(), distance: "20 km" }],
  railwayStations: [{ name: `${name} Railway Station`, code: name.slice(0,3).toUpperCase(), distance: "5 km" }],
  busStations: [{ name: `${name} Central Bus Stand`, type: "Interstate Terminal" }],
  localTransport: "Auto-rickshaws, local cabs, city buses, rental bikes.",
  gallery: [image, "/images/destinations/fallback-destination.jpg"],
  attractions: attractions,
  hotels: hotels,
  restaurants: restaurants,
  shopping: shopping
});

const jaipur = buildDataset(
  "Jaipur", "Rajasthan", "historical",
  "Jaipur, the Pink City of India, is world-famous for its majestic hill forts, royal palaces, pink sandstone architecture, and vibrant bazaars.",
  "Founded in 1727 by Maharaja Jai Singh II, designed according to Vastu Shastra principles.",
  "Rajput heritage, royal folk music, Kathputli puppet arts, block printing, and bandhani textiles.",
  "Dal Baati Churma, Pyaaz Kachori, Ghevar, Laal Maas, Ker Sangri",
  16000, 26.9124, 75.7873, "/images/destinations/jaipur.jpg",
  [
    { name: "Amber Fort (Amer Fort)", category: "Fort", description: "16th-century hilltop fort overlooking Maota Lake with Sheesh Mahal mirror palace.", entryFee: "₹100", openingHours: "8:00 AM - 5:30 PM", rating: 4.9, visitDuration: "3.5 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Amber+Fort+Jaipur" },
    { name: "Hawa Mahal (Palace of Winds)", category: "Palace", description: "5-storey pink honeycomb facade with 953 lattice windows built for royal women.", entryFee: "₹50", openingHours: "9:00 AM - 5:00 PM", rating: 4.8, visitDuration: "1.5 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Hawa+Mahal+Jaipur" },
    { name: "City Palace Jaipur", category: "Royal Residence", description: "Royal palace complex housing Chandra Mahal, Mubarak Mahal, and royal armor museum.", entryFee: "₹300", openingHours: "9:30 AM - 5:00 PM", rating: 4.9, visitDuration: "3 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=City+Palace+Jaipur" },
    { name: "Jantar Mantar Jaipur", category: "UNESCO Observatory", description: "18th-century astronomical observatory featuring the world's largest stone sundial.", entryFee: "₹50", openingHours: "9:00 AM - 5:00 PM", rating: 4.7, visitDuration: "2 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Jantar+Mantar+Jaipur" },
    { name: "Nahargarh Fort", category: "Hilltop Fort", description: "Perched on Aravalli hills offering panoramic sunset views over Jaipur cityscape.", entryFee: "₹50", openingHours: "10:00 AM - 5:30 PM", rating: 4.8, visitDuration: "2.5 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Nahargarh+Fort+Jaipur" },
    { name: "Albert Hall Museum", category: "Museum", description: "Indo-Saracenic architecture museum displaying ancient artifacts, carpets, and sculptures.", entryFee: "₹40", openingHours: "9:00 AM - 5:00 PM", rating: 4.7, visitDuration: "2 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Albert+Hall+Museum+Jaipur" }
  ],
  [
    { name: "Rambagh Palace (Taj)", rating: 4.9, price: "₹35,000/night", type: "5-Star Heritage Palace", location: "Bhawani Singh Road" },
    { name: "The Oberoi Rajvilas", rating: 4.9, price: "₹32,000/night", type: "Luxury Resort", location: "Goner Road" },
    { name: "Fairfield by Marriott Jaipur", rating: 4.5, price: "₹4,500/night", type: "Deluxe Hotel", location: "Bani Park" }
  ],
  [
    { name: "LMB (Laxmi Misthan Bhandar)", cuisine: "Authentic Rajasthani Sweets & Thali", rating: 4.8, price: "₹700 for two", specialty: "Pyaaz Kachori & Ghevar" },
    { name: "Handi Restaurant", cuisine: "North Indian & Mughlai", rating: 4.7, price: "₹1,200 for two", specialty: "Laal Maas & Handi Meat" }
  ],
  [
    { hub: "Johari Bazaar", type: "Jewelry & Gems", specialty: "Kundhan & Meenakari Silver Jewelry" },
    { hub: "Bapu Bazaar", type: "Textiles & Mojaris", specialty: "Jaipuri Prints & Leather Mojaris" }
  ]
);

const leh = buildDataset(
  "Leh Ladakh", "Ladakh", "adventure",
  "Leh Ladakh is a high-altitude cold desert surrounded by snow peaks, turquoise lakes, high passes, and ancient Tibetan Buddhist monasteries.",
  "Historic capital of the Himalayan Kingdom of Ladakh, positioned on ancient Silk Road trade routes.",
  "Tibetan Buddhist culture, prayer wheels, Losar festival, butter tea, and mountain hospitality.",
  "Thukpa, Momos, Skyu, Chutagi, Butter Tea, Khambir, Apricot Jam",
  22000, 34.1526, 77.5771, "/images/destinations/leh-ladakh.jpg",
  [
    { name: "Pangong Tso Lake", category: "High Altitude Lake", description: "World-famous 134 km long lake changing colors from turquoise blue to emerald green.", entryFee: "Inner Line Permit Required", openingHours: "24 Hours", rating: 4.9, visitDuration: "5 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Pangong+Lake+Ladakh" },
    { name: "Nubra Valley & Hunder Dunes", category: "Cold Desert", description: "High-altitude desert famous for double-humped Bactrian camel rides amongst white sand dunes.", entryFee: "Free", openingHours: "24 Hours", rating: 4.9, visitDuration: "6 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Nubra+Valley+Hunder" },
    { name: "Khardung La Pass", category: "High Mountain Pass", description: "One of the world's highest motorable passes at 17,582 ft offering mountain peak vistas.", entryFee: "Free", openingHours: "24 Hours", rating: 4.8, visitDuration: "2 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Khardung+La+Pass" },
    { name: "Shanti Stupa", category: "Buddhist Monument", description: "White-domed Buddhist stupa built on a hilltop offering panoramic views of Leh town.", entryFee: "Free", openingHours: "5:00 AM - 9:00 PM", rating: 4.9, visitDuration: "1.5 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Shanti+Stupa+Leh" },
    { name: "Magnetic Hill", category: "Gravity Defying Hill", description: "Cyclops hill where vehicle appears to defy gravity and roll uphill.", entryFee: "Free", openingHours: "24 Hours", rating: 4.5, visitDuration: "1 hour", mapsLink: "https://www.google.com/maps/search/?api=1&query=Magnetic+Hill+Leh" },
    { name: "Thiksey Monastery", category: "Tibetan Monastery", description: "12-storey monastery resembling Lhasa's Potala Palace housing a 49 ft Maitreya Buddha.", entryFee: "₹50", openingHours: "7:00 AM - 7:00 PM", rating: 4.9, visitDuration: "2 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Thiksey+Monastery+Leh" }
  ],
  [
    { name: "The Grand Dragon Ladakh", rating: 4.9, price: "₹18,000/night", type: "5-Star Luxury Eco Hotel", location: "Old Road Leh" },
    { name: "Stok Palace Heritage Hotel", rating: 4.8, price: "₹14,000/night", type: "Royal Heritage Stay", location: "Stok Village" },
    { name: "Zostel Leh", rating: 4.6, price: "₹950/night", type: "Backpacker Hostel", location: "Karzoo Leh" }
  ],
  [
    { name: "The Tibetan Kitchen", cuisine: "Authentic Tibetan & Ladakhi", rating: 4.8, price: "₹800 for two", specialty: "Skyu, Thukpa & Shapta" },
    { name: "Bon Appetit Leh", cuisine: "Continental & Fusion", rating: 4.7, price: "₹1,200 for two", specialty: "Woodfired Pizza & Sunset View" }
  ],
  [
    { hub: "Leh Main Bazaar", type: "Handicrafts & Woolens", specialty: "Pashmina Shawls, Apricots & Prayer Wheels" }
  ]
);

const kashmir = buildDataset(
  "Kashmir", "Jammu & Kashmir", "nature",
  "Kashmir, 'Paradise on Earth', is renowned for snow peaks, Dal Lake shikara rides, blooming tulip gardens, and Gulmarg ski slopes.",
  "Ancient valley of saints and kings with centuries of Mughal garden heritage.",
  "Kashmiri Sufi traditions, Wazwan royal feasts, Pashmina weaving, and wooden houseboat hospitality.",
  "Rogan Josh, Kashmiri Wazwan, Kahwa Tea, Modur Pulao, Dum Aloo, Yakhni",
  20000, 34.0837, 74.7973, "/images/destinations/kashmir.jpg",
  [
    { name: "Dal Lake & Shikara Ride", category: "Scenic Lake", description: "Iconic mirror-like lake famous for wooden shikara boat rides and floating vegetable market.", entryFee: "₹500 (Shikara Ride)", openingHours: "6:00 AM - 8:00 PM", rating: 4.9, visitDuration: "2 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Dal+Lake+Srinagar" },
    { name: "Gulmarg Gondola & Ski Slopes", category: "Cable Car & Snow", description: "World's second highest operating cable car reaching Apharwat Peak at 13,780 ft.", entryFee: "₹1,450 (Phase 1+2)", openingHours: "9:00 AM - 5:00 PM", rating: 4.9, visitDuration: "5 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Gulmarg+Gondola" },
    { name: "Mughal Gardens (Shalimar & Nishat)", category: "Royal Mughal Gardens", description: "Terraced lawns, cascading fountains, and ancient chinar trees overlooking Dal Lake.", entryFee: "₹24", openingHours: "9:00 AM - 7:00 PM", rating: 4.8, visitDuration: "2.5 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Shalimar+Bagh+Srinagar" },
    { name: "Pahalgam Betaab Valley", category: "Alpine Valley", description: "Lush green valley surrounded by snow peaks and pine forests along the Lidder River.", entryFee: "₹100", openingHours: "8:00 AM - 6:00 PM", rating: 4.9, visitDuration: "4 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Betaab+Valley+Pahalgam" }
  ],
  [
    { name: "Khyber Himalayan Resort & Spa (Gulmarg)", rating: 4.9, price: "₹28,000/night", type: "5-Star Luxury Resort", location: "Gulmarg" },
    { name: "Lalit Grand Palace Srinagar", rating: 4.8, price: "₹18,000/night", type: "Heritage Palace", location: "Gupkar Road" }
  ],
  [
    { name: "Ahdoos Restaurant", cuisine: "Authentic Kashmiri Wazwan", rating: 4.8, price: "₹1,500 for two", specialty: "Rogan Josh & Rista" },
    { name: "Mughal Darbar", cuisine: "Traditional Kashmiri", rating: 4.7, price: "₹1,200 for two", specialty: "Tabak Maaz & Kahwa" }
  ],
  [
    { hub: "Lal Chowk Market", type: "Handicrafts & Dry Fruits", specialty: "Pashmina Shawls, Saffron & Kashmiri Walnuts" }
  ]
);

const coorg = buildDataset(
  "Coorg", "Karnataka", "nature",
  "Coorg (Kodagu), the 'Scotland of India', is famous for sprawling coffee plantations, cascading waterfalls, misty green hills, and Kodava culture.",
  "Ancient warrior land of the Kodava tribe with rich ancestral coffee estate traditions.",
  "Kodava warrior heritage, Keilpoldu festival, spicy pork curries, and coffee estate stays.",
  "Pandi Curry (Coorg Pork), Akki Oti, Kadambuttu, Bamboo Shoot Curry, Filter Coffee",
  15000, 12.4244, 75.7382, "/images/destinations/coorg.jpg",
  [
    { name: "Abbey Falls", category: "Waterfall", description: "Roaring waterfall nestled amidst private coffee plantations and spice estates.", entryFee: "₹15", openingHours: "9:00 AM - 5:00 PM", rating: 4.7, visitDuration: "1.5 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Abbey+Falls+Coorg" },
    { name: "Raja's Seat", category: "Sunset Viewpoint", description: "Scenic garden viewpoint where kings of Coorg watched sunsets over misty valleys.", entryFee: "₹10", openingHours: "6:00 AM - 8:00 PM", rating: 4.6, visitDuration: "1.5 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Raja+Seat+Coorg" },
    { name: "Dubare Elephant Camp", category: "Wildlife & River", description: "Elephant training camp on Kaveri river bank offering elephant bathing sessions.", entryFee: "₹100", openingHours: "9:00 AM - 5:00 PM", rating: 4.8, visitDuration: "3 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Dubare+Elephant+Camp" }
  ],
  [
    { name: "Evolve Back Coorg", rating: 4.9, price: "₹26,000/night", type: "Luxury Coffee Plantation Resort", location: "Siddapur" },
    { name: "Taj Madikeri Resort & Spa", rating: 4.9, price: "₹22,000/night", type: "5-Star Hilltop Luxury", location: "Madikeri" }
  ],
  [
    { name: "Coorg Cuisine", cuisine: "Authentic Kodava Dishes", rating: 4.8, price: "₹800 for two", specialty: "Pandi Curry & Akki Roti" }
  ],
  [
    { hub: "Madikeri Market", type: "Coffee & Spices", specialty: "Fresh Organic Coffee Beans & Homemade Chocolates" }
  ]
);

const munnar = buildDataset(
  "Munnar", "Kerala", "nature",
  "Munnar is a idyllic hill station in Western Ghats celebrated for endless tea gardens, misty valleys, endangered Nilgiri Tahr, and waterfalls.",
  "Former summer resort of the British Government in South India surrounded by tea plantations.",
  "Tea cultivation heritage, Kathakali folk arts, Ayurvedic retreats, and serene mountain walks.",
  "Kerala Sadya, Puttu and Kadala Curry, Appam with Stew, Banana Fritters, Fresh Tea",
  14000, 10.0889, 77.0595, "/images/destinations/munnar.jpg",
  [
    { name: "Tea Gardens & Mattupetty Dam", category: "Tea Plantation & Boating", description: "Rolling green tea estates and scenic dam with speed boating facilities.", entryFee: "₹10", openingHours: "9:00 AM - 5:30 PM", rating: 4.8, visitDuration: "2.5 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Mattupetty+Dam+Munnar" },
    { name: "Eravikulam National Park (Rajamalai)", category: "National Park", description: "Home to the endangered Nilgiri Tahr mountain goat and blooming Neelakurinji flowers.", entryFee: "₹200", openingHours: "7:30 AM - 4:00 PM", rating: 4.9, visitDuration: "3 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Eravikulam+National+Park" }
  ],
  [
    { name: "Chandys Windy Woods", rating: 4.8, price: "₹9,500/night", type: "Luxury Hilltop Resort", location: "Chithirapuram" }
  ],
  [
    { name: "Saravana Bhavan Munnar", cuisine: "Authentic South Indian Thali", rating: 4.6, price: "₹400 for two", specialty: "Kerala Sadya & Dosa" }
  ],
  [
    { hub: "Munnar Town Market", type: "Tea & Spices", specialty: "Fresh Spices, Green Tea & Homemade Chocolates" }
  ]
);

const saputara = buildDataset(
  "Saputara", "Gujarat", "nature",
  "Saputara is Gujarat's sole hill station nestled in the Sahyadri range, famed for Saputara Lake boating, cable car, and tribal arts.",
  "Legendary habitat of serpents ('Saputara' meaning Abode of Serpents) inhabited by Dang tribal communities.",
  "Dangi tribal heritage, Warli paintings, bamboo crafts, and seasonal monsoon cloud cover.",
  "Gujarati Kathiyawadi Thali, Bamboo Shoot Snacks, Corn Bhel, Strawberry Shake",
  11000, 20.5755, 73.7497, "/images/destinations/saputara.jpg",
  [
    { name: "Saputara Lake & Boating", category: "Lake & Boating", description: "Picturesque hill lake featuring pedal boating and row boating surrounded by gardens.", entryFee: "₹50 (Boating)", openingHours: "9:00 AM - 7:00 PM", rating: 4.7, visitDuration: "2 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Saputara+Lake" },
    { name: "Sunset Point & Ropeway Cable Car", category: "Viewpoint & Cable Car", description: "Cable car ride connecting Sunset Point hill top commanding valley sunset views.", entryFee: "₹90", openingHours: "9:00 AM - 7:00 PM", rating: 4.6, visitDuration: "2 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Saputara+Sunset+Point" }
  ],
  [
    { name: "Club Mahindra Saputara", rating: 4.6, price: "₹6,500/night", type: "Family Hill Resort", location: "Surat-Nashik Highway" }
  ],
  [
    { name: "Patang Restaurant", cuisine: "Gujarati & North Indian", rating: 4.5, price: "₹600 for two", specialty: "Kathiyawadi Thali" }
  ],
  [
    { hub: "Tribal Museum & Market", type: "Tribal Crafts", specialty: "Warli Paintings & Bamboo Crafts" }
  ]
);

const kutch = buildDataset(
  "Rann of Kutch", "Gujarat", "cultural",
  "The Great Rann of Kutch is the world's largest salt marsh desert, famed for Rann Utsav cultural carnival, full moon white desert, and Kutchi embroidery.",
  "Ancient salt wetland basin steeped in Kutchi folklore, artisan traditions, and Kalo Dungar hill.",
  "Kutchi tribal crafts, Rogan art, Mutwa embroidery, Bhunga round hut stay, and folk music.",
  "Kutchi Dabeli, Bajra Roti with White Butter, Khichdi Kadhi, Gulab Pak",
  17000, 23.7337, 69.8597, "/images/destinations/rann-of-kutch.jpg",
  [
    { name: "White Desert (Dhordo Salt Flat)", category: "Salt Marsh Desert", description: "Endless stark white salt salt marsh shimmering under full moon light.", entryFee: "₹100 (Permit)", openingHours: "24 Hours", rating: 4.9, visitDuration: "4 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=White+Rann+Dhordo" },
    { name: "Kalo Dungar (Black Hill)", category: "Highest Hill Viewpoint", description: "Highest point in Kutch at 462m providing sweeping views of the Rann and Dattatreya Temple.", entryFee: "Free", openingHours: "6:00 AM - 7:00 PM", rating: 4.8, visitDuration: "2.5 hours", mapsLink: "https://www.google.com/maps/search/?api=1&query=Kalo+Dungar+Kutch" }
  ],
  [
    { name: "Rann Utsav Tent City Dhordo", rating: 4.8, price: "₹14,000/night", type: "Luxury Desert Tent City", location: "Dhordo" }
  ],
  [
    { name: "Tent City Dining Hall", cuisine: "Kutchi & Gujarati Thali", rating: 4.7, price: "₹1,000 for two", specialty: "Bajra No Rotlo & White Butter" }
  ],
  [
    { hub: "Hodka Craft Village", type: "Handicrafts & Leather", specialty: "Kutchi Mirror Work & Leather Goods" }
  ]
);

const udaipur = JSON.parse(fs.readFileSync(path.join(dataDir, 'udaipur.json'), 'utf-8'));
const goa = JSON.parse(fs.readFileSync(path.join(dataDir, 'goa.json'), 'utf-8'));
const manali = JSON.parse(fs.readFileSync(path.join(dataDir, 'manali.json'), 'utf-8'));
const ahmedabad = JSON.parse(fs.readFileSync(path.join(dataDir, 'ahmedabad.json'), 'utf-8'));
const mountAbu = JSON.parse(fs.readFileSync(path.join(dataDir, 'mount-abu.json'), 'utf-8'));

const all = [
  udaipur,
  goa,
  manali,
  ahmedabad,
  jaipur,
  leh,
  kashmir,
  coorg,
  munnar,
  saputara,
  kutch,
  mountAbu
];

fs.writeFileSync(path.join(dataDir, 'jaipur.json'), JSON.stringify(jaipur, null, 2));
fs.writeFileSync(path.join(dataDir, 'leh.json'), JSON.stringify(leh, null, 2));
fs.writeFileSync(path.join(dataDir, 'kashmir.json'), JSON.stringify(kashmir, null, 2));
fs.writeFileSync(path.join(dataDir, 'coorg.json'), JSON.stringify(coorg, null, 2));
fs.writeFileSync(path.join(dataDir, 'munnar.json'), JSON.stringify(munnar, null, 2));
fs.writeFileSync(path.join(dataDir, 'saputara.json'), JSON.stringify(saputara, null, 2));
fs.writeFileSync(path.join(dataDir, 'rann-of-kutch.json'), JSON.stringify(kutch, null, 2));

fs.writeFileSync(path.join(dataDir, 'destinations.json'), JSON.stringify(all, null, 2));
fs.writeFileSync(path.join(dataDir, 'destinationsData.json'), JSON.stringify(all, null, 2));

console.log(`Successfully built ${all.length} modular datasets in backend/data!`);

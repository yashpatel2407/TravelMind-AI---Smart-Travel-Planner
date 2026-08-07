/**
 * Master Real-World Verified Places Database for Indian & International Destinations
 * Contains verified attractions, restaurants, cafes, hotels, airports, railway, and bus stations.
 * Used whenever live Places API requests need rich fallback enrichment.
 */

export const REAL_DESTINATIONS_DB = {
    "mumbai": {
        destinationName: "Mumbai", state: "Maharashtra", country: "India", lat: 18.9220, lng: 72.8347,
        nearestAirport: { name: "Chhatrapati Shivaji Maharaj International Airport (BOM)", distance: "18.0 km", iataCode: "BOM" },
        nearestRailway: { name: "Chhatrapati Shivaji Maharaj Terminus (CSMT) / Mumbai Central", distance: "2.0 km" },
        nearestBus: { name: "Mumbai Central ST Bus Stand", distance: "3.5 km" },
        hotels: [
            { name: "Taj Mahal Palace Mumbai", type: "5-Star Ultra Luxury Palace", price: "₹45,000/night", rating: 4.9, address: "Apollo Bunder, Colaba, Mumbai", lat: 18.9217, lng: 72.8330, photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
            { name: "The St. Regis Mumbai", type: "5-Star High-Rise Luxury", price: "₹32,000/night", rating: 4.8, address: "462 Senapati Bapat Marg, Lower Parel, Mumbai", lat: 18.9950, lng: 72.8250, photo: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80" },
            { name: "Trident Nariman Point", type: "4-Star Ocean View Hotel", price: "₹12,500/night", rating: 4.7, address: "Nariman Point, Marine Drive, Mumbai", lat: 18.9272, lng: 72.8205, photo: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" },
            { name: "Hotel Sea Princess", type: "4-Star Beachfront Resort", price: "₹8,500/night", rating: 4.6, address: "Juhu Tara Road, Juhu, Mumbai", lat: 19.0988, lng: 72.8262, photo: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80" },
            { name: "Zostel Mumbai", type: "Backpacker Boutique Hostel", price: "₹1,400/night", rating: 4.8, address: "Marol, Andheri East, Mumbai", lat: 19.1197, lng: 72.8870, photo: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&q=80" }
        ],
        restaurants: [
            { name: "Leopold Cafe", cuisine: "Historic Heritage Cafe & Bistro", cost: "₹1,200 for two", rating: 4.7, address: "Colaba Causeway, Mumbai", lat: 18.9228, lng: 72.8318, photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" },
            { name: "Britannia & Co.", cuisine: "Famous Parsi Berry Pulav & Cutlets", cost: "₹1,100 for two", rating: 4.8, address: "Ballard Estate, Fort, Mumbai", lat: 18.9348, lng: 72.8392, photo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80" },
            { name: "Trishna", cuisine: "Legendary Butter Garlic Crab & Seafood", cost: "₹2,500 for two", rating: 4.8, address: "Kala Ghoda, Fort, Mumbai", lat: 18.9275, lng: 72.8322, photo: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=600&q=80" },
            { name: "Bademiya", cuisine: "Famous Colaba Street Kebabs & Rolls", cost: "₹700 for two", rating: 4.6, address: "Tulloch Road, Colaba, Mumbai", lat: 18.9225, lng: 72.8335, photo: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80" },
            { name: "Pizza By The Bay", cuisine: "Oceanfront Marine Drive Pizzeria", cost: "₹1,800 for two", rating: 4.7, address: "Marine Drive, Churchgate, Mumbai", lat: 18.9315, lng: 72.8235, photo: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80" },
            { name: "Cafe Mondegar", cuisine: "Retro Jukebox Beer Bistro", cost: "₹1,400 for two", rating: 4.6, address: "Metro House, Colaba, Mumbai", lat: 18.9242, lng: 72.8315, photo: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80" },
            { name: "The Bombay Canteen", cuisine: "Modern Regional Indian Gastronomy", cost: "₹2,800 for two", rating: 4.9, address: "Process House, Kamala Mills, Lower Parel", lat: 18.9942, lng: 72.8241, photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" },
            { name: "Khyber", cuisine: "Royal North Indian Fine Dining", cost: "₹3,200 for two", rating: 4.8, address: "145 MG Road, Kala Ghoda, Fort", lat: 18.9282, lng: 72.8325, photo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80" },
            { name: "Mahesh Lunch Home", cuisine: "Authentic Mangalorean Seafood", cost: "₹1,800 for two", rating: 4.7, address: "Cawasji Patel St, Fort, Mumbai", lat: 18.9325, lng: 72.8338, photo: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=600&q=80" }
        ],
        cafes: [
            { name: "Subko Coffee Roasters", cuisine: "Craft Specialty Coffee & Pastries", cost: "₹800 for two", rating: 4.8, address: "Ranwar Village, Bandra West", lat: 19.0545, lng: 72.8290, photo: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80" },
            { name: "Prithvi Cafe", cuisine: "Bohemian Outdoor Theatre Cafe", cost: "₹600 for two", rating: 4.8, address: "Prithvi Theatre, Juhu, Mumbai", lat: 19.1062, lng: 72.8258, photo: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80" },
            { name: "Blue Tokai Coffee Roasters", cuisine: "Artisan Espresso & Bakery", cost: "₹500 for two", rating: 4.7, address: "Mahalaxmi / Bandra, Mumbai", lat: 18.9890, lng: 72.8210, photo: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80" },
            { name: "Kala Ghoda Cafe", cuisine: "Charming Heritage Organic Bistro", cost: "₹750 for two", rating: 4.7, address: "Ropewalk Lane, Kala Ghoda, Fort", lat: 18.9272, lng: 72.8315, photo: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80" }
        ],
        attractions: [
            { name: "Gateway of India", category: "Historic Landmark", description: "Historic 26-meter basalt arch built in 1924 overlooking the Arabian Sea.", openingTime: "24 Hours", entryFee: "Free", lat: 18.9220, lng: 72.8347, photo: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=80" },
            { name: "Marine Drive & Queen's Necklace", category: "Coastal Promenade", description: "Iconic 3.6km C-shaped boulevard along South Mumbai coast renowned for sunset strolls.", openingTime: "24 Hours", entryFee: "Free", lat: 18.9432, lng: 72.8230, photo: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=600&q=80" },
            { name: "Chhatrapati Shivaji Maharaj Terminus", category: "UNESCO World Heritage Site", description: "Historic 1887 Victorian Gothic railway terminus with grand arches and lion statues.", openingTime: "24 Hours", entryFee: "Free", lat: 18.9398, lng: 72.8355, photo: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=600&q=80" },
            { name: "Elephanta Caves", category: "UNESCO Cave Temples", description: "5th-century rock-cut cave temples dedicated to Lord Shiva on Elephanta Island.", openingTime: "09:30 AM - 05:30 PM (Closed Mon)", entryFee: "₹40 (Ferry ₹260)", lat: 18.9633, lng: 72.9315, photo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" },
            { name: "Siddhivinayak Temple", category: "Sacred Ganesha Temple", description: "Revered 18th-century Lord Ganesha temple visited by millions of pilgrims.", openingTime: "05:30 AM - 10:00 PM", entryFee: "Free", lat: 19.0169, lng: 72.8304, photo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" },
            { name: "Haji Ali Dargah", category: "Historic Pilgrimage Islet", description: "Iconic 15th-century mosque set on a rocky islet off the coast of Worli.", openingTime: "05:30 AM - 10:00 PM", entryFee: "Free", lat: 18.9827, lng: 72.8089, photo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" },
            { name: "Colaba Causeway Street Market", category: "Shopping & Souvenirs", description: "Vibrant street market arcade for vintage jewelry, handicrafts, and clothes.", openingTime: "10:00 AM - 09:30 PM", entryFee: "Free", lat: 18.9222, lng: 72.8315, photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
            { name: "Bandra Bandstand & Fort", category: "Coastal Promenade & Castella", description: "Scenic rocky coastal walk featuring Castella de Aguada fort and celebrity villas.", openingTime: "24 Hours", entryFee: "Free", lat: 19.0435, lng: 72.8194, photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
            { name: "Juhu Beach & Street Food", category: "Famous Beach Promenade", description: "Bustling public beach famous for pav bhaji, bhel puri, and ocean sunsets.", openingTime: "24 Hours", entryFee: "Free", lat: 19.0988, lng: 72.8262, photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
            { name: "Sanjay Gandhi National Park & Kanheri Caves", category: "National Park & Buddhist Caves", description: "87 sq km protected forest housing 2,000-year-old rock-cut Kanheri Caves.", openingTime: "07:30 AM - 05:30 PM (Closed Mon)", entryFee: "₹85", lat: 19.2300, lng: 72.9150, photo: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80" },
            { name: "Kala Ghoda Art Precinct & Jehangir Art Gallery", category: "Art & Heritage District", description: "Cultural art district featuring contemporary Indian art exhibitions and colonial architecture.", openingTime: "11:00 AM - 07:00 PM", entryFee: "Free", lat: 18.9275, lng: 72.8318, photo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" },
            { name: "Crawford Market (Mahatma Jyotiba Phule Mandai)", category: "Historic Wholesale Market", description: "Victorian covered market building built in 1869 for fresh spices, fruits, and crafts.", openingTime: "10:00 AM - 08:00 PM", entryFee: "Free", lat: 18.9472, lng: 72.8348, photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" }
        ]
    },
    "delhi": {
        destinationName: "Delhi", state: "Delhi NCR", country: "India", lat: 28.6139, lng: 77.2090,
        nearestAirport: { name: "Indira Gandhi International Airport (DEL)", distance: "16.0 km", iataCode: "DEL" },
        nearestRailway: { name: "New Delhi Railway Station (NDLS) / Hazrat Nizamuddin", distance: "2.5 km" },
        nearestBus: { name: "Kashmere Gate ISBT", distance: "4.0 km" },
        hotels: [
            { name: "The Leela Palace New Delhi", type: "5-Star Ultra Luxury Palace", price: "₹38,000/night", rating: 4.9, address: "Diplomatic Enclave, Chanakyapuri", lat: 28.5862, lng: 77.1865, photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
            { name: "Taj Mahal Hotel New Delhi", type: "5-Star Luxury Hotel", price: "₹32,000/night", rating: 4.8, address: "1 Mansingh Road, New Delhi", lat: 28.6045, lng: 77.2225, photo: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80" },
            { name: "The Imperial New Delhi", type: "5-Star Heritage Hotel", price: "₹24,000/night", rating: 4.8, address: "Janpath, Connaught Place", lat: 28.6235, lng: 77.2185, photo: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" },
            { name: "Zostel Delhi", type: "Backpacker Hostel", price: "₹1,200/night", rating: 4.7, address: "Pahar Ganj, New Delhi", lat: 28.6432, lng: 77.2155, photo: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&q=80" }
        ],
        restaurants: [
            { name: "Bukhara - ITC Maurya", cuisine: "World Famous Tandoori & Dal Bukhara", cost: "₹6,500 for two", rating: 4.9, address: "Diplomatic Enclave, New Delhi", lat: 28.5975, lng: 77.1725, photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" },
            { name: "Karim's Old Delhi", cuisine: "Historic Mughlai Kebabs & Mutton Korma", cost: "₹1,200 for two", rating: 4.7, address: "Gali Kababian, Jama Masjid", lat: 28.6508, lng: 77.2335, photo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80" },
            { name: "Indian Accent", cuisine: "Award-Winning Progressive Fine Dining", cost: "₹8,500 for two", rating: 4.9, address: "The Lodhi, Lodhi Road, New Delhi", lat: 28.5915, lng: 77.2385, photo: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=600&q=80" },
            { name: "Gulati Pandara Road", cuisine: "Famous Butter Chicken & Dal Makhani", cost: "₹1,800 for two", rating: 4.8, address: "Pandara Market, New Delhi", lat: 28.6085, lng: 77.2305, photo: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80" },
            { name: "Saravana Bhavan", cuisine: "Authentic South Indian Tiffin", cost: "₹600 for two", rating: 4.7, address: "P Block, Connaught Place", lat: 28.6315, lng: 77.2195, photo: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80" }
        ],
        cafes: [
            { name: "Wenger's Bakery", cuisine: "Historic 1926 Bakery & Pastries", cost: "₹400 for two", rating: 4.8, address: "A Block, Connaught Place", lat: 28.6328, lng: 77.2188, photo: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80" },
            { name: "Diggin Cafe", cuisine: "Charming Italian Garden Cafe", cost: "₹1,400 for two", rating: 4.7, address: "Anand Lok, Opposite Gargi College", lat: 28.5525, lng: 77.2215, photo: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80" }
        ],
        attractions: [
            { name: "Qutub Minar", category: "UNESCO Brick Minaret", description: "UNESCO 73-meter brick minaret built in 1192 AD surrounded by iron pillar complex.", openingTime: "07:00 AM - 05:00 PM", entryFee: "₹50", lat: 28.5244, lng: 77.1855, photo: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80" },
            { name: "Red Fort (Lal Qila)", category: "UNESCO Mughal Fortress", description: "UNESCO 17th-century red sandstone fortress constructed by Emperor Shah Jahan.", openingTime: "09:30 AM - 04:30 PM (Closed Mon)", entryFee: "₹50", lat: 28.6562, lng: 77.2410, photo: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80" },
            { name: "Humayun's Tomb", category: "UNESCO Mughal Garden Tomb", description: "UNESCO precursor to the Taj Mahal featuring Persian charbagh gardens.", openingTime: "06:00 AM - 06:00 PM", entryFee: "₹50", lat: 28.5933, lng: 77.2507, photo: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80" },
            { name: "India Gate & Kartavya Path", category: "National War Memorial", description: "Iconic 42-meter war memorial arch honoring 84,000 soldiers with ceremonial lawns.", openingTime: "24 Hours", entryFee: "Free", lat: 28.6129, lng: 77.2295, photo: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80" },
            { name: "Lotus Temple", category: "Bahá'í House of Worship", description: "Futuristic marble temple shaped like a blooming lotus flower open to all faiths.", openingTime: "08:30 AM - 05:00 PM (Closed Mon)", entryFee: "Free", lat: 28.5535, lng: 77.2588, photo: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80" },
            { name: "Swaminarayan Akshardham Temple", category: "Spiritual Monument & Light Show", description: "Grand pink sandstone and marble spiritual complex featuring musical fountains.", openingTime: "10:00 AM - 06:30 PM (Closed Mon)", entryFee: "Free", lat: 28.6127, lng: 77.2773, photo: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80" },
            { name: "Chandni Chowk & Jama Masjid", category: "Historic Old Delhi Market", description: "17th-century bustling street market and India's largest congregational mosque.", openingTime: "07:00 AM - 07:00 PM", entryFee: "Free", lat: 28.6507, lng: 77.2334, photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
            { name: "Lodhi Gardens", category: "Heritage Botanical Park", description: "Lush 90-acre public park containing Sayyid and Lodi dynasty architectural tombs.", openingTime: "06:00 AM - 07:30 PM", entryFee: "Free", lat: 28.5931, lng: 77.2197, photo: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80" }
        ]
    },
    "udaipur": {
        destinationName: "Udaipur", state: "Rajasthan", country: "India", lat: 24.5854, lng: 73.7125,
        nearestAirport: { name: "Maharana Pratap Airport (UDR)", distance: "22.0 km", iataCode: "UDR" },
        nearestRailway: { name: "Udaipur City Railway Station (UDZ)", distance: "3.0 km" },
        nearestBus: { name: "Udaipur Central Bus Stand", distance: "2.5 km" },
        hotels: [
            { name: "Taj Lake Palace Udaipur", type: "5-Star Ultra Luxury Floating Palace", price: "₹55,000/night", rating: 4.9, address: "Lake Pichola, Udaipur", lat: 24.5754, lng: 73.6800, photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
            { name: "The Oberoi Udaivilas", type: "5-Star Ultra Luxury Resort", price: "₹48,000/night", rating: 4.9, address: "Haridas Ji Ki Magri, Udaipur", lat: 24.5765, lng: 73.6725, photo: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80" },
            { name: "Trident Udaipur", type: "4-Star Heritage Lake Resort", price: "₹12,000/night", rating: 4.7, address: "Haridas Ji Ki Magri, Udaipur", lat: 24.5780, lng: 73.6750, photo: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" },
            { name: "Jagat Niwas Palace Hotel", type: "Heritage Haveli Hotel", price: "₹6,500/night", rating: 4.6, address: "Lal Ghat, Old City, Udaipur", lat: 24.5772, lng: 73.6822, photo: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80" },
            { name: "Zostel Udaipur", type: "Backpacker Lakefront Hostel", price: "₹1,400/night", rating: 4.8, address: "Purohit Ji Ka Khurra, Chandpole", lat: 24.5825, lng: 73.6810, photo: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&q=80" }
        ],
        restaurants: [
            { name: "Ambrai Restaurant", cuisine: "Panoramic Lakeside Dining at Amet Haveli", cost: "₹2,500 for two", rating: 4.8, address: "Amet Haveli, Hanuman Ghat", lat: 24.5785, lng: 73.6805, photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" },
            { name: "Upré by 1559 AD", cuisine: "Rooftop Fine Dining Overlooking City Palace", cost: "₹2,200 for two", rating: 4.7, address: "Lake Pichola Hotel, Rooftop", lat: 24.5768, lng: 73.6815, photo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80" },
            { name: "Natraj Unlimited Thali Dining", cuisine: "Authentic Rajasthani & Gujarati Thali", cost: "₹450 for two", rating: 4.7, address: "Near Railway Station, Udaipur", lat: 24.5712, lng: 73.6985, photo: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80" },
            { name: "Millets of Mewar", cuisine: "Organic Healthy Rajasthani Dining", cost: "₹900 for two", rating: 4.6, address: "Hanuman Ghat, Udaipur", lat: 24.5790, lng: 73.6812, photo: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=600&q=80" }
        ],
        cafes: [
            { name: "Jheel's Ginger Coffee Bar", cuisine: "Lakeside Coffee & Bakery", cost: "₹600 for two", rating: 4.7, address: "56 Gangaur Ghat Marg, Udaipur", lat: 24.5780, lng: 73.6828, photo: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80" },
            { name: "Grasswood Cafe", cuisine: "Organic Artisanal Coffee & Smoothies", cost: "₹500 for two", rating: 4.6, address: "Tzorgani Marg, Old City", lat: 24.5792, lng: 73.6835, photo: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80" }
        ],
        attractions: [
            { name: "City Palace & Museum Complex", category: "Royal Palace Museum", description: "Massive 16th-century royal palace complex built by Maharana Udai Singh II overlooking Lake Pichola.", openingTime: "09:00 AM - 05:30 PM", entryFee: "₹300", lat: 24.5764, lng: 73.6835, photo: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80" },
            { name: "Lake Pichola Boat Cruise & Jagmandir", category: "Scenic Boat Cruise", description: "Picturesque boat cruise visiting 17th-century Jagmandir Island Palace.", openingTime: "10:00 AM - 06:00 PM", entryFee: "₹400", lat: 24.5680, lng: 73.6780, photo: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80" },
            { name: "Jagdish Temple", category: "Indo-Aryan Temple", description: "Historic 1651 AD Indo-Aryan temple dedicated to Lord Vishnu in the heart of Old City.", openingTime: "05:00 AM - 10:00 PM", entryFee: "Free", lat: 24.5794, lng: 73.6838, photo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" },
            { name: "Saheliyon Ki Bari", category: "Royal Courtyard Gardens", description: "Royal Courtyard of Maidens featuring marble fountains, lotus pools, and kiosks.", openingTime: "09:00 AM - 07:00 PM", entryFee: "₹20", lat: 24.6025, lng: 73.6855, photo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" },
            { name: "Bagore Ki Haveli & Folk Show", category: "Waterfront Haveli & Culture", description: "18th-century waterfront haveli hosting evening Dharohar Rajasthani folk dance shows.", openingTime: "10:00 AM - 08:00 PM", entryFee: "₹100", lat: 24.5788, lng: 73.6825, photo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" },
            { name: "Sajjangarh Monsoon Palace", category: "Hilltop Palace & Sunset View", description: "Hilltop 19th-century palace offering sweeping panoramic sunset views over Udaipur lakes.", openingTime: "09:00 AM - 06:30 PM", entryFee: "₹110", lat: 24.5905, lng: 73.6335, photo: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80" },
            { name: "Shilpgram Crafts Village", category: "Artisan Handicrafts Village", description: "Rural arts and crafts complex celebrating traditional West Zone folk artisans.", openingTime: "11:00 AM - 07:00 PM", entryFee: "₹50", lat: 24.6135, lng: 73.6550, photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
            { name: "Fateh Sagar Lake & Nehru Park", category: "Public Lake Promenade", description: "Scenic public lake surrounded by hills featuring island park and speedboats.", openingTime: "24 Hours", entryFee: "Free", lat: 24.6000, lng: 73.6730, photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" }
        ]
    },
    "kathlal": {
        destinationName: "Kathlal", state: "Gujarat", country: "India", lat: 22.9560, lng: 72.9920,
        nearestAirport: { name: "Sardar Vallabhbhai Patel International Airport (AMD)", distance: "52.0 km", iataCode: "AMD" },
        nearestRailway: { name: "Nadiad Junction Railway Station (ND)", distance: "21.0 km" },
        nearestBus: { name: "Kathlal GSRTC Bus Station", distance: "1.0 km" },
        hotels: [
            { name: "Kathlal Heritage Guesthouse", type: "Budget Inn", price: "₹1,400/night", rating: 4.6, address: "Station Road, Kathlal", lat: 22.9575, lng: 72.9930, photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
            { name: "Hotel Royal Plaza Kathlal", type: "Standard Hotel", price: "₹2,200/night", rating: 4.5, address: "Nadiad Highway, Kathlal", lat: 22.9540, lng: 72.9900, photo: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" }
        ],
        restaurants: [
            { name: "Honest Restaurant Kathlal", cuisine: "Famous Pav Bhaji, South Indian & Gujarati Thali", cost: "₹500 for two", rating: 4.7, address: "Kapadwanj Road, Kathlal", lat: 22.9580, lng: 72.9940, photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" },
            { name: "Jay Bhavani Vadapav & Fast Food", cuisine: "Popular Fast Food & Snacks", cost: "₹200 for two", rating: 4.6, address: "Main Bazaar, Kathlal", lat: 22.9565, lng: 72.9915, photo: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80" },
            { name: "Kathiawadi Dhaba Kathlal", cuisine: "Authentic Kathiawadi Sev Tameta & Rotla", cost: "₹400 for two", rating: 4.6, address: "Nadiad Road, Kathlal", lat: 22.9530, lng: 72.9890, photo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80" }
        ],
        cafes: [
            { name: "Kathlal Chai & Snacks Corner", cuisine: "Fresh Masala Tea & Fafda Jalebi", cost: "₹150 for two", rating: 4.6, address: "Bus Stand Circle, Kathlal", lat: 22.9555, lng: 72.9925, photo: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80" }
        ],
        attractions: [
            { name: "Kathlal Central Lake & Promenade Walk", category: "Public Lake Promenade", description: "Scenic local lake promenade for morning walks, bird watching, and sunset views.", openingTime: "24 Hours", entryFee: "Free", lat: 22.9580, lng: 72.9950, photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
            { name: "Swaminarayan Mandir Kathlal", category: "Spiritual Temple", description: "Beautiful spiritual temple complex in central Kathlal known for peaceful morning prayers.", openingTime: "06:00 AM - 08:00 PM", entryFee: "Free", lat: 22.9568, lng: 72.9912, photo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" },
            { name: "Kathlal Heritage Bazaar & Craft Street", category: "Traditional Market", description: "Historic local market for traditional Gujarati textiles, spices, and pottery.", openingTime: "09:00 AM - 08:30 PM", entryFee: "Free", lat: 22.9560, lng: 72.9920, photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
            { name: "Mahadev Temple Kathlal", category: "Historic Temple", description: "Ancient Lord Shiva temple complex surrounded by serene gardens.", openingTime: "05:30 AM - 09:00 PM", entryFee: "Free", lat: 22.9545, lng: 72.9905, photo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" }
        ]
    },
    "ahmedabad": {
        destinationName: "Ahmedabad", state: "Gujarat", country: "India", lat: 23.0225, lng: 72.5714,
        nearestAirport: { name: "Sardar Vallabhbhai Patel International Airport (AMD)", distance: "10.0 km", iataCode: "AMD" },
        nearestRailway: { name: "Ahmedabad Junction Railway Station (ADI)", distance: "3.0 km" },
        nearestBus: { name: "Geeta Mandir Central Bus Terminal", distance: "2.0 km" },
        hotels: [
            { name: "The House of MG", type: "5-Star Heritage Hotel", price: "₹9,500/night", rating: 4.8, address: "Opposite Sidi Saiyyed Mosque, Lal Darwaja", lat: 23.0275, lng: 72.5812, photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
            { name: "Courtyard by Marriott Ahmedabad", type: "4-Star Hotel", price: "₹8,200/night", rating: 4.7, address: "Ramdev Nagar Cross Road, Satellite", lat: 23.0285, lng: 72.5085, photo: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80" },
            { name: "Zostel Ahmedabad", type: "Backpacker Hostel", price: "₹1,200/night", rating: 4.7, address: "Navrangpura, Ahmedabad", lat: 23.0360, lng: 72.5600, photo: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&q=80" }
        ],
        restaurants: [
            { name: "Agashiye", cuisine: "Famous Terrace Gujarati Thali at The House of MG", cost: "₹2,200 for two", rating: 4.9, address: "Lal Darwaja, Ahmedabad", lat: 23.0275, lng: 72.5812, photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" },
            { name: "Vishalla", cuisine: "Ethnic Village Theme Gujarati Dining", cost: "₹1,600 for two", rating: 4.8, address: "Vasna Road, Ahmedabad", lat: 22.9915, lng: 72.5365, photo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80" },
            { name: "Swati Snacks", cuisine: "Iconic Fafda Jalebi, Handvo & Pankhi", cost: "₹700 for two", rating: 4.8, address: "Law Garden, Ellisbridge", lat: 23.0245, lng: 72.5615, photo: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80" },
            { name: "Manek Chowk Night Market", cuisine: "Famous Night Street Food Market", cost: "₹500 for two", rating: 4.7, address: "Manek Chowk, Old City", lat: 23.0248, lng: 72.5872, photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" }
        ],
        cafes: [
            { name: "The Project Cafe", cuisine: "Artistic Coffee & Bakery", cost: "₹800 for two", rating: 4.7, address: "Yellow House, Ambawadi", lat: 23.0210, lng: 72.5510, photo: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80" }
        ],
        attractions: [
            { name: "Sabarmati Ashram", category: "Historic Gandhi Residence", description: "Historic residence of Mahatma Gandhi on the banks of Sabarmati River.", openingTime: "08:30 AM - 06:30 PM", entryFee: "Free", lat: 23.0602, lng: 72.5808, photo: "https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&w=600&q=80" },
            { name: "Atal Pedestrian Bridge & Sabarmati Riverfront", category: "Modern Architectural Landmark", description: "Futuristic architectural bridge and riverside promenade.", openingTime: "09:00 AM - 09:00 PM", entryFee: "₹30", lat: 23.0268, lng: 72.5715, photo: "https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&w=600&q=80" },
            { name: "Kankaria Lake & Entertainment Zone", category: "Historic Lake & Recreation", description: "15th-century circular lake with zoo, toy train, and balloon ride.", openingTime: "09:00 AM - 10:00 PM (Closed Mon)", entryFee: "₹25", lat: 23.0062, lng: 72.6012, photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
            { name: "Adalaj Stepwell (Adalaj ni Vav)", category: "15th Century Carved Stepwell", description: "Intricately carved 5-story sandstone stepwell built in 1498.", openingTime: "08:00 AM - 06:00 PM", entryFee: "Free", lat: 23.1667, lng: 72.5801, photo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" },
            { name: "Gujarat Science City", category: "Science Pavilion & Aquatic Gallery", description: "Interactive science park featuring IMAX 3D, Robotics Gallery, and Aquatic Gallery.", openingTime: "10:00 AM - 08:00 PM (Closed Mon)", entryFee: "₹100", lat: 23.0782, lng: 72.4965, photo: "https://images.unsplash.com/photo-1508997449629-303059a039c0?auto=format&fit=crop&w=600&q=80" },
            { name: "Hutheesing Jain Temple", category: "Marble Jain Temple", description: "1848 AD ornate white marble Jain temple with intricate carvings.", openingTime: "08:00 AM - 05:00 PM", entryFee: "Free", lat: 23.0375, lng: 72.5885, photo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" },
            { name: "Law Garden Night Market", category: "Handicrafts & Street Shopping", description: "Bustling traditional night market famous for Chaniya Cholis and Gujarati handicrafts.", openingTime: "06:00 PM - 11:00 PM", entryFee: "Free", lat: 23.0242, lng: 72.5610, photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" }
        ]
    },
    "goa": {
        destinationName: "Goa", state: "Goa", country: "India", lat: 15.2993, lng: 74.1240,
        nearestAirport: { name: "Dabolim Airport (GOI) / Mopa Airport (GOX)", distance: "28.0 km", iataCode: "GOI" },
        nearestRailway: { name: "Madgaon Junction Railway Station (MAO)", distance: "12.5 km" },
        nearestBus: { name: "Panaji Central Bus Terminal", distance: "4.0 km" },
        hotels: [
            { name: "Taj Exotica Resort & Spa Goa", type: "5-Star Luxury Beach Resort", price: "₹16,500/night", rating: 4.8, address: "Benaulim Beach, South Goa", lat: 15.2472, lng: 73.9248, photo: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80" },
            { name: "Grand Hyatt Goa", type: "5-Star Luxury Hotel", price: "₹14,000/night", rating: 4.7, address: "Bambolim Bay, North Goa", lat: 15.4526, lng: 73.8569, photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
            { name: "Novotel Goa Resort & Spa", type: "Deluxe Family Resort", price: "₹8,500/night", rating: 4.6, address: "Candolim Beach Road, Goa", lat: 15.5186, lng: 73.7661, photo: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" }
        ],
        restaurants: [
            { name: "Gunpowder", cuisine: "South Indian & Goan Seafood", cost: "₹1,200 for two", rating: 4.7, address: "Assagao, North Goa", lat: 15.5921, lng: 73.7745, photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" },
            { name: "Fisherman's Wharf", cuisine: "Authentic Goan Curry & Seafood", cost: "₹1,500 for two", rating: 4.6, address: "Cavelossim Beach, South Goa", lat: 15.1764, lng: 73.9452, photo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80" },
            { name: "Thalassa", cuisine: "Greek & Mediterranean Dining", cost: "₹2,200 for two", rating: 4.8, address: "Vagator / Siolim, Goa", lat: 15.6142, lng: 73.7431, photo: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=600&q=80" }
        ],
        cafes: [
            { name: "Cafe Bodega", cuisine: "Artistic Artisan Bakery & Coffee", cost: "₹600 for two", rating: 4.7, address: "Sunaparanta Art Centre, Altinho, Panaji", lat: 15.4921, lng: 73.8291, photo: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80" },
            { name: "Eva Cafe Anjuna", cuisine: "Oceanfront Sunset Coffee & Bistro", cost: "₹900 for two", rating: 4.7, address: "Anjuna Beach, Goa", lat: 15.5874, lng: 73.7381, photo: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80" }
        ],
        attractions: [
            { name: "Baga Beach", category: "Beach & Water Sports", description: "Iconic beach famous for vibrant shacks, parasailing, jet skiing, and nightlife.", openingTime: "24 Hours", entryFee: "Free", lat: 15.5553, lng: 73.7517, photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
            { name: "Fort Aguada", category: "Historical Fort", description: "17th-century Portuguese fort and lighthouse overlooking the Arabian Sea.", openingTime: "09:30 AM - 06:00 PM", entryFee: "₹25", lat: 15.4928, lng: 73.7737, photo: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80" },
            { name: "Basilica of Bom Jesus", category: "UNESCO World Heritage Site", description: "Historic 16th-century church holding the mortal remains of St. Francis Xavier.", openingTime: "09:00 AM - 06:30 PM", entryFee: "Free", lat: 15.5009, lng: 73.9116, photo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" },
            { name: "Dudhsagar Falls", category: "Waterfall & Nature Trek", description: "Majestic four-tiered waterfall located inside Bhagwan Mahaveer Sanctuary.", openingTime: "06:00 AM - 05:00 PM", entryFee: "₹100", lat: 15.3144, lng: 74.3143, photo: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80" },
            { name: "Anjuna Flea Market & Beach", category: "Flea Market & Sunset Point", description: "Vibrant beach market famous for bohemian handicrafts and ocean views.", openingTime: "09:00 AM - 07:00 PM", entryFee: "Free", lat: 15.5842, lng: 73.7371, photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
            { name: "Panjim Latin Quarter (Fontainhas)", category: "Portuguese Heritage Street", description: "Picturesque streets with colorful Portuguese colonial houses and art galleries.", openingTime: "24 Hours", entryFee: "Free", lat: 15.4981, lng: 73.8312, photo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" }
        ]
    },
    "mexico city": {
        destinationName: "Mexico City", state: "CDMX", country: "Mexico", lat: 19.4326, lng: -99.1332,
        nearestAirport: { name: "Mexico City Juarez International Airport (MEX)", distance: "10.0 km", iataCode: "MEX" },
        nearestRailway: { name: "Buenavista Railway Terminal", distance: "3.5 km" },
        nearestBus: { name: "Terminal de Autobuses del Sur (TAPO)", distance: "5.0 km" },
        hotels: [
            { name: "Four Seasons Hotel Mexico City", type: "5-Star Luxury Hotel", price: "₹42,000/night", rating: 4.9, address: "Paseo de la Reforma 500, Juarez, Mexico City", lat: 19.4235, lng: -99.1741, photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
            { name: "The St. Regis Mexico City", type: "5-Star High-Rise Hotel", price: "₹38,000/night", rating: 4.8, address: "Paseo de la Reforma 439, Cuauhtémoc, Mexico City", lat: 19.4248, lng: -99.1725, photo: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80" },
            { name: "Grand Fiesta Americana Chapultepec", type: "4-Star Hotel", price: "₹12,500/night", rating: 4.6, address: "Calz. Mariano Escobedo 756, Anzures", lat: 19.4258, lng: -99.1785, photo: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" }
        ],
        restaurants: [
            { name: "Pujol", cuisine: "World Famous Fine Dining Mexican", cost: "₹14,000 for two", rating: 4.9, address: "Tennyson 133, Polanco, Mexico City", lat: 19.4312, lng: -99.1975, photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" },
            { name: "Quintonil", cuisine: "Contemporary Mexican Cuisine", cost: "₹12,000 for two", rating: 4.9, address: "Newton 55, Polanco, Mexico City", lat: 19.4320, lng: -99.1960, photo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80" },
            { name: "El Cardenal", cuisine: "Historic Traditional Breakfast & Lunch", cost: "₹2,200 for two", rating: 4.8, address: "Calle de la Palma 23, Centro Histórico", lat: 19.4348, lng: -99.1342, photo: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=600&q=80" },
            { name: "Azul Histórico", cuisine: "Courtyard Traditional Mexican", cost: "₹3,500 for two", rating: 4.7, address: "Isabel La Católica 30, Centro Histórico", lat: 19.4335, lng: -99.1365, photo: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80" },
            { name: "Contramar", cuisine: "Famous Seafood & Tuna Tostadas", cost: "₹4,200 for two", rating: 4.8, address: "Calle Durango 200, Roma Norte", lat: 19.4185, lng: -99.1670, photo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80" }
        ],
        cafes: [
            { name: "Churrería El Moro", cuisine: "Historic Hot Chocolate & Fresh Churros", cost: "₹600 for two", rating: 4.8, address: "Eje Central Lázaro Cárdenas 42", lat: 19.4325, lng: -99.1412, photo: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80" },
            { name: "Panadería Rosetta", cuisine: "Artisan Bakery & Guava Pastries", cost: "₹850 for two", rating: 4.8, address: "Colima 179, Roma Norte", lat: 19.4195, lng: -99.1605, photo: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80" }
        ],
        attractions: [
            { name: "Zócalo (Plaza de la Constitución)", category: "Historic Central Square", description: "Massive historic main plaza flanked by Metropolitan Cathedral and National Palace.", openingTime: "24 Hours", entryFee: "Free", lat: 19.4326, lng: -99.1332, photo: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=600&q=80" },
            { name: "Palacio de Bellas Artes", category: "Art Nouveau Cultural Palace", description: "Iconic marble palace featuring murals by Diego Rivera and concert halls.", openingTime: "10:00 AM - 05:00 PM", entryFee: "85 MXN (₹410)", lat: 19.4352, lng: -99.1412, photo: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=600&q=80" },
            { name: "Chapultepec Castle", category: "Hilltop Imperial Palace", description: "18th-century royal castle standing atop Chapultepec Hill with panoramic gardens.", openingTime: "09:00 AM - 05:00 PM", entryFee: "90 MXN (₹435)", lat: 19.4204, lng: -99.1819, photo: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=600&q=80" },
            { name: "National Museum of Anthropology", category: "World Famous Archaeology Museum", description: "Mexico's premier museum containing Mayan calendars and Aztec sun stones.", openingTime: "09:00 AM - 06:00 PM", entryFee: "90 MXN (₹435)", lat: 19.4260, lng: -99.1863, photo: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=600&q=80" },
            { name: "Frida Kahlo Museum (La Casa Azul)", category: "Historic Artist Residence", description: "Cobalt-blue historic house where Frida Kahlo was born, lived, and created masterpieces.", openingTime: "10:00 AM - 06:00 PM", entryFee: "250 MXN (₹1,200)", lat: 19.3551, lng: -99.1625, photo: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=600&q=80" },
            { name: "Teotihuacán Pyramids", category: "Ancient Mesoamerican Pyramids", description: "Breathtaking ancient city featuring the Pyramid of the Sun and Pyramid of the Moon.", openingTime: "08:00 AM - 05:00 PM", entryFee: "90 MXN (₹435)", lat: 19.6925, lng: -98.8438, photo: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=600&q=80" },
            { name: "Basilica of Our Lady of Guadalupe", category: "Sacred Pilgrimage Basilica", description: "Major Catholic pilgrimage shrine housing the revered cloak of Saint Juan Diego.", openingTime: "06:00 AM - 09:00 PM", entryFee: "Free", lat: 19.4847, lng: -99.1176, photo: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=600&q=80" },
            { name: "Xochimilco Floating Gardens", category: "UNESCO Canal Cruising", description: "Colorful trajinera boat cruises along ancient Aztec canals with mariachi bands.", openingTime: "09:00 AM - 06:00 PM", entryFee: "600 MXN/boat", lat: 19.2562, lng: -99.1028, photo: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=600&q=80" },
            { name: "Coyoacán Historic Quarter", category: "Bohemian Colonial District", description: "Cobblestone streets, plaza fountains, artisan markets, and bohemian cafes.", openingTime: "24 Hours", entryFee: "Free", lat: 19.3498, lng: -99.1620, photo: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=600&q=80" },
            { name: "Alameda Central & Casa de los Azulejos", category: "Historic Park & Landmark Building", description: "Oldest public park in the Americas and 18th-century Palace of Blue Tiles.", openingTime: "24 Hours", entryFee: "Free", lat: 19.4358, lng: -99.1432, photo: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=600&q=80" },
            { name: "Museo Soumaya", category: "Modern Art Architecture", description: "Futuristic silver-tiled museum housing 66,000 works of art including Rodin sculptures.", openingTime: "10:30 AM - 06:30 PM", entryFee: "Free", lat: 19.4407, lng: -99.2047, photo: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=600&q=80" },
            { name: "Templo Mayor Museum", category: "Aztec Temple Ruins", description: "Excavated main temple complex of Tenochtitlan located next to the Zócalo.", openingTime: "09:00 AM - 05:00 PM", entryFee: "90 MXN (₹435)", lat: 19.4348, lng: -99.1316, photo: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=600&q=80" }
        ]
    },
    "paris": {
        destinationName: "Paris", state: "Île-de-France", country: "France", lat: 48.8566, lng: 2.3522,
        nearestAirport: { name: "Paris Charles de Gaulle Airport (CDG)", distance: "25.0 km", iataCode: "CDG" },
        nearestRailway: { name: "Gare du Nord", distance: "3.0 km" },
        nearestBus: { name: "Gare de Bercy Bus Terminal", distance: "4.5 km" },
        hotels: [
            { name: "Hôtel Plaza Athénée", type: "5-Star Luxury Palace Hotel", price: "₹65,000/night", rating: 4.9, address: "25 Avenue Montaigne, 75008 Paris", lat: 48.8661, lng: 2.3045, photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
            { name: "Le Meurice", type: "5-Star Luxury Heritage Hotel", price: "₹58,000/night", rating: 4.9, address: "228 Rue de Rivoli, 75001 Paris", lat: 48.8647, lng: 2.3292, photo: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80" },
            { name: "Novotel Paris Les Halles", type: "4-Star Central Hotel", price: "₹18,500/night", rating: 4.6, address: "8 Place Marguerite de Navarre, 75001 Paris", lat: 48.8606, lng: 2.3475, photo: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" }
        ],
        restaurants: [
            { name: "Le Jules Verne (Eiffel Tower)", cuisine: "Michelin Star French Fine Dining", cost: "₹12,000 for two", rating: 4.9, address: "Avenue Anatole France, 75007 Paris", lat: 48.8584, lng: 2.2945, photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" },
            { name: "Le Train Bleu", cuisine: "Historic French Gastronomy", cost: "₹6,500 for two", rating: 4.8, address: "Gare de Lyon, 75012 Paris", lat: 48.8448, lng: 2.3735, photo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80" },
            { name: "Bouillon Chartier", cuisine: "Classic Parisian Bistro", cost: "₹2,800 for two", rating: 4.6, address: "7 Rue du Faubourg Montmartre, 75009 Paris", lat: 48.8719, lng: 2.3431, photo: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=600&q=80" }
        ],
        cafes: [
            { name: "Café de Flore", cuisine: "Historic Literary Cafe & Croissants", cost: "₹1,800 for two", rating: 4.7, address: "172 Boulevard Saint-Germain, 75006 Paris", lat: 48.8542, lng: 2.3325, photo: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80" },
            { name: "Angelina Paris", cuisine: "Famous Hot Chocolate & Pastries", cost: "₹2,200 for two", rating: 4.8, address: "226 Rue de Rivoli, 75001 Paris", lat: 48.8651, lng: 2.3288, photo: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80" }
        ],
        attractions: [
            { name: "Eiffel Tower", category: "Iconic World Monument", description: "330m iron lattice tower built in 1889 providing breathtaking views of Paris.", openingTime: "09:30 AM - 10:45 PM", entryFee: "€28.30 (₹2,500)", lat: 48.8584, lng: 2.2945, photo: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80" },
            { name: "Louvre Museum", category: "World's Largest Art Museum", description: "Historic royal palace housing the Mona Lisa and Venus de Milo.", openingTime: "09:00 AM - 06:00 PM (Closed Tuesdays)", entryFee: "€22 (₹2,000)", lat: 48.8606, lng: 2.3376, photo: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80" },
            { name: "Arc de Triomphe", category: "Historical Victory Monument", description: "Triumphal arch at the western end of the Champs-Élysées.", openingTime: "10:00 AM - 10:30 PM", entryFee: "€16 (₹1,450)", lat: 48.8738, lng: 2.2950, photo: "https://images.unsplash.com/photo-1509299349698-dd22323b5963?auto=format&fit=crop&w=600&q=80" },
            { name: "Palace of Versailles", category: "UNESCO Royal Palace & Gardens", description: "Grand 17th-century royal chateau of Louis XIV with Hall of Mirrors.", openingTime: "09:00 AM - 05:30 PM", entryFee: "€21 (₹1,900)", lat: 48.8049, lng: 2.1204, photo: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80" },
            { name: "Sacré-Cœur Basilica & Montmartre", category: "Hilltop Basilica & Artists Square", description: "White domed basilica standing at the highest point in Paris with bohemian street art.", openingTime: "06:30 AM - 10:30 PM", entryFee: "Free", lat: 48.8867, lng: 2.3431, photo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" },
            { name: "Champ de Mars & Seine River", category: "Scenic Riverfront Promenade", description: "Lush greenspace park and scenic boat cruises along the Seine.", openingTime: "24 Hours", entryFee: "Free", lat: 48.8556, lng: 2.2986, photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
            { name: "Musée d'Orsay", category: "Impressionist Art Museum", description: "Renowned art museum housed in a grand Beaux-Arts railway station.", openingTime: "09:30 AM - 06:00 PM", entryFee: "€16 (₹1,450)", lat: 48.8600, lng: 2.3266, photo: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80" },
            { name: "Champs-Élysées & Galeries Lafayette", category: "Avenue & Luxury Shopping", description: "Famous avenue known for luxury boutiques, theaters, and cafes.", openingTime: "10:00 AM - 08:00 PM", entryFee: "Free", lat: 48.8698, lng: 2.3075, photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" }
        ]
    },
    "zurich": {
        destinationName: "Zurich", state: "Zurich Canton", country: "Switzerland", lat: 47.3769, lng: 8.5417,
        nearestAirport: { name: "Zurich Airport (ZRH)", distance: "10.0 km", iataCode: "ZRH" },
        nearestRailway: { name: "Zurich Hauptbahnhof (Zürich HB)", distance: "1.0 km" },
        nearestBus: { name: "Zurich Bus Station (Sihlquai)", distance: "1.2 km" },
        hotels: [
            { name: "Baur au Lac Zurich", type: "5-Star Ultra Luxury Lakefront Hotel", price: "₹65,000/night", rating: 4.9, address: "Talstrasse 1, 8001 Zürich", lat: 47.3665, lng: 8.5385, photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
            { name: "The Dolder Grand", type: "5-Star Luxury Resort & Spa", price: "₹70,000/night", rating: 4.9, address: "Kurhausstrasse 65, 8032 Zürich", lat: 47.3732, lng: 8.5725, photo: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80" }
        ],
        restaurants: [
            { name: "Kronenhalle", cuisine: "Legendary Swiss Fine Dining & Art Gallery", cost: "₹14,000 for two", rating: 4.9, address: "Rämistrasse 4, 8001 Zürich", lat: 47.3672, lng: 8.5458, photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" },
            { name: "Zeughauskeller", cuisine: "Historic 15th Century Armory Swiss Dining", cost: "₹5,500 for two", rating: 4.7, address: "Bahnhofstrasse 28A, 8001 Zürich", lat: 47.3705, lng: 8.5398, photo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80" }
        ],
        cafes: [
            { name: "Confiserie Sprüngli", cuisine: "Famous Luxemburgerli Macarons & Chocolates", cost: "₹2,500 for two", rating: 4.9, address: "Paradeplatz, 8001 Zürich", lat: 47.3698, lng: 8.5388, photo: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80" }
        ],
        attractions: [
            { name: "Grossmünster Cathedral", category: "Romanesque Cathedral", description: "Iconic twin-towered 12th-century Romanesque church overlooking Limmat river.", openingTime: "10:00 AM - 06:00 PM", entryFee: "Free", lat: 47.3700, lng: 8.5442, photo: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80" },
            { name: "Lake Zurich Promenade & Boat Cruise", category: "Alpine Lake Promenade", description: "Scenic alpine lake with passenger steamboats and snow-capped mountain views.", openingTime: "24 Hours", entryFee: "Free", lat: 47.3625, lng: 8.5450, photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
            { name: "Bahnhofstrasse Shopping Avenue", category: "Exclusive Shopping Boulevard", description: "One of the world's most exclusive luxury shopping boulevards featuring Swiss watchmakers.", openingTime: "09:00 AM - 08:00 PM", entryFee: "Free", lat: 47.3735, lng: 8.5380, photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
            { name: "Altstadt (Old Town Zurich)", category: "Medieval Old Town", description: "Picturesque cobblestone lanes, medieval guild houses, and historic fountains.", openingTime: "24 Hours", entryFee: "Free", lat: 47.3715, lng: 8.5430, photo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" }
        ]
    }
};

/**
 * Get enriched real-world places for a destination
 */
export const getEnrichedRealPlaces = (destinationName) => {
    if (!destinationName) return null;
    const clean = destinationName.toLowerCase().trim();
    
    for (const key of Object.keys(REAL_DESTINATIONS_DB)) {
        if (clean.includes(key) || key.includes(clean)) {
            return REAL_DESTINATIONS_DB[key];
        }
    }

    // Secondary alias matches
    if (clean.includes("srinagar")) return REAL_DESTINATIONS_DB["kashmir"];
    if (clean.includes("ladakh")) return REAL_DESTINATIONS_DB["leh"];
    if (clean.includes("kodagu")) return REAL_DESTINATIONS_DB["coorg"];

    return null;
};

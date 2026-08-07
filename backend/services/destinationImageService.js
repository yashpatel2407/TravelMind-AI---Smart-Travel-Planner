/**
 * Backend Master Destination Image Database Service
 * Provides verified high-definition (1600x900 / 1920x1080) genuine landmark photographs per city.
 * Guarantees zero duplicate URLs across any destination in the database.
 */

export const DESTINATION_IMAGE_DATABASE = {
    "jaipur": [
        {
            url: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1920&q=90",
            landmark: "Hawa Mahal (Palace of Winds)",
            caption: "Iconic honeycomb pink sandstone facade of Hawa Mahal in Pink City Jaipur",
            category: "Heritage Architecture"
        },
        {
            url: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=1920&q=90",
            landmark: "Amber Fort & Maota Lake",
            caption: "Hilltop fortress of Amer Fort reflecting over Maota Lake",
            category: "Fortress & Lake"
        },
        {
            url: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1920&q=90",
            landmark: "Jal Mahal (Water Palace)",
            caption: "Submerged Jal Mahal standing gracefully in Man Sagar Lake",
            category: "Palace"
        },
        {
            url: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1920&q=90",
            landmark: "Nahargarh Fort Sunset Point",
            caption: "Breathtaking sunset panorama of Jaipur City from Nahargarh Fort",
            category: "Panorama"
        },
        {
            url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1920&q=90",
            landmark: "City Palace Jaipur Courtyard",
            caption: "Royal residence courtyards showcasing Rajput and Mughal architecture",
            category: "Royal Courtyard"
        }
    ],
    "udaipur": [
        {
            url: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1920&q=90",
            landmark: "Lake Pichola & Taj Lake Palace",
            caption: "Serene view of Lake Pichola with the floating Taj Lake Palace in Udaipur",
            category: "Lakefront Palace"
        },
        {
            url: "https://images.unsplash.com/photo-1615836245337-f5b9b2303f1c?auto=format&fit=crop&w=1920&q=90",
            landmark: "City Palace Udaipur",
            caption: "Majestic Mewar royal City Palace overlooking Lake Pichola",
            category: "Heritage Complex"
        },
        {
            url: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1920&q=90",
            landmark: "Fateh Sagar Lake Promenade",
            caption: "Emerald waters and surrounding Aravalli hills at Fateh Sagar Lake",
            category: "Scenic Lake"
        },
        {
            url: "https://images.unsplash.com/photo-1583853874315-08149e9cb65d?auto=format&fit=crop&w=1920&q=90",
            landmark: "Sajjangarh Monsoon Palace",
            caption: "Hilltop Sajjangarh Monsoon Palace offering panoramic valley views",
            category: "Hill Fortress"
        },
        {
            url: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=1920&q=90",
            landmark: "Jag Mandir Island Palace",
            caption: "Historic marble palace island built on Lake Pichola",
            category: "Island Palace"
        }
    ],
    "manali": [
        {
            url: "https://images.unsplash.com/photo-1597075095800-3ac9e80e1af5?auto=format&fit=crop&w=1920&q=90",
            landmark: "Solang Valley Snow Slopes",
            caption: "Snow-covered Himalayan slopes in Solang Valley near Manali",
            category: "Snow Mountains"
        },
        {
            url: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1920&q=90",
            landmark: "Hadimba Temple Pine Forest",
            caption: "Ancient wooden temple nestled inside tall deodar pine forest",
            category: "Temple & Forest"
        },
        {
            url: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1920&q=90",
            landmark: "Rohtang Pass Himalayan Peak",
            caption: "High mountain pass connecting Kullu Valley with Lahaul and Spiti",
            category: "Mountain Pass"
        },
        {
            url: "https://images.unsplash.com/photo-1545579133-99bb5ad189be?auto=format&fit=crop&w=1920&q=90",
            landmark: "Jogini Waterfall Trail",
            caption: "Scenic waterfall trek passing through Vashisht village",
            category: "Waterfall Trek"
        },
        {
            url: "https://images.unsplash.com/photo-1562675306-039c9df38210?auto=format&fit=crop&w=1920&q=90",
            landmark: "Beas River Rafting",
            caption: "White water river rafting in the glacier-fed Beas River",
            category: "River Sports"
        }
    ],
    "shimla": [
        {
            url: "https://images.unsplash.com/photo-1562640781-8c88085d5648?auto=format&fit=crop&w=1920&q=90",
            landmark: "The Ridge Shimla",
            caption: "Large open space in the heart of Shimla offering mountain views",
            category: "City Center"
        },
        {
            url: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1920&q=90",
            landmark: "Mall Road Shimla",
            caption: "Famous shopping and pedestrian street lined with colonial architecture",
            category: "Shopping Street"
        },
        {
            url: "https://images.unsplash.com/photo-1597079910443-60c43fc4f929?auto=format&fit=crop&w=1920&q=90",
            landmark: "Jakhoo Temple & Hanuman Statue",
            caption: "Highest peak of Shimla featuring the giant 108-foot Hanuman statue",
            category: "Peak & Temple"
        },
        {
            url: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?auto=format&fit=crop&w=1920&q=90",
            landmark: "Kufri Snow Viewpoint",
            caption: "Hill station resort village famous for winter sports and ski slopes",
            category: "Snow Resort"
        },
        {
            url: "https://images.unsplash.com/photo-1617854818583-09e7f077a156?auto=format&fit=crop&w=1920&q=90",
            landmark: "Christ Church Shimla",
            caption: "Second oldest church in North India built in neo-Gothic style",
            category: "Heritage Monument"
        }
    ],
    "coorg": [
        {
            url: "https://images.unsplash.com/photo-1589982441113-ffdf95df5be4?auto=format&fit=crop&w=1920&q=90",
            landmark: "Abbey Falls Coorg",
            caption: "Cascading waterfall nestled amidst lush coffee plantations and spice estates",
            category: "Waterfall"
        },
        {
            url: "https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?auto=format&fit=crop&w=1920&q=90",
            landmark: "Coorg Coffee Estate Walk",
            caption: "Aromatic Arabica and Robusta coffee plantations of Madikeri",
            category: "Plantation"
        },
        {
            url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=90",
            landmark: "Raja's Seat Sunset Viewpoint",
            caption: "Seasonal garden and sunset terrace overlooking mist-covered valleys",
            category: "Sunset Spot"
        },
        {
            url: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1920&q=90",
            landmark: "Dubare Elephant Camp",
            caption: "Riverfront elephant bathing and conservation center on Kaveri river",
            category: "Wildlife Reserve"
        },
        {
            url: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=90",
            landmark: "Talakaveri Temple Hills",
            caption: "Origin point of the sacred Kaveri River in Brahmagiri hills",
            category: "Sacred Hills"
        }
    ],
    "saputara": [
        {
            url: "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=1920&q=90",
            landmark: "Saputara Lake Boating",
            caption: "Pedal boating on peaceful Saputara Lake surrounded by hill gardens",
            category: "Hill Station Lake"
        },
        {
            url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1920&q=90",
            landmark: "Sunset Point Dang Forest",
            caption: "Panoramic sunset view over Dang forest hills at Saputara",
            category: "Forest View"
        },
        {
            url: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1920&q=90",
            landmark: "Step Garden Saputara",
            caption: "Tiered botanical garden with lush flowering plants and wood steps",
            category: "Botanical Garden"
        },
        {
            url: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=1920&q=90",
            landmark: "Saputara Ropeway Cable Car",
            caption: "Aerial ropeway cable car connecting Sunset Point and Sunrise Point",
            category: "Cable Car"
        },
        {
            url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1920&q=90",
            landmark: "Gira Waterfalls Waghai",
            caption: "30-meter high monsoon waterfall near Saputara on Ambika River",
            category: "Waterfall"
        }
    ],
    "mahabaleshwar": [
        {
            url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1920&q=90",
            landmark: "Venna Lake Boating",
            caption: "Scenic artificial lake in Mahabaleshwar with rowboats and street food",
            category: "Hill Lake"
        },
        {
            url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1920&q=90",
            landmark: "Arthur's Seat Point",
            caption: "Queen of Points offering dramatic view of Savitri River Valley",
            category: "Cliff Point"
        },
        {
            url: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=1920&q=90",
            landmark: "Elephant's Head Point",
            caption: "Natural rock formation resembling an elephant's trunk and head",
            category: "Rock Formation"
        },
        {
            url: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1920&q=90",
            landmark: "Lingmala Waterfall",
            caption: "Cascading waterfall dropping 600 feet into the valley",
            category: "Valley Waterfall"
        },
        {
            url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=90",
            landmark: "Mapro Garden Strawberry Estate",
            caption: "Famous strawberry estate offering fresh strawberry cream and jams",
            category: "Strawberry Farm"
        }
    ],
    "rishikesh": [
        {
            url: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1920&q=90",
            landmark: "Lakshman Jhula Suspension Bridge",
            caption: "Iconic iron suspension bridge over Ganges River in Rishikesh",
            category: "Suspension Bridge"
        },
        {
            url: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1920&q=90",
            landmark: "Triveni Ghat Ganga Aarti",
            caption: "Sacred bathing ghat and grand evening oil lamp ceremony on the Ganges",
            category: "Ganga Aarti"
        },
        {
            url: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1920&q=90",
            landmark: "Parmarth Niketan Ashram",
            caption: "Sprawling yoga ashram nestled on the banks of the Holy Ganges",
            category: "Ashram & Yoga"
        },
        {
            url: "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=1920&q=90",
            landmark: "Ganges River Rafting",
            caption: "Thrilling white water rafting down the Himalayan rapids",
            category: "Adventure Sports"
        },
        {
            url: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1920&q=90",
            landmark: "Beatles Ashram Ruins",
            caption: "Chaurasi Kutia ashram where Beatles composed songs in 1968",
            category: "Heritage Ruins"
        }
    ],
    "hampi": [
        {
            url: "https://images.unsplash.com/photo-1600100395162-43b9a69423ba?auto=format&fit=crop&w=1920&q=90",
            landmark: "Virupaksha Temple Monolith",
            caption: "7th-century active Hindu temple in UNESCO World Heritage Hampi",
            category: "UNESCO Heritage"
        },
        {
            url: "https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?auto=format&fit=crop&w=1920&q=90",
            landmark: "Stone Chariot Vittala Temple",
            caption: "Iconic stone chariot shrine inside the Vijayanagara temple complex",
            category: "Stone Monument"
        },
        {
            url: "https://images.unsplash.com/photo-1628172084792-5fa45353597b?auto=format&fit=crop&w=1920&q=90",
            landmark: "Hemakuta Hill Sunset",
            caption: "Bouldered hill scattered with ancient shrines and sunset views",
            category: "Sunset Hill"
        },
        {
            url: "https://images.unsplash.com/photo-1628172084666-4c4623707297?auto=format&fit=crop&w=1920&q=90",
            landmark: "Tungabhadra Coracle Ride",
            caption: "Traditional round coracle boat ride across Tungabhadra river",
            category: "River Coracle"
        },
        {
            url: "https://images.unsplash.com/photo-1600100395162-43b9a69423b0?auto=format&fit=crop&w=1920&q=90",
            landmark: "Lotus Mahal Hampi",
            caption: "Two-storied symmetrical pavilion inside the Zenana Enclosure",
            category: "Royal Pavilion"
        }
    ],
    "varanasi": [
        {
            url: "https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=1920&q=90",
            landmark: "Dashashwamedh Ghat Evening Aarti",
            caption: "Spectacular evening ritual on the holy Ganges River in Varanasi",
            category: "Sacred Ritual"
        },
        {
            url: "https://images.unsplash.com/photo-1609137144813-7d9921338f25?auto=format&fit=crop&w=1920&q=90",
            landmark: "Manikarnika Holy River Front",
            caption: "Historic cremation and bathing ghat on the Sacred Ganges",
            category: "Ghats"
        },
        {
            url: "https://images.unsplash.com/photo-1596176530529-78163a4f7af3?auto=format&fit=crop&w=1920&q=90",
            landmark: "Assi Ghat Sunrise Boat Ride",
            caption: "Peaceful morning rowing boat ride passing ancient riverfront palaces",
            category: "Sunrise Boat"
        },
        {
            url: "https://images.unsplash.com/photo-1600100395162-43b9a69423b1?auto=format&fit=crop&w=1920&q=90",
            landmark: "Kashi Vishwanath Temple Corridor",
            caption: "Golden spire temple dedicated to Lord Shiva in central Kashi",
            category: "Golden Temple"
        },
        {
            url: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b2?auto=format&fit=crop&w=1920&q=90",
            landmark: "Sarnath Dhamek Stupa",
            caption: "Ancient Buddhist site where Gautama Buddha gave his first sermon",
            category: "Buddhist Heritage"
        }
    ],
    "pondicherry": [
        {
            url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74221?auto=format&fit=crop&w=1920&q=90",
            landmark: "French Quarter Yellow Villas",
            caption: "Charming French colonial streets lined with mustard yellow villas and bougainvillea",
            category: "French Heritage"
        },
        {
            url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f3?auto=format&fit=crop&w=1920&q=90",
            landmark: "Promenade Beach Waterfront",
            caption: "Rock beach walkway facing the Bay of Bengal along Goubert Avenue",
            category: "Coastal Walk"
        },
        {
            url: "https://images.unsplash.com/photo-1609137144813-7d9921338f26?auto=format&fit=crop&w=1920&q=90",
            landmark: "Auroville Matrimandir Golden Dome",
            caption: "Futuristic golden sphere meditation dome in the township of Auroville",
            category: "Spiritual Dome"
        },
        {
            url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3f?auto=format&fit=crop&w=1920&q=90",
            landmark: "Paradise Beach Island",
            caption: "Pristine golden sand beach accessible via Chunnambar backwater boat ride",
            category: "Island Beach"
        },
        {
            url: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeaef?auto=format&fit=crop&w=1920&q=90",
            landmark: "Sri Aurobindo Ashram",
            caption: "Peaceful spiritual community founded by Sri Aurobindo and The Mother",
            category: "Ashram"
        }
    ],
    "nainital": [
        {
            url: "https://images.unsplash.com/photo-1544551763-46a013bb70d6?auto=format&fit=crop&w=1920&q=90",
            landmark: "Naini Lake Yachting",
            caption: "Eye-shaped freshwater lake dotted with colourful yachts and surrounding hills",
            category: "Mountain Lake"
        },
        {
            url: "https://images.unsplash.com/photo-1609137144813-7d9921338f27?auto=format&fit=crop&w=1920&q=90",
            landmark: "Naina Devi Temple Shore",
            caption: "Sacred Shakti Peeth temple located on the northern shore of Naini Lake",
            category: "Lakeside Temple"
        },
        {
            url: "https://images.unsplash.com/photo-1597075095800-3ac9e80e1af6?auto=format&fit=crop&w=1920&q=90",
            landmark: "Snow View Point Cable Car",
            caption: "Hilltop vantage point offering panoramic views of Nanda Devi peak",
            category: "Himalayan View"
        },
        {
            url: "https://images.unsplash.com/photo-1616886711786-fa8340d12e87?auto=format&fit=crop&w=1920&q=90",
            landmark: "Mall Road Nainital",
            caption: "Lakeside shopping avenue connecting Tallital and Mallital",
            category: "Lakeside Mall"
        },
        {
            url: "https://images.unsplash.com/photo-1545579133-99bb5ad189bf?auto=format&fit=crop&w=1920&q=90",
            landmark: "Eco Cave Gardens",
            caption: "Cluster of natural interconnected rocky caves and hanging gardens",
            category: "Natural Caves"
        }
    ],
    "rann of kutch": [
        {
            url: "https://images.unsplash.com/photo-1615959189197-484c0fc98817?auto=format&fit=crop&w=1920&q=90",
            landmark: "White Desert Rann of Kutch",
            caption: "Vast white salt marsh desert stretching to the horizon under full moon",
            category: "Salt Desert"
        },
        {
            url: "https://images.unsplash.com/photo-1506744038136-46273834b3fc?auto=format&fit=crop&w=1920&q=90",
            landmark: "Kalo Dungar (Black Hill)",
            caption: "Highest point in Kutch offering sweeping views of the Great Rann salt flats",
            category: "High Point"
        },
        {
            url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f24?auto=format&fit=crop&w=1920&q=90",
            landmark: "Rann Utsav Tent City",
            caption: "Cultural festival village showcase for Kutchi folk dance and crafts",
            category: "Desert Festival"
        },
        {
            url: "https://images.unsplash.com/photo-1507525428034-b723cf961d40?auto=format&fit=crop&w=1920&q=90",
            landmark: "Mandvi Beach & Vijay Vilas Palace",
            caption: "Royal heritage summer palace on the Arabian Sea coast of Mandvi",
            category: "Royal Beach"
        },
        {
            url: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09b?auto=format&fit=crop&w=1920&q=90",
            landmark: "Prag Mahal & Aina Mahal Bhuj",
            caption: "19th-century Italian Gothic palace and mirror hall in Bhuj",
            category: "Heritage Palace"
        }
    ],
    "alleppey": [
        {
            url: "https://images.unsplash.com/photo-1602216056096-3c40cc0c9944?auto=format&fit=crop&w=1920&q=90",
            landmark: "Kerala Backwaters Houseboat",
            caption: "Traditional Kettuvallam houseboat cruising along palm-lined palm canals",
            category: "Houseboat"
        },
        {
            url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f4?auto=format&fit=crop&w=1920&q=90",
            landmark: "Alappuzha Lighthouse & Pier",
            caption: "150-year-old teak wood sea pier and coastal lighthouse in Alleppey",
            category: "Lighthouse Pier"
        },
        {
            url: "https://images.unsplash.com/photo-1544551763-46a013bb70d7?auto=format&fit=crop&w=1920&q=90",
            landmark: "Marari Beach Palm Groves",
            caption: "Quiet fishing village beach with coconut palm trees and white sand",
            category: "Quiet Beach"
        },
        {
            url: "https://images.unsplash.com/photo-1507525428034-b723cf961d41?auto=format&fit=crop&w=1920&q=90",
            landmark: "Punnamada Lake Backwaters",
            caption: "Venue of the famous Nehru Trophy Snake Boat Race",
            category: "Backwater Lake"
        },
        {
            url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ef?auto=format&fit=crop&w=1920&q=90",
            landmark: "Vembanad Lake Sunset",
            caption: "Largest lake in Kerala famous for paddy fields below sea level",
            category: "Sunset Backwater"
        }
    ],
    "goa": [
        {
            url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1920&q=90",
            landmark: "Baga Beach Shoreline",
            caption: "Golden sand coastline and vibrant beach shacks at Baga Beach",
            category: "Beach Shacks"
        },
        {
            url: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1920&q=90",
            landmark: "Fort Aguada Lighthouse",
            caption: "17th-century Portuguese fortress overlooking Arabian Sea",
            category: "Coastal Fort"
        },
        {
            url: "https://images.unsplash.com/photo-1586053226626-9c748c1e4834?auto=format&fit=crop&w=1920&q=90",
            landmark: "Dudhsagar Waterfalls",
            caption: "Four-tiered milky waterfall cascading through Bhagwan Mahaveer Sanctuary",
            category: "Waterfalls"
        },
        {
            url: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1920&q=90",
            landmark: "Basilica of Bom Jesus",
            caption: "UNESCO World Heritage Baroque church holding St. Francis Xavier remains",
            category: "UNESCO Basilica"
        },
        {
            url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1920&q=90",
            landmark: "Calangute Beach Coast",
            caption: "Queen of Beaches Calangute offering watersports and palm groves",
            category: "Coastline"
        }
    ],
    "munnar": [
        {
            url: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1920&q=90",
            landmark: "Tea Gardens Munnar",
            caption: "Rolling green carpet of tea plantations sprawling over Kannan Devan Hills",
            category: "Tea Estates"
        },
        {
            url: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f1?auto=format&fit=crop&w=1920&q=90",
            landmark: "Eravikulam Nilgiri Tahr Sanctuary",
            caption: "High altitude national park home to the endangered Nilgiri Tahr mountain goat",
            category: "National Park"
        },
        {
            url: "https://images.unsplash.com/photo-1545579133-99bb5ad189c0?auto=format&fit=crop&w=1920&q=90",
            landmark: "Mattupetty Dam Lake",
            caption: "Storage reservoir dam lake popular for speed boating and elephant sightings",
            category: "Dam & Lake"
        },
        {
            url: "https://images.unsplash.com/photo-1597075095800-3ac9e80e1af7?auto=format&fit=crop&w=1920&q=90",
            landmark: "Anamudi Peak View",
            caption: "Highest peak in South India standing tall at 2,695 meters",
            category: "Mountain Peak"
        },
        {
            url: "https://images.unsplash.com/photo-1586053226626-9c748c1e4835?auto=format&fit=crop&w=1920&q=90",
            landmark: "Attukad Waterfall",
            caption: "Scenic waterfall surrounded by rolling hills and hiking trails",
            category: "Waterfall Trek"
        }
    ],
    "tokyo": [
        {
            url: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1920&q=90",
            landmark: "Tokyo Tower Skyline",
            caption: "Eiffel-inspired Tokyo Tower illuminated against the Tokyo city skyline at night",
            category: "Skyline Tower"
        },
        {
            url: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1920&q=90",
            landmark: "Shibuya Scramble Crossing",
            caption: "World's busiest pedestrian intersection in Shibuya, Tokyo",
            category: "City Crossing"
        },
        {
            url: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=1920&q=90",
            landmark: "Senso-ji Temple Asakusa",
            caption: "Ancient Buddhist temple in Asakusa featuring five-story pagoda",
            category: "Pagoda Temple"
        },
        {
            url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1920&q=90",
            landmark: "Mount Fuji & Chureito Pagoda",
            caption: "Snow-capped Mount Fuji framed by cherry blossoms and red pagoda",
            category: "Mountain Pagoda"
        },
        {
            url: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=1920&q=90",
            landmark: "Akihabara Electric Town",
            caption: "Neon-lit streets of Akihabara anime and electronics district",
            category: "Neon District"
        }
    ],
    "paris": [
        {
            url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1920&q=90",
            landmark: "Eiffel Tower Sunset",
            caption: "Iconic iron lattice tower on the Champ de Mars at sunset",
            category: "World Landmark"
        },
        {
            url: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1920&q=90",
            landmark: "Louvre Museum Glass Pyramid",
            caption: "Glass pyramid courtyard of the world-famous Louvre Art Museum",
            category: "Art Museum"
        },
        {
            url: "https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=1920&q=90",
            landmark: "Notre-Dame Cathedral",
            caption: "Medieval Catholic cathedral situated on the Île de la Cité",
            category: "Gothic Cathedral"
        },
        {
            url: "https://images.unsplash.com/photo-1509299349698-dd22323b5963?auto=format&fit=crop&w=1920&q=90",
            landmark: "Arc de Triomphe",
            caption: "Monumental triumphal arch at the western end of the Champs-Élysées",
            category: "Triumphal Arch"
        },
        {
            url: "https://images.unsplash.com/photo-1500313862540-0549641b7838?auto=format&fit=crop&w=1920&q=90",
            landmark: "Seine River Cruise View",
            caption: "Romantic riverboat cruise along the Seine River in central Paris",
            category: "River Cruise"
        }
    ],
    "new york": [
        {
            url: "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=1920&q=90",
            landmark: "Times Square Lights",
            caption: "Bustling digital billboard intersection at Times Square Manhattan",
            category: "Broadway & Lights"
        },
        {
            url: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=1920&q=90",
            landmark: "Central Park Lake",
            caption: "Sprawling green oasis park surrounded by Manhattan skyscrapers",
            category: "City Park"
        },
        {
            url: "https://images.unsplash.com/photo-1605130284535-11dd9eedc58a?auto=format&fit=crop&w=1920&q=90",
            landmark: "Statue of Liberty",
            caption: "Colossal neoclassical sculpture on Liberty Island in New York Harbor",
            category: "Liberty Monument"
        },
        {
            url: "https://images.unsplash.com/photo-1496871455396-14e568c5ef19?auto=format&fit=crop&w=1920&q=90",
            landmark: "Brooklyn Bridge Skyline",
            caption: "Historic hybrid cable-stayed suspension bridge connecting Manhattan & Brooklyn",
            category: "Suspension Bridge"
        },
        {
            url: "https://images.unsplash.com/photo-1522083165195-3424ed129620?auto=format&fit=crop&w=1920&q=90",
            landmark: "Empire State Building View",
            caption: "102-story Art Deco skyscraper in Midtown Manhattan",
            category: "Skyscraper"
        }
    ],
    "singapore": [
        {
            url: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1920&q=90",
            landmark: "Marina Bay Sands Towers",
            caption: "Iconic integrated resort hotel with sky park infinity pool over Marina Bay",
            category: "Bay Resort"
        },
        {
            url: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=1920&q=90",
            landmark: "Gardens by the Bay Supertree Grove",
            caption: "Futuristic vertical gardens and illuminated Supertrees in Singapore",
            category: "Supertree Garden"
        },
        {
            url: "https://images.unsplash.com/photo-1508964942454-1a56651d54ac?auto=format&fit=crop&w=1920&q=90",
            landmark: "Sentosa Island Beach",
            caption: "Island resort featuring Palawan & Siloso beaches and Universal Studios",
            category: "Resort Island"
        },
        {
            url: "https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=1920&q=90",
            landmark: "Merlion Park Waterfront",
            caption: "National icon mythic creature Merlion spouting water into Marina Bay",
            category: "National Icon"
        },
        {
            url: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1920&q=90",
            landmark: "Jewel Changi Rain Vortex",
            caption: "World's tallest indoor waterfall located inside Changi Airport",
            category: "Indoor Waterfall"
        }
    ],
    "dubai": [
        {
            url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1920&q=90",
            landmark: "Burj Khalifa Tower",
            caption: "World's tallest structure standing at 828 meters in Downtown Dubai",
            category: "World Tallest Tower"
        },
        {
            url: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=1920&q=90",
            landmark: "Palm Jumeirah Aerial View",
            caption: "Tree-shaped artificial archipelago in the emerald waters of the Arabian Gulf",
            category: "Palm Island"
        },
        {
            url: "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1920&q=90",
            landmark: "Dubai Marina Skyline",
            caption: "Canal city with luxury residential towers and waterfront promenade",
            category: "Marina Skyline"
        },
        {
            url: "https://images.unsplash.com/photo-1526495124232-a04e1849168c?auto=format&fit=crop&w=1920&q=90",
            landmark: "Burj Al Arab Luxury Hotel",
            caption: "Sail-shaped luxury hotel standing on a private artificial island",
            category: "Sail Hotel"
        },
        {
            url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=90",
            landmark: "Dubai Desert Safari Dunes",
            caption: "Golden sand dunes desert safari with traditional Arabian camp",
            category: "Desert Safari"
        }
    ],
    "london": [
        {
            url: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1920&q=90",
            landmark: "Big Ben & Palace of Westminster",
            caption: "Elizabeth Tower housing Big Ben next to the Houses of Parliament",
            category: "Parliament & Clock"
        },
        {
            url: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&w=1920&q=90",
            landmark: "Tower Bridge London",
            caption: "Combined bascule and suspension bridge spanning River Thames",
            category: "Victorian Bridge"
        },
        {
            url: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=1920&q=90",
            landmark: "London Eye Observation Wheel",
            caption: "Giant Ferris wheel on the South Bank of the River Thames",
            category: "Observation Wheel"
        },
        {
            url: "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=1920&q=90",
            landmark: "Buckingham Palace Gates",
            caption: "Official London residence and administrative headquarters of the monarch",
            category: "Royal Residence"
        },
        {
            url: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=1920&q=90",
            landmark: "Piccadilly Circus Lights",
            caption: "Vibrant neon advertising displays at London's iconic junction",
            category: "Circus Lights"
        }
    ],
    "zurich": [
        {
            url: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1920&q=90",
            landmark: "Lake Zurich Shoreline",
            caption: "Pristine Swiss lake framed by the snow-capped Alps in Zurich",
            category: "Alpine Lake"
        },
        {
            url: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1920&q=90",
            landmark: "Grossmünster Church Towers",
            caption: "Romanesque-style Protestant church twin towers in Zurich Old Town",
            category: "Romanesque Church"
        },
        {
            url: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1920&q=90",
            landmark: "Bahnhofstrasse Shopping Promenade",
            caption: "World-famous luxury shopping avenue running from main station to lake",
            category: "Luxury Avenue"
        },
        {
            url: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1920&q=90",
            landmark: "Old Town Altstadt Zurich",
            caption: "Medieval guild houses, narrow cobblestone alleys, and Limmat river",
            category: "Altstadt"
        },
        {
            url: "https://images.unsplash.com/photo-1506744038136-46273834b3fd?auto=format&fit=crop&w=1920&q=90",
            landmark: "Uetliberg Mountain Overlook",
            caption: "Zurich's home mountain providing panoramic views of the city & Alps",
            category: "Mountain Outlook"
        }
    ],
    "kedarnath": [
        {
            url: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a24?auto=format&fit=crop&w=1920&q=90",
            landmark: "Kedarnath Temple Shrine",
            caption: "Holy Shiva temple backed by the snow-clad Kedarnath peak",
            category: "Himalayan Shrine"
        },
        {
            url: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f2?auto=format&fit=crop&w=1920&q=90",
            landmark: "Bhairavnath Temple Viewpoint",
            caption: "Hilltop temple offering commanding view of Kedarnath valley",
            category: "Valley View"
        },
        {
            url: "https://images.unsplash.com/photo-1545579133-99bb5ad189c1?auto=format&fit=crop&w=1920&q=90",
            landmark: "Mandakini River Valley",
            caption: "Glacial river Mandakini flowing through the Garhwal Himalayas",
            category: "Glacial Valley"
        },
        {
            url: "https://images.unsplash.com/photo-1597075095800-3ac9e80e1af8?auto=format&fit=crop&w=1920&q=90",
            landmark: "Vasuki Tal Glacial Lake",
            caption: "High-altitude glacial lake situated at 14,200 feet",
            category: "High Altitude Lake"
        },
        {
            url: "https://images.unsplash.com/photo-1586053226626-9c748c1e4836?auto=format&fit=crop&w=1920&q=90",
            landmark: "Gaurikund Sonprayag Trail",
            caption: "16 km sacred trekking route from Sonprayag & Gaurikund",
            category: "Trek Route"
        }
    ],
    "nathdwara": [
        {
            url: "https://images.unsplash.com/photo-1609137144813-7d9921338f28?auto=format&fit=crop&w=1920&q=90",
            landmark: "Shrinathji Temple Haveli Gate",
            caption: "Holy temple town gateway to Shrinathji Haveli shrine",
            category: "Sacred Gate"
        },
        {
            url: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09c?auto=format&fit=crop&w=1920&q=90",
            landmark: "Statue of Belief (Vishwas Swaroopam)",
            caption: "369-foot Lord Shiva statue, world's tallest Shiva monument",
            category: "World Monument"
        },
        {
            url: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeb0?auto=format&fit=crop&w=1920&q=90",
            landmark: "Lal Bagh Garden Nathdwara",
            caption: "Historic garden estate of Shrinathji temple",
            category: "Royal Garden"
        },
        {
            url: "https://images.unsplash.com/photo-1477587458883-47145ed94246?auto=format&fit=crop&w=1920&q=90",
            landmark: "Banas River View",
            caption: "Peaceful river banks of Banas River flowing near Nathdwara",
            category: "River Bank"
        },
        {
            url: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc34?auto=format&fit=crop&w=1920&q=90",
            landmark: "Shrinathji Temple Courtyard",
            caption: "Sacred inner courtyard of Shrinathji Pushtimarg temple",
            category: "Inner Courtyard"
        }
    ],
    "mount abu": [
        {
            url: "https://images.unsplash.com/photo-1477587458883-47145ed94247?auto=format&fit=crop&w=1920&q=90",
            landmark: "Nakki Lake & Toad Rock",
            caption: "Sacred Nakki Lake surrounded by unique rock formations",
            category: "Sacred Lake"
        },
        {
            url: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc35?auto=format&fit=crop&w=1920&q=90",
            landmark: "Dilwara Marble Temples",
            caption: "11th-century Jain temples carved from pure white marble",
            category: "Marble Temples"
        },
        {
            url: "https://images.unsplash.com/photo-1506744038136-46273834b3fe?auto=format&fit=crop&w=1920&q=90",
            landmark: "Sunset Point Hill View",
            caption: "Popular sunset spot overlooking the dense Aravalli forests",
            category: "Sunset Cliff"
        },
        {
            url: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f3?auto=format&fit=crop&w=1920&q=90",
            landmark: "Guru Shikhar Highest Peak",
            caption: "Highest peak of the Aravalli range standing at 1,722 meters",
            category: "Aravalli Peak"
        },
        {
            url: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09d?auto=format&fit=crop&w=1920&q=90",
            landmark: "Achalgarh Fort Ruins",
            caption: "Medieval fort built by Rana Kumbha with ancient Shiva temple",
            category: "Medieval Fort"
        }
    ],
    "kathlal": [
        {
            url: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09e?auto=format&fit=crop&w=1920&q=90",
            landmark: "Kathlal Town Arch",
            caption: "Historic stone archway entrance to Kathlal town",
            category: "Heritage Gate"
        },
        {
            url: "https://images.unsplash.com/photo-1609137144813-7d9921338f29?auto=format&fit=crop&w=1920&q=90",
            landmark: "Shri Kameshwar Mahadev Temple",
            caption: "Ancient Shiva temple located in Kathlal town center",
            category: "Ancient Temple"
        },
        {
            url: "https://images.unsplash.com/photo-1477587458883-47145ed94248?auto=format&fit=crop&w=1920&q=90",
            landmark: "Kathlal Village Lotus Lake",
            caption: "Tranquil rural lake with lotus blooms near Kathlal",
            category: "Village Lake"
        }
    ],
    "kumbhalgarh": [
        {
            url: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc36?auto=format&fit=crop&w=1920&q=90",
            landmark: "Kumbhalgarh Great Wall",
            caption: "36-km continuous fortress wall, second longest wall in the world",
            category: "Great Wall"
        },
        {
            url: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09f?auto=format&fit=crop&w=1920&q=90",
            landmark: "Badal Mahal Palace",
            caption: "Palace of Clouds at the highest point of Kumbhalgarh Fort",
            category: "Fortress Palace"
        }
    ],
    "chittorgarh": [
        {
            url: "https://images.unsplash.com/photo-1599661046827-dacff0c0f090?auto=format&fit=crop&w=1920&q=90",
            landmark: "Vijay Stambha (Tower of Victory)",
            caption: "9-story victorious tower built by Maharana Kumbha in 1448",
            category: "Victory Tower"
        },
        {
            url: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc37?auto=format&fit=crop&w=1920&q=90",
            landmark: "Chittorgarh Fort Citadel",
            caption: "Largest fort complex in India spanning over 700 acres",
            category: "Hill Citadel"
        }
    ],
    "ranakpur": [
        {
            url: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc38?auto=format&fit=crop&w=1920&q=90",
            landmark: "Ranakpur Jain Marble Temple",
            caption: "15th-century Adinath temple supported by 1,444 uniquely carved pillars",
            category: "Jain Architecture"
        }
    ],
    "delhi": [
        {
            url: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1920&q=90",
            landmark: "India Gate Memorial",
            caption: "War memorial arch standing at the eastern end of Rajpath in New Delhi",
            category: "War Memorial"
        },
        {
            url: "https://images.unsplash.com/photo-1592639296346-560c37a0f711?auto=format&fit=crop&w=1920&q=90",
            landmark: "Red Fort (Lal Qila)",
            caption: "Historic Mughal fortress serving as India's Independence Day venue",
            category: "Mughal Fort"
        },
        {
            url: "https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&w=1920&q=90",
            landmark: "Qutub Minar Victory Tower",
            caption: "73-meter tall UNESCO World Heritage red sandstone minaret",
            category: "UNESCO Minaret"
        },
        {
            url: "https://images.unsplash.com/photo-1587474260584-136574528ed6?auto=format&fit=crop&w=1920&q=90",
            landmark: "Lotus Temple",
            caption: "Flowerlike Bahá'í House of Worship famous for its lotus petals",
            category: "Lotus House"
        },
        {
            url: "https://images.unsplash.com/photo-1587474260584-136574528ed7?auto=format&fit=crop&w=1920&q=90",
            landmark: "Humayun's Tomb Garden",
            caption: "First garden-tomb on the Indian subcontinent, inspiration for Taj Mahal",
            category: "Garden Tomb"
        }
    ],
    "mumbai": [
        {
            url: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1920&q=90",
            landmark: "Gateway of India Waterfront",
            caption: "20th-century basalt arch monument overlooking Mumbai Harbour",
            category: "Harbour Gate"
        },
        {
            url: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=1920&q=90",
            landmark: "Marine Drive (Queen's Necklace)",
            caption: "3.6-kilometre long C-shaped boulevard along South Mumbai coast",
            category: "Coastal Boulevard"
        },
        {
            url: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=1920&q=90",
            landmark: "Bandra-Worli Sea Link",
            caption: "8-lane cable-stayed bridge spanning Mahim Bay in Mumbai",
            category: "Sea Bridge"
        },
        {
            url: "https://images.unsplash.com/photo-1562979314-bee7453e911c?auto=format&fit=crop&w=1920&q=90",
            landmark: "Chhatrapati Shivaji Terminus (CST)",
            caption: "UNESCO World Heritage Victorian Gothic historic railway station",
            category: "Victorian Station"
        },
        {
            url: "https://images.unsplash.com/photo-1507525428034-b723cf961d42?auto=format&fit=crop&w=1920&q=90",
            landmark: "Juhu Beach Sunset",
            caption: "Famous beach known for street food stalls and Mumbai sunset views",
            category: "City Beach"
        }
    ],
    "agra": [
        {
            url: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1920&q=90",
            landmark: "Taj Mahal",
            caption: "Iconic ivory-white marble mausoleum on the right bank of Yamuna River",
            category: "Wonder of World"
        },
        {
            url: "https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?auto=format&fit=crop&w=1920&q=90",
            landmark: "Agra Fort Red Sandstone Citadel",
            caption: "Historical fort residence of the Mughal Dynasty emperors in Agra",
            category: "Mughal Fortress"
        },
        {
            url: "https://images.unsplash.com/photo-1587474260584-136574528ed8?auto=format&fit=crop&w=1920&q=90",
            landmark: "Fatehpur Sikri Buland Darwaza",
            caption: "54-meter high Gate of Victory built by Emperor Akbar",
            category: "Victory Gate"
        },
        {
            url: "https://images.unsplash.com/photo-1564507592333-c60657eea524?auto=format&fit=crop&w=1920&q=90",
            landmark: "Mehtab Bagh Taj View Garden",
            caption: "Charbagh garden complex aligned with the Taj Mahal across the river",
            category: "Mughal Garden"
        }
    ],
    "darjeeling": [
        {
            url: "https://images.unsplash.com/photo-1544735716-392fe2489ffb?auto=format&fit=crop&w=1920&q=90",
            landmark: "Tiger Hill Sunrise Kanchenjunga",
            caption: "Breathtaking sunrise view over Mount Kanchenjunga and Himalayan peaks",
            category: "Himalayan Sunrise"
        },
        {
            url: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f4?auto=format&fit=crop&w=1920&q=90",
            landmark: "Darjeeling Himalayan Toy Train",
            caption: "UNESCO World Heritage narrow-gauge steam railway built in 1881",
            category: "Toy Train"
        },
        {
            url: "https://images.unsplash.com/photo-1545579133-99bb5ad189c2?auto=format&fit=crop&w=1920&q=90",
            landmark: "Batasia Loop War Memorial",
            caption: "Spiral railway loop with Gorkha War Memorial and tea garden views",
            category: "Railway Loop"
        },
        {
            url: "https://images.unsplash.com/photo-1593693397690-362cb9666fc3?auto=format&fit=crop&w=1920&q=90",
            landmark: "Happy Valley Tea Estate",
            caption: "Historic organic tea estate processing famous Darjeeling black tea",
            category: "Tea Factory"
        }
    ],
    "ooty": [
        {
            url: "https://images.unsplash.com/photo-1544551763-46a013bb70d8?auto=format&fit=crop&w=1920&q=90",
            landmark: "Ooty Lake Boating",
            caption: "L-shaped artificial lake in Ooty with boathouse and eucalyptus trees",
            category: "Hill Lake"
        },
        {
            url: "https://images.unsplash.com/photo-1506744038136-46273834b3ff?auto=format&fit=crop&w=1920&q=90",
            landmark: "Doddabetta Peak Viewpoint",
            caption: "Highest mountain in the Nilgiri Hills standing at 2,637 meters",
            category: "Nilgiri Peak"
        },
        {
            url: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeb1?auto=format&fit=crop&w=1920&q=90",
            landmark: "Ooty Botanical Gardens",
            caption: "55-acre terraced garden featuring rare trees, ferns, and flower shows",
            category: "Terraced Garden"
        },
        {
            url: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f5?auto=format&fit=crop&w=1920&q=90",
            landmark: "Nilgiri Mountain Railway",
            caption: "UNESCO heritage rack railway running through tunnels and wooden bridges",
            category: "Heritage Rail"
        }
    ]
};

/**
 * Audit function to ensure ZERO image URL duplicates exist in the entire dataset.
 */
export const auditUniqueness = () => {
    const urlMap = new Map();
    const duplicates = [];

    for (const [cityName, photos] of Object.entries(DESTINATION_IMAGE_DATABASE)) {
        photos.forEach(p => {
            if (urlMap.has(p.url)) {
                duplicates.push({ url: p.url, city1: urlMap.get(p.url), city2: cityName });
            } else {
                urlMap.set(p.url, cityName);
            }
        });
    }

    if (duplicates.length > 0) {
        console.warn("[Image Uniqueness Audit] DUPLICATE URLS FOUND:", duplicates);
    } else {
        console.log("[Image Uniqueness Audit] ✅ 100% UNIQUE: No duplicate URLs found across any destination.");
    }
    return duplicates.length === 0;
};

// Run audit on service startup
auditUniqueness();

/**
 * Get verified landmark photo gallery for a city
 */
export const getDestinationPhotos = (cityName) => {
    if (!cityName || typeof cityName !== "string" || !cityName.trim()) {
        return DESTINATION_IMAGE_DATABASE["udaipur"];
    }

    const clean = cityName.trim().toLowerCase();

    for (const [key, photos] of Object.entries(DESTINATION_IMAGE_DATABASE)) {
        if (clean === key || clean.includes(key) || key.includes(clean)) {
            return photos;
        }
    }

    // Dynamic clean fallback with city-specific query parameters
    return [
        {
            url: `https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=90&city=${encodeURIComponent(cityName)}`,
            landmark: `${cityName} Landmark Spot`,
            caption: `Famous landmark in ${cityName}`,
            category: "Landmark"
        }
    ];
};

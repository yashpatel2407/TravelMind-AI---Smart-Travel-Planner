import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User.js";
import Destination from "../models/Destination.js";
import Trip from "../models/Trip.js";
import Expense from "../models/Expense.js";

// Load Environment variables from parent folder
dotenv.config();

const seedData = async () => {
    try {
        // Connect to MongoDB
        const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/travelmind_ai";
        console.log(`Connecting to database at ${mongoURI}...`);
        await mongoose.connect(mongoURI);
        console.log("Database connected successfully.");

        // Only wipe Destinations, Trips, Expenses — NOT users (so real accounts are preserved)
        await Destination.deleteMany();
        await Trip.deleteMany();
        await Expense.deleteMany();
        console.log("Cleared destinations, trips, and expenses. Users preserved.");

        // 1. Upsert Default Users (upsert = create if not exists, skip if exists)
        console.log("Upserting default users (existing users won't be overwritten)...");

        const defaultUsers = [
            { name: "Admin User",  email: "admin@travelmind.com",         password: "Admin@1234",   phone: "+919999999999", role: "Admin" },
            { name: "Yash Patel",  email: "yash@travelmind.com",          password: "Yash@1234",    phone: "+918888888888", role: "User" },
            { name: "Yash Patel",  email: "ypatel578844@gmail.com",       password: "Yashp@24",     phone: "+918888888888", role: "User" },
        ];

        const createdUsers = [];
        for (const u of defaultUsers) {
            const existing = await User.findOne({ email: u.email.toLowerCase() });
            if (existing) {
                console.log(`  ➔ User already exists, skipping: ${u.email}`);
                createdUsers.push(existing);
            } else {
                const created = await User.create(u);
                console.log(`  ➔ Created: ${u.email}`);
                createdUsers.push(created);
            }
        }

        const adminUser   = createdUsers[0];
        const regularUser = createdUsers[1];

        // 2. Create 10 Indian Tourist Destinations (Syllabus and User requests)
        console.log("Creating 10 destinations...");
        const destinationsList = [
            {
                destinationName: "Goa",
                state: "Goa",
                country: "India",
                category: "beach",
                description: "Sunny beaches, vibrant nightlife, Portuguese heritage churches, and exciting water sports.",
                bestSeason: "November to February",
                estimatedBudget: 8000,
                rating: 4.8,
                image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=85",
                latitude: 15.2993,
                longitude: 74.124
            },
            {
                destinationName: "Manali",
                state: "Himachal Pradesh",
                country: "India",
                category: "adventure",
                description: "Snow-covered peaks, river rafting, Solang valley zorbing, and peaceful pine trails.",
                bestSeason: "October to June",
                estimatedBudget: 9500,
                rating: 4.7,
                image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=85",
                latitude: 32.2396,
                longitude: 77.1887
            },
            {
                destinationName: "Udaipur",
                state: "Rajasthan",
                country: "India",
                category: "historical",
                description: "The city of Lakes, royal palace museums, boat rides, and Rajasthani architecture.",
                bestSeason: "September to March",
                estimatedBudget: 12000,
                rating: 4.9,
                image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=85",
                latitude: 24.5854,
                longitude: 73.7125
            },
            {
                destinationName: "Jaipur",
                state: "Rajasthan",
                country: "India",
                category: "historical",
                description: "The Pink city featuring Amber Fort, Hawa Mahal Palace, and astronomical observatory checks.",
                bestSeason: "October to March",
                estimatedBudget: 7500,
                rating: 4.8,
                image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=85",
                latitude: 26.9124,
                longitude: 75.7873
            },
            {
                destinationName: "Leh Ladakh",
                state: "Ladakh",
                country: "India",
                category: "adventure",
                description: "Dramatic mountain ranges, high motorable passes, and serene Pangong Tso Lake scenery.",
                bestSeason: "June to September",
                estimatedBudget: 15000,
                rating: 4.9,
                image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=85",
                latitude: 34.1526,
                longitude: 77.5771
            },
            {
                destinationName: "Kashmir",
                state: "Jammu and Kashmir",
                country: "India",
                category: "honeymoon",
                description: "Paradise on Earth with Dal Lake houseboats, shikara rides, and scenic Gulmarg meadows.",
                bestSeason: "March to October",
                estimatedBudget: 14000,
                rating: 4.9,
                image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=85",
                latitude: 34.0837,
                longitude: 74.7973
            },
            {
                destinationName: "Rann of Kutch",
                state: "Gujarat",
                country: "India",
                category: "historical",
                description: "Vast white salt desert wilderness hosting the colorful Rann Utsav festival.",
                bestSeason: "November to February",
                estimatedBudget: 9000,
                rating: 4.6,
                image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=800&q=85",
                latitude: 23.7337,
                longitude: 69.8597
            },
            {
                destinationName: "Saputara",
                state: "Gujarat",
                country: "India",
                category: "family",
                description: "Serene hill station featuring lake boating, ropeways, and rich sunrise viewpoints.",
                bestSeason: "Throughout the year",
                estimatedBudget: 5000,
                rating: 4.5,
                image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=85",
                latitude: 20.8997,
                longitude: 73.7539
            },
            {
                destinationName: "Munnar",
                state: "Kerala",
                country: "India",
                category: "family",
                description: "Rolling green organic tea plantations, mist-covered valleys, and rare Neelakurinji blooms.",
                bestSeason: "September to May",
                estimatedBudget: 8500,
                rating: 4.8,
                image: "https://images.unsplash.com/photo-1545579133-99bb5ad189be?auto=format&fit=crop&w=800&q=85",
                latitude: 10.0889,
                longitude: 77.0595
            },
            {
                destinationName: "Coorg",
                state: "Karnataka",
                country: "India",
                category: "adventure",
                description: "Scented coffee plantations, misty hills, elephant training camps, and Abbey waterfalls.",
                bestSeason: "October to April",
                estimatedBudget: 9000,
                rating: 4.7,
                image: "https://images.unsplash.com/photo-1605649461025-7b27abe6b184?auto=format&fit=crop&w=800&q=85",
                latitude: 12.4244,
                longitude: 75.7382
            },
            {
                destinationName: "Shimla",
                state: "Himachal Pradesh",
                country: "India",
                category: "hillstation",
                description: "Queen of Hills with toy train rides, Mall Road, Jakhu Temple, and stunning Himalayan snowscapes.",
                bestSeason: "March to June, December to February",
                estimatedBudget: 11000,
                rating: 4.7,
                image: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=1200&q=90",
                latitude: 31.1048,
                longitude: 77.1734
            },
            {
                destinationName: "Rishikesh",
                state: "Uttarakhand",
                country: "India",
                category: "adventure",
                description: "Yoga capital of the world — white-water rafting, bungee jumping, Ganga aarti, and spiritual ashrams.",
                bestSeason: "September to November, February to May",
                estimatedBudget: 9500,
                rating: 4.8,
                image: "https://images.unsplash.com/photo-1545132656-ac050c9c3b87?auto=format&fit=crop&w=1200&q=90",
                latitude: 30.0869,
                longitude: 78.2676
            },
            {
                destinationName: "Varanasi",
                state: "Uttar Pradesh",
                country: "India",
                category: "culture",
                description: "One of the world's oldest cities — Ganga ghats, Kashi Vishwanath, sunrise boat rides, and ancient spirituality.",
                bestSeason: "October to March",
                estimatedBudget: 10000,
                rating: 4.7,
                image: "https://images.unsplash.com/photo-1561361058-c24e01d34f69?auto=format&fit=crop&w=1200&q=90",
                latitude: 25.3176,
                longitude: 82.9739
            },
            {
                destinationName: "Pondicherry",
                state: "Tamil Nadu",
                country: "India",
                category: "beach",
                description: "French colonial boulevards, Auroville spiritual community, pristine beaches, and Sri Aurobindo Ashram.",
                bestSeason: "October to March",
                estimatedBudget: 9000,
                rating: 4.6,
                image: "https://images.unsplash.com/photo-1616440347437-b1c73416efc2?auto=format&fit=crop&w=1200&q=90",
                latitude: 11.9416,
                longitude: 79.8083
            },
            {
                destinationName: "Hampi",
                state: "Karnataka",
                country: "India",
                category: "historical",
                description: "UNESCO World Heritage ruins of the Vijayanagara Empire with boulder landscapes and ancient temples.",
                bestSeason: "October to February",
                estimatedBudget: 8500,
                rating: 4.8,
                image: "https://images.unsplash.com/photo-1615380547903-9f2d8b2c36f0?auto=format&fit=crop&w=1200&q=90",
                latitude: 15.3350,
                longitude: 76.4600
            },
            {
                destinationName: "Nainital",
                state: "Uttarakhand",
                country: "India",
                category: "hillstation",
                description: "Lakeside Kumaon hill station with Naini Lake boating, cable car rides, and Himalayan trekking.",
                bestSeason: "March to June, October to November",
                estimatedBudget: 10000,
                rating: 4.6,
                image: "https://images.unsplash.com/photo-1604608672516-5bff01e65041?auto=format&fit=crop&w=1200&q=90",
                latitude: 29.3919,
                longitude: 79.4542
            },
            {
                destinationName: "Alleppey",
                state: "Kerala",
                country: "India",
                category: "nature",
                description: "Venice of the East — houseboat cruises through Kerala backwaters, Vembanad Lake, and snake boat races.",
                bestSeason: "October to February",
                estimatedBudget: 12000,
                rating: 4.7,
                image: "https://images.unsplash.com/photo-1602216056096-3c40cc0c9944?auto=format&fit=crop&w=1200&q=90",
                latitude: 9.4981,
                longitude: 76.3388
            },
            {
                destinationName: "Spiti Valley",
                state: "Himachal Pradesh",
                country: "India",
                category: "adventure",
                description: "Cold desert mountain valley with ancient Buddhist monasteries, snow leopards, and world's highest villages.",
                bestSeason: "June to October",
                estimatedBudget: 17000,
                rating: 4.9,
                image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=90",
                latitude: 32.2461,
                longitude: 78.0337
            },
            {
                destinationName: "Jodhpur",
                state: "Rajasthan",
                country: "India",
                category: "historical",
                description: "The Blue City with Mehrangarh Fort, Jaswant Thada, Umaid Bhawan Palace, and desert bazaars.",
                bestSeason: "October to March",
                estimatedBudget: 10000,
                rating: 4.7,
                image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=90",
                latitude: 26.2389,
                longitude: 73.0243
            },
            {
                destinationName: "Amritsar",
                state: "Punjab",
                country: "India",
                category: "culture",
                description: "Home of the Golden Temple, Wagah Border ceremony, Jallianwala Bagh, and rich Punjabi culinary tradition.",
                bestSeason: "October to March",
                estimatedBudget: 9000,
                rating: 4.9,
                image: "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1200&q=90",
                latitude: 31.6340,
                longitude: 74.8723
            },
            {
                destinationName: "Mahabaleshwar",
                state: "Maharashtra",
                country: "India",
                category: "hillstation",
                description: "Maharashtra's hill station famous for strawberry farms, Venna Lake, viewpoints, and Sahyadri forests.",
                bestSeason: "October to June",
                estimatedBudget: 9500,
                rating: 4.5,
                image: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=90",
                latitude: 17.9307,
                longitude: 73.6477
            },
            {
                destinationName: "Khajuraho",
                state: "Madhya Pradesh",
                country: "India",
                category: "historical",
                description: "UNESCO World Heritage temples with extraordinary medieval sculptures and Chandela dynasty masterpieces.",
                bestSeason: "October to March",
                estimatedBudget: 11000,
                rating: 4.7,
                image: "https://images.unsplash.com/photo-1524217006-8c3fa2c0f70c?auto=format&fit=crop&w=1200&q=90",
                latitude: 24.8318,
                longitude: 79.9199
            }
        ];

        const seededDestinations = await Destination.insertMany(destinationsList);
        console.log(`Seeded ${seededDestinations.length} destinations.`);

        // 3. Create 5 Trips for regularUser
        console.log("Creating 5 trips...");
        const tripsList = [
            {
                userId: regularUser._id,
                destinationId: seededDestinations[0]._id, // Goa
                tripTitle: "Fun Goa Beach Holiday",
                startDate: new Date("2026-10-05"),
                endDate: new Date("2026-10-10"),
                numberOfDays: 5,
                budget: 25000,
                travelType: "Friends Group",
                status: "Upcoming",
                notes: "Plan beach watersports, visit old churches, and rent scooters."
            },
            {
                userId: regularUser._id,
                destinationId: seededDestinations[1]._id, // Manali
                tripTitle: "Adventure Trekking Manali",
                startDate: new Date("2026-05-15"),
                endDate: new Date("2026-05-22"),
                numberOfDays: 7,
                budget: 35000,
                travelType: "Solo Backpacking",
                status: "Upcoming",
                notes: "Trek to Jogini waterfalls and book paragliding slots."
            },
            {
                userId: regularUser._id,
                destinationId: seededDestinations[2]._id, // Udaipur
                tripTitle: "Royal Romance Udaipur",
                startDate: new Date("2026-02-12"),
                endDate: new Date("2026-02-16"),
                numberOfDays: 4,
                budget: 45000,
                travelType: "Couple Romantic",
                status: "Completed",
                notes: "Enjoyed luxury dining and lake boat rides."
            },
            {
                userId: regularUser._id,
                destinationId: seededDestinations[4]._id, // Ladakh
                tripTitle: "Bucket List Leh Ladakh Ride",
                startDate: new Date("2025-07-10"),
                endDate: new Date("2025-07-20"),
                numberOfDays: 10,
                budget: 60000,
                travelType: "Friends Group",
                status: "Completed",
                notes: "Strict acclimatization done on day 1. Epic ride."
            },
            {
                userId: regularUser._id,
                destinationId: seededDestinations[5]._id, // Kashmir
                tripTitle: "Kashmir Family Retreat",
                startDate: new Date("2026-09-01"),
                endDate: new Date("2026-09-08"),
                numberOfDays: 7,
                budget: 50000,
                travelType: "Family Trip",
                status: "Cancelled",
                notes: "Cancelled due to severe rain advisories."
            }
        ];

        const seededTrips = await Trip.insertMany(tripsList);
        console.log(`Seeded ${seededTrips.length} trips.`);

        // 4. Create 20 Expenses distributed across the seeded trips
        console.log("Creating 20 expense records...");
        const expensesList = [
            // Expenses for Goa (Trip 0)
            { tripId: seededTrips[0]._id, expenseCategory: "Transport", expenseTitle: "Flight Tickets to Goa", amount: 9500, expenseDate: new Date("2026-10-05"), paymentMethod: "Credit Card", notes: "Round trip booking" },
            { tripId: seededTrips[0]._id, expenseCategory: "Hotel", expenseTitle: "Beach Resort stay", amount: 8000, expenseDate: new Date("2026-10-06"), paymentMethod: "Net Banking", notes: "Anjuna beachfront homestay" },
            { tripId: seededTrips[0]._id, expenseCategory: "Food", expenseTitle: "Seafood dinner beach shacks", amount: 2500, expenseDate: new Date("2026-10-07"), paymentMethod: "UPI", notes: "Tried vindaloo and local prawns" },
            { tripId: seededTrips[0]._id, expenseCategory: "Transport", expenseTitle: "Scooter rental", amount: 1500, expenseDate: new Date("2026-10-08"), paymentMethod: "Cash", notes: "Rented 2 active scooters" },
            { tripId: seededTrips[0]._id, expenseCategory: "Entertainment", expenseTitle: "Scuba and watersports combo", amount: 4500, expenseDate: new Date("2026-10-09"), paymentMethod: "UPI", notes: "Includes photos/videos package" },

            // Expenses for Manali (Trip 1)
            { tripId: seededTrips[1]._id, expenseCategory: "Transport", expenseTitle: "Volvo Bus Delhi to Manali", amount: 2400, expenseDate: new Date("2026-05-15"), paymentMethod: "UPI", notes: "Overnight semi-sleeper AC" },
            { tripId: seededTrips[1]._id, expenseCategory: "Hotel", expenseTitle: "Backpacker Hostel Bed", amount: 3500, expenseDate: new Date("2026-05-16"), paymentMethod: "Credit Card", notes: "7 nights stay Old Manali" },
            { tripId: seededTrips[1]._id, expenseCategory: "Food", expenseTitle: "Cafe meals and hot cider", amount: 4200, expenseDate: new Date("2026-05-18"), paymentMethod: "Cash", notes: "Local wooden organic cafes" },
            { tripId: seededTrips[1]._id, expenseCategory: "Entertainment", expenseTitle: "Solang Valley Paragliding fee", amount: 3200, expenseDate: new Date("2026-05-19"), paymentMethod: "UPI", notes: "High fly option with instructor" },

            // Expenses for Udaipur (Trip 2)
            { tripId: seededTrips[2]._id, expenseCategory: "Hotel", expenseTitle: "Heritage Haveli Palace Room", amount: 18000, expenseDate: new Date("2026-02-12"), paymentMethod: "Credit Card", notes: "Lake Pichola view rooms" },
            { tripId: seededTrips[2]._id, expenseCategory: "Food", expenseTitle: "Rooftop lake view dinner", amount: 6200, expenseDate: new Date("2026-02-13"), paymentMethod: "Credit Card", notes: "Tried premium traditional thali" },
            { tripId: seededTrips[2]._id, expenseCategory: "Transport", expenseTitle: "Airport taxi services", amount: 1800, expenseDate: new Date("2026-02-12"), paymentMethod: "Cash", notes: "Pickup & drop combo" },
            { tripId: seededTrips[2]._id, expenseCategory: "Entertainment", expenseTitle: "Palace entry & boat ride tickets", amount: 2500, expenseDate: new Date("2026-02-14"), paymentMethod: "UPI", notes: "Combined pass for City Palace & Pichola boat" },
            { tripId: seededTrips[2]._id, expenseCategory: "Shopping", expenseTitle: "Handicrafts & paintings", amount: 5000, expenseDate: new Date("2026-02-15"), paymentMethod: "UPI", notes: "Miniature paintings and bandhani shawls" },

            // Expenses for Ladakh (Trip 3)
            { tripId: seededTrips[3]._id, expenseCategory: "Transport", expenseTitle: "Bullet Bike Rental & Fuel", amount: 15500, expenseDate: new Date("2025-07-11"), paymentMethod: "Cash", notes: "10 days bike hire with carrier" },
            { tripId: seededTrips[3]._id, expenseCategory: "Hotel", expenseTitle: "Leh homestays & Pangong camps", amount: 11000, expenseDate: new Date("2025-07-12"), paymentMethod: "Cash", notes: "Covers lake camps and Leh hotel stays" },
            { tripId: seededTrips[3]._id, expenseCategory: "Food", expenseTitle: "Momo & Thukpa dining stops", amount: 3800, expenseDate: new Date("2025-07-14"), paymentMethod: "UPI", notes: "Highway stops and Leh market meals" },
            { tripId: seededTrips[3]._id, expenseCategory: "Other", expenseTitle: "Inner Line Permit charges", amount: 1200, expenseDate: new Date("2025-07-10"), paymentMethod: "Net Banking", notes: "Processed online for Nubra/Pangong" },
            { tripId: seededTrips[3]._id, expenseCategory: "Transport", expenseTitle: "Oxygen cylinders hire", amount: 2000, expenseDate: new Date("2025-07-10"), paymentMethod: "Cash", notes: "Portable cans for high passes" },

            // Expenses for Cancelled Kashmir Trip (Trip 4)
            { tripId: seededTrips[4]._id, expenseCategory: "Other", expenseTitle: "Flight Cancellation Fees", amount: 3000, expenseDate: new Date("2026-08-30"), paymentMethod: "Credit Card", notes: "Non-refundable booking fee deduction" }
        ];

        const seededExpenses = await Expense.insertMany(expensesList);
        console.log(`Seeded ${seededExpenses.length} expenses.`);
        
        console.log("\n============================================================");
        console.log("  ✅ Database Seed completed successfully!");
        console.log("------------------------------------------------------------");
        console.log("  🔑 LOGIN CREDENTIALS:");
        console.log("  Admin : admin@travelmind.com       | Admin@1234");
        console.log("  User  : yash@travelmind.com        | Yash@1234");
        console.log("  User  : ypatel578844@gmail.com     | Yashp@24");
        console.log("============================================================");

        await mongoose.disconnect();
        console.log("Disconnected Mongoose.");
        process.exit(0);
    } catch (error) {
        console.error("Seeding failed:", error);
        process.exit(1);
    }
};

seedData();



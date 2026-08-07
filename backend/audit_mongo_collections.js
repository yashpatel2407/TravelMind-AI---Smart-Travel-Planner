import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/travelmind-ai";

async function auditCollections() {
    try {
        console.log("Connecting to MongoDB:", MONGO_URI.replace(/:([^:@]+)@/, ":****@"));
        await mongoose.connect(MONGO_URI);
        console.log("✅ Connected to MongoDB successfully.");

        const db = mongoose.connection.db;
        const collections = await db.listCollections().toArray();
        const collectionNames = collections.map(c => c.name);

        console.log("\n================================================================================");
        console.log(`CURRENT MONGODB COLLECTIONS IN DATABASE (${collectionNames.length} total):`);
        console.log("================================================================================");
        collectionNames.forEach(c => console.log(` - ${c}`));

        // Active expected collections in codebase
        const activeModels = [
            { modelName: "User", collection: "users" },
            { modelName: "Destination", collection: "destinations" },
            { modelName: "Trip", collection: "trips" },
            { modelName: "SavedItem", collection: "saveditems" },
            { modelName: "Review", collection: "reviews" },
            { modelName: "Blog", collection: "blogs" },
            { modelName: "Expense", collection: "expenses" },
            { modelName: "Notification", collection: "notifications" },
            { modelName: "WeatherCache", collection: "weathercaches" },
            { modelName: "MLPrediction", collection: "mlpredictions" },
            { modelName: "NearbyCache", collection: "nearbycaches" },
            { modelName: "TravelHistory", collection: "travelhistories" }
        ];

        const activeCollectionNames = activeModels.map(m => m.collection);

        console.log("\n================================================================================");
        console.log("ACTIVE CODEBASE MODELS & COLLECTIONS:");
        console.log("================================================================================");
        activeModels.forEach(m => console.log(` - ${m.modelName} => '${m.collection}'`));

        const unusedCollections = collectionNames.filter(name => !activeCollectionNames.includes(name));

        console.log("\n================================================================================");
        console.log("UNUSED / UNREFERENCED COLLECTIONS TO BE DELETED:");
        console.log("================================================================================");
        if (unusedCollections.length === 0) {
            console.log(" (None found! All database collections match the active codebase models)");
        } else {
            unusedCollections.forEach(c => console.log(` ❌ ${c}`));
        }

        await mongoose.disconnect();
        process.exit(0);
    } catch (err) {
        console.error("❌ MongoDB Audit Error:", err.message);
        process.exit(1);
    }
}

auditCollections();

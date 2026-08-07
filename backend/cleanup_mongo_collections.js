import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/travelmind-ai";

async function cleanupCollections() {
    try {
        console.log("Connecting to MongoDB:", MONGO_URI.replace(/:([^:@]+)@/, ":****@"));
        await mongoose.connect(MONGO_URI);
        console.log("✅ Connected to MongoDB successfully.");

        const db = mongoose.connection.db;
        const collections = await db.listCollections().toArray();
        const collectionNames = collections.map(c => c.name);

        const activeCollections = [
            "users",
            "destinations",
            "trips",
            "saveditems",
            "reviews",
            "blogs",
            "expenses",
            "notifications",
            "weathercaches",
            "mlpredictions",
            "nearbycaches",
            "travelhistories"
        ];

        const collectionsToDrop = collectionNames.filter(c => !activeCollections.includes(c));

        if (collectionsToDrop.length === 0) {
            console.log("✅ No unused collections found in database.");
        } else {
            for (const colName of collectionsToDrop) {
                console.log(`🗑️ Dropping unused collection: '${colName}'...`);
                await db.collection(colName).drop();
                console.log(`✅ Successfully dropped collection: '${colName}'`);
            }
        }

        // List remaining collections
        const remaining = await db.listCollections().toArray();
        console.log("\n================================================================================");
        console.log(`FINAL CLEAN MONGODB COLLECTIONS (${remaining.length} total):`);
        console.log("================================================================================");
        remaining.map(c => c.name).sort().forEach(c => console.log(` - ${c}`));
        console.log("================================================================================");

        await mongoose.disconnect();
        process.exit(0);
    } catch (err) {
        console.error("❌ Cleanup Error:", err.message);
        process.exit(1);
    }
}

cleanupCollections();

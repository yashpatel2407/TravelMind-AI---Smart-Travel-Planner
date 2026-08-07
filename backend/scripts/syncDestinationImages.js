import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";

dotenv.config({ path: path.resolve("backend", ".env") });

const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/travelmind";

const destinationSchema = new mongoose.Schema({
  destinationName: String,
  state: String,
  country: String,
  category: String,
  description: String,
  bestSeason: String,
  estimatedBudget: Number,
  rating: Number,
  image: String,
  imageUrl: String,
  latitude: Number,
  longitude: Number
}, { timestamps: true });

const Destination = mongoose.models.Destination || mongoose.model("Destination", destinationSchema);

const getDestinationImageUrl = (name) => {
  const clean = (name || "").toLowerCase().trim();
  if (clean.includes("udaipur")) return "/images/destinations/udaipur.jpg";
  if (clean.includes("manali")) return "/images/destinations/manali.jpg";
  if (clean.includes("coorg")) return "/images/destinations/coorg.jpg";
  if (clean.includes("goa")) return "/images/destinations/goa.jpg";
  if (clean.includes("leh") || clean.includes("ladakh")) return "/images/destinations/leh-ladakh.jpg";
  if (clean.includes("kashmir") || clean.includes("srinagar")) return "/images/destinations/kashmir.jpg";
  if (clean.includes("jaipur")) return "/images/destinations/jaipur.jpg";
  if (clean.includes("munnar")) return "/images/destinations/munnar.jpg";
  if (clean.includes("saputara")) return "/images/destinations/saputara.jpg";
  if (clean.includes("kutch") || clean.includes("rann")) return "/images/destinations/rann-of-kutch.jpg";
  if (clean.includes("ahmedabad")) return "/images/destinations/ahmedabad.jpg";
  return "/images/destinations/fallback-destination.jpg";
};

(async () => {
  try {
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB");

    const dataPath = path.resolve("backend", "data", "destinationsData.json");
    if (fs.existsSync(dataPath)) {
      const items = JSON.parse(fs.readFileSync(dataPath, "utf-8"));
      for (const item of items) {
        const imgUrl = getDestinationImageUrl(item.destinationName);
        await Destination.findOneAndUpdate(
          { destinationName: { $regex: new RegExp("^" + item.destinationName + "$", "i") } },
          {
            $set: {
              destinationName: item.destinationName,
              state: item.state,
              country: item.country,
              category: item.category,
              description: item.description,
              bestSeason: item.bestSeason,
              estimatedBudget: item.estimatedBudget,
              rating: item.rating,
              image: imgUrl,
              imageUrl: imgUrl,
              latitude: item.latitude,
              longitude: item.longitude
            }
          },
          { upsert: true, new: true }
        );
        console.log("Synced Mongo destination:", item.destinationName, imgUrl);
      }
    }

    const allDocs = await Destination.find({});
    for (const doc of allDocs) {
      const imgUrl = getDestinationImageUrl(doc.destinationName);
      if (doc.image !== imgUrl || doc.imageUrl !== imgUrl) {
        doc.image = imgUrl;
        doc.imageUrl = imgUrl;
        await doc.save();
        console.log("Updated existing doc:", doc.destinationName, imgUrl);
      }
    }

    console.log("MongoDB destination images sync complete.");
    process.exit(0);
  } catch (err) {
    console.error("Error syncing Mongo destinations:", err.message);
    process.exit(1);
  }
})();

import mongoose from "mongoose";

const nearbyCacheSchema = new mongoose.Schema({
    destinationKey: { 
        type: String, 
        required: true, 
        unique: true, 
        index: true,
        lowercase: true,
        trim: true
    },
    destinationName: { type: String, required: true },
    currentLocation: { type: String, default: "Ahmedabad" },
    summary: { type: String, default: "" },
    coords: { 
        type: [Number], 
        required: true, 
        validate: [val => val.length === 2, "Coordinates must be [latitude, longitude]"]
    },
    nearbyHotels: { type: Array, default: [] },
    nearbyRestaurants: { type: Array, default: [] },
    nearbyCafes: { type: Array, default: [] },
    nearbyTouristPlaces: { type: Array, default: [] },
    nearbyHospitals: { type: Array, default: [] },
    nearbyPetrolPumps: { type: Array, default: [] },
    nearbyBusStation: { type: Array, default: [] },
    nearbyRailwayStation: { type: Array, default: [] },
    nearbyAirport: { type: Array, default: [] },
    nearbyShoppingMall: { type: Array, default: [] },
    createdAt: { 
        type: Date, 
        default: Date.now, 
        expires: 86400 // MongoDB 24-hour TTL index (86400 seconds)
    }
}, { timestamps: true });

const NearbyCache = mongoose.models.NearbyCache || mongoose.model("NearbyCache", nearbyCacheSchema);
export default NearbyCache;

import mongoose from "mongoose";

const weatherCacheSchema = new mongoose.Schema(
    {
        city: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        forecastData: {
            type: Object, // Stores temperature, humidity, wind, description
            required: true
        },
        cachedAt: {
            type: Date,
            default: Date.now,
            expires: 43200 // Expire cached record automatically after 12 hours (43200 seconds)
        }
    },
    {
        timestamps: true
    }
);

const WeatherCache = mongoose.model("WeatherCache", weatherCacheSchema);

export default WeatherCache;

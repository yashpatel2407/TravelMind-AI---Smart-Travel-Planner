import mongoose from "mongoose";

const destinationSchema = new mongoose.Schema(
    {
        destinationName: {
            type: String,
            required: [true, "Destination name is required"],
            trim: true,
            unique: true
        },
        state: {
            type: String,
            required: [true, "State is required"],
            trim: true
        },
        country: {
            type: String,
            required: [true, "Country is required"],
            trim: true
        },
        category: {
            type: String,
            required: [true, "Category is required"],
            trim: true,
            lowercase: true,
            enum: {
                values: ["adventure", "beach", "family", "honeymoon", "wildlife", "historical", "culture", "hillstation", "nature", "spiritual"],
                message: "Category must be one of: adventure, beach, family, honeymoon, wildlife, historical, culture, hillstation, nature, spiritual"
            }
        },
        description: {
            type: String,
            required: [true, "Description is required"],
            trim: true
        },
        bestSeason: {
            type: String,
            required: [true, "Best season is required"],
            trim: true
        },
        estimatedBudget: {
            type: Number,
            required: [true, "Estimated budget is required"],
            min: [0, "Estimated budget must be a positive number"]
        },
        rating: {
            type: Number,
            required: [true, "Rating is required"],
            min: [0, "Rating cannot be less than 0"],
            max: [5, "Rating cannot exceed 5"],
            default: 4.5
        },
        image: {
            type: String,
            default: ""
        },
        latitude: {
            type: Number,
            required: [true, "Latitude coordinate is required"]
        },
        longitude: {
            type: Number,
            required: [true, "Longitude coordinate is required"]
        },
        attractions: {
            type: Array,
            default: []
        },
        hotels: {
            type: Array,
            default: []
        },
        restaurants: {
            type: Array,
            default: []
        },
        cafes: {
            type: Array,
            default: []
        },
        placesFetchedAt: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

const Destination = mongoose.model("Destination", destinationSchema);

export default Destination;

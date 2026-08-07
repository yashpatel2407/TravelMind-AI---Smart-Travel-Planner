import mongoose from "mongoose";

const travelHistorySchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        destinationName: {
            type: String,
            required: true,
            trim: true
        },
        visitedDate: {
            type: Date,
            required: true,
            default: Date.now
        },
        durationDays: {
            type: Number,
            required: true
        },
        rating: {
            type: Number,
            min: 1,
            max: 5
        },
        notes: {
            type: String,
            trim: true,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

const TravelHistory = mongoose.model("TravelHistory", travelHistorySchema);

export default TravelHistory;

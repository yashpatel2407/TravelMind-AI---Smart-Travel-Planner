import mongoose from "mongoose";

const mlPredictionSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        destination: {
            type: String,
            required: true,
            trim: true
        },
        days: {
            type: Number,
            required: true
        },
        travelType: {
            type: String,
            required: true
        },
        season: {
            type: String,
            required: true
        },
        predictedBudget: {
            type: Number,
            required: true
        }
    },
    {
        timestamps: true
    }
);

const MLPrediction = mongoose.model("MLPrediction", mlPredictionSchema);

export default MLPrediction;

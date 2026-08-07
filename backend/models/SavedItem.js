import mongoose from "mongoose";

const savedItemSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },
        itemType: {
            type: String,
            required: true,
            enum: ["hotel", "restaurant", "attraction", "itinerary", "destination"],
            index: true
        },
        title: {
            type: String,
            required: true,
            trim: true
        },
        destinationName: {
            type: String,
            trim: true,
            default: ""
        },
        destinationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Destination",
            default: null
        },
        metadata: {
            type: mongoose.Schema.Types.Mixed,
            default: {}
        },
        notes: {
            type: String,
            trim: true,
            default: ""
        }
    },
    { timestamps: true }
);

savedItemSchema.index({ userId: 1, itemType: 1, title: 1, destinationName: 1 });

const SavedItem = mongoose.model("SavedItem", savedItemSchema);
export default SavedItem;

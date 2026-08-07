import mongoose from "mongoose";

const tripSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "User ID reference is required"]
        },
        destinationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Destination",
            required: false
        },
        destinationName: {
            type: String,
            default: ""
        },
        sourceLocation: {
            type: String,
            default: "Ahmedabad"
        },
        tripTitle: {
            type: String,
            required: [true, "Trip title is required"],
            trim: true
        },
        startDate: {
            type: Date,
            required: [true, "Start date is required"]
        },
        endDate: {
            type: Date,
            required: [true, "End date is required"]
        },
        numberOfDays: {
            type: Number,
            required: [true, "Number of days is required"],
            min: [1, "Trip must last at least 1 day"]
        },
        budget: {
            type: Number,
            required: [true, "Budget is required"],
            min: [0, "Budget must be a positive number"]
        },
        travelType: {
            type: String,
            required: [true, "Travel type is required"],
            trim: true
        },
        status: {
            type: String,
            required: [true, "Status is required"],
            enum: {
                values: ["Upcoming", "Completed", "Cancelled"],
                message: "Status must be either Upcoming, Completed, or Cancelled"
            },
            default: "Upcoming"
        },
        notes: {
            type: String,
            trim: true,
            default: ""
        },
        imageUrl: {
            type: String,
            default: "/images/destinations/fallback-destination.jpg"
        },
        itinerary: {
            type: Array,
            default: []
        },
        itineraryDetails: {
            type: Object,
            default: {}
        },
        travelersCount: {
            type: Number,
            default: 1
        },
        travelerCategory: {
            type: String,
            default: "1 Adult"
        },
        checklist: {
            type: Array,
            default: []
        }
    },
    {
        timestamps: true
    }
);

const Trip = mongoose.model("Trip", tripSchema);

export default Trip;

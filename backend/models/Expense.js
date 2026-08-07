import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
    {
        tripId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Trip",
            required: [true, "Trip ID reference is required"]
        },
        expenseCategory: {
            type: String,
            required: [true, "Expense category is required"],
            enum: {
                values: ["Food", "Hotel", "Transport", "Flight", "Flights", "Shopping", "Activities", "Tickets", "Museum Tickets", "Fuel", "Taxi", "Bus", "Train", "Metro", "Entertainment", "Emergency", "Medical", "Visa", "Insurance", "Miscellaneous", "Other"],
                message: "Valid expense category is required"
            }
        },
        expenseTitle: {
            type: String,
            required: [true, "Expense title is required"],
            trim: true
        },
        amount: {
            type: Number,
            required: [true, "Expense amount is required"],
            min: [0, "Amount must be a positive number"]
        },
        currency: {
            type: String,
            default: "INR"
        },
        expenseDate: {
            type: Date,
            required: [true, "Expense date is required"]
        },
        paymentMethod: {
            type: String,
            required: [true, "Payment method is required"],
            trim: true,
            default: "Cash"
        },
        receiptPhoto: {
            type: String,
            default: ""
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

const Expense = mongoose.model("Expense", expenseSchema);

export default Expense;

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
            match: [
                /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                "Please fill a valid email address"
            ]
        },
        password: {
            type: String,
            required: function () {
                return this.provider === "local";
            },
            minlength: [6, "Password must be at least 6 characters long"]
        },
        phone: {
            type: String,
            trim: true,
            default: ""
        },
        profileImage: {
            type: String,
            default: ""
        },
        googleId: {
            type: String,
            default: ""
        },
        provider: {
            type: String,
            enum: ["local", "google"],
            default: "local"
        },
        role: {
            type: String,
            enum: ["User", "Admin"],
            default: "User"
        },
        savedItems: [
            {
                itemType: {
                    type: String,
                    enum: ["hotel", "restaurant", "attraction", "itinerary", "place"],
                    required: true
                },
                title: { type: String, required: true },
                destination: { type: String, default: "" },
                rating: { type: Number, default: 0 },
                image: { type: String, default: "" },
                details: { type: mongoose.Schema.Types.Mixed, default: {} },
                createdAt: { type: Date, default: Date.now }
            }
        ]
    },
    {
        timestamps: true
    }
);

// Encrypt password using bcrypt before saving
userSchema.pre("save", async function (next) {
    if (!this.password || !this.isModified("password")) {
        return next();
    }
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err) {
        next(err);
    }
});

// Compare password method
userSchema.methods.matchPassword = async function (enteredPassword) {
    if (!this.password) return false;
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;


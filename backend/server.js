import path from "path";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";
import connectDB from "./config/db.js";
import User from "./models/User.js";

// Routes imports
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import tripRoutes from "./routes/tripRoutes.js";
import destinationRoutes from "./routes/destinationRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import weatherRoutes from "./routes/weatherRoutes.js";
import plannerRoutes from "./routes/plannerRoutes.js";
import destinationExplorerRoutes from "./routes/destinationExplorerRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import mlRoutes from "./routes/mlRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import searchRoutes from "./routes/searchRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import syllabusRoutes from "./routes/syllabusRoutes.js";
import expenseRoutes from "./routes/expenseRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

// Error Middleware imports
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

// Load Environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Auto-seed default users on startup so login always works without running seed script
const ensureDefaultUsers = async () => {
    try {
        const count = await User.countDocuments();
        if (count === 0) {
            console.log("[Auto-Seed] No users found — creating default users...");
            const defaults = [
                { name: "Admin User", email: "admin@travelmind.com",     password: "Admin@1234",  phone: "+919999999999", role: "Admin" },
                { name: "Yash Patel", email: "yash@travelmind.com",      password: "Yash@1234",   phone: "+918888888888", role: "User" },
                { name: "Yash Patel", email: "ypatel578844@gmail.com",   password: "Yashp@24",    phone: "+918888888888", role: "User" },
            ];
            for (const u of defaults) {
                await User.create(u);
                console.log(`[Auto-Seed] Created: ${u.email}`);
            }
        }
    } catch (err) {
        console.error("[Auto-Seed] Failed:", err.message);
    }
};
setTimeout(ensureDefaultUsers, 2000); // run 2s after start to ensure DB is connected

const app = express();

// Enable CORS and Request Parsing
app.use(cors({ origin: "*" }));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// ==========================================
// Multer Configuration (Unit 6.1 FSD-2)
// ==========================================
const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, "uploads/");
    },
    filename(req, file, cb) {
        cb(
            null,
            `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
        );
    }
});

// Enforce image validations (Syllabus check: allow only jpg, jpeg, png)
function checkFileType(file, cb) {
    const filetypes = /jpg|jpeg|png/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb(new Error("Upload Denied: Only images of format .jpg, .jpeg, or .png are allowed!"));
    }
}

const upload = multer({
    storage,
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb);
    }
});

// Expose uploads directory statically (Unit 5.1 FSD-2)
const __dirname = path.resolve();
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Profile image upload route endpoint
app.post("/api/upload", upload.single("image"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "Please select an image file to upload",
            data: {}
        });
    }
    res.json({
        success: true,
        message: "Image uploaded successfully",
        data: {
            filePath: `/${req.file.path.replace(/\\/g, "/")}`
        }
    });
});

// ==========================================
// API Routing Mappings
// ==========================================
app.use("/api/auth", authRoutes);
app.use("/api/destinations", destinationExplorerRoutes);
app.use("/api/destination", destinationExplorerRoutes);
app.use("/api/users", userRoutes);
app.use("/api/trips", tripRoutes);
app.use("/api/destinations", destinationRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/weather", weatherRoutes);
app.use("/api/planner", plannerRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/ml", mlRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/syllabus", syllabusRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/contact", contactRoutes);

// Base route for server checking
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "TravelMind AI API Server Root",
        data: {
            version: "1.0.0",
            status: "Running"
        }
    });
});

// Error handlers
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || "development"} mode on port ${PORT}`);
});
export { upload }; // Expose configuration if needed elsewhere

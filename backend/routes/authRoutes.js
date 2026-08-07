import express from "express";
import { check, validationResult } from "express-validator";
import {
    registerUser,
    loginUser,
    getUserProfile,
    updateUserProfile,
    changeUserPassword,
    deleteUserProfile,
    googleLogin
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Helper middleware to catch validation errors
const validateRequest = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const errorMessages = errors.array().map(err => err.msg).join(", ");
        return res.status(400).json({
            success: false,
            message: errorMessages,
            data: {}
        });
    }
    next();
};

// Register endpoint
router.post(
    "/register",
    [
        check("name", "Name is required").notEmpty(),
        check("email", "Please provide a valid email address").isEmail(),
        check("password", "Password must be at least 6 characters long").isLength({ min: 6 })
    ],
    validateRequest,
    registerUser
);

// Login endpoint
router.post(
    "/login",
    [
        check("email", "Please provide a valid email address").isEmail(),
        check("password", "Password is required").exists()
    ],
    validateRequest,
    loginUser
);

// Google OAuth Login
router.post("/google-login", googleLogin);

// Profile endpoints (Protected)
router.route("/profile")
    .get(protect, getUserProfile)
    .put(protect, updateUserProfile)
    .delete(protect, deleteUserProfile);

// Change password endpoint (Protected)
router.put(
    "/change-password",
    [
        check("currentPassword", "Current password is required").notEmpty(),
        check("newPassword", "New password must be at least 6 characters long").isLength({ min: 6 })
    ],
    validateRequest,
    protect,
    changeUserPassword
);

export default router;

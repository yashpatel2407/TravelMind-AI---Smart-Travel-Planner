import express from "express";
import { getAdminStats, deleteUser, deleteTrip, deleteReview } from "../controllers/adminController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin Dashboard stats and operations (Protected + Admin only)
router.get("/stats", protect, admin, getAdminStats);
router.delete("/users/:id", protect, admin, deleteUser);
router.delete("/trips/:id", protect, admin, deleteTrip);
router.delete("/reviews/:id", protect, admin, deleteReview);

export default router;

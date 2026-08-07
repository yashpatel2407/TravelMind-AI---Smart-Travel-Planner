import express from "express";
import { check } from "express-validator";
import {
    getTrips,
    getTripById,
    createTrip,
    updateTrip,
    deleteTrip,
    getAverageTripBudget,
    getTotalTripsStats
} from "../controllers/tripController.js";
import { protect, admin } from "../middleware/authMiddleware.js";
import { validationResult } from "express-validator";

const router = express.Router();

const validateRequest = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: errors.array().map(err => err.msg).join(", "),
            data: {}
        });
    }
    next();
};

// Aggregation Stats Routes (Admins only)
router.get("/stats/average-budget", protect, admin, getAverageTripBudget);
router.get("/stats/total-trips", protect, admin, getTotalTripsStats);

// Base CRUD mapping
router.route("/")
    .get(protect, getTrips)
    .post(protect, createTrip);

router.post("/create", protect, createTrip);

router.route("/:id")
    .get(protect, getTripById)
    .put(
        [
            check("numberOfDays", "Number of days must be positive").optional().isInt({ min: 1 }),
            check("budget", "Budget must be a positive number").optional().isFloat({ min: 0 })
        ],
        validateRequest,
        protect,
        updateTrip)
    .delete(protect, deleteTrip);

export default router;

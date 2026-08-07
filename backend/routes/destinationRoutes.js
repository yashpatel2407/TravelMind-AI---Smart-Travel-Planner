import express from "express";
import { check } from "express-validator";
import {
    getDestinations,
    getDestinationById,
    createDestination,
    updateDestination,
    deleteDestination,
    getTopRatedDestinations,
    getRouteDetails
} from "../controllers/destinationController.js";
import { protect, admin } from "../middleware/authMiddleware.js";
import { validationResult } from "express-validator";

const router = express.Router();

// Catch express-validator errors helper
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

// OpenRouteService Route Calculation
router.get("/route", getRouteDetails);

// Aggregation Stats Route
router.get("/stats/top-rated", getTopRatedDestinations);

// Base CRUD mapping
router.route("/")
    .get(getDestinations)
    .post(
        [
            check("destinationName", "Destination name is required").notEmpty(),
            check("state", "State is required").notEmpty(),
            check("country", "Country is required").notEmpty(),
            check("category", "Category is required").notEmpty(),
            check("description", "Description is required").notEmpty(),
            check("bestSeason", "Best season is required").notEmpty(),
            check("estimatedBudget", "Estimated budget must be a positive number").isFloat({ min: 0 }),
            check("latitude", "Latitude is required").isFloat(),
            check("longitude", "Longitude is required").isFloat()
        ],
        validateRequest,
        protect,
        admin,
        createDestination
    );

router.route("/:id")
    .get(getDestinationById)
    .put(
        [
            check("estimatedBudget", "Estimated budget must be a positive number").optional().isFloat({ min: 0 }),
            check("rating", "Rating must be between 0 and 5").optional().isFloat({ min: 0, max: 5 })
        ],
        validateRequest,
        protect,
        admin,
        updateDestination
    );

// Delete route should only allow Admins
router.route("/:id").delete(protect, admin, deleteDestination);

export default router;

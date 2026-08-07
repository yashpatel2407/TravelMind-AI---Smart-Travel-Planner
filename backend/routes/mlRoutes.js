import express from "express";
import { predictBudget, recommendDestinations } from "../controllers/mlController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Machine Learning Predictors (Protected)
router.post("/predict-budget", protect, predictBudget);
router.post("/recommend", protect, recommendDestinations);

export default router;

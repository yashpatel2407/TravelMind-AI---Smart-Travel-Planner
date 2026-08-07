import express from "express";
import { generateTripPlan, handlePlannerChat, getAIRecommendations, parsePromptController, bookmarkRecommendationItem } from "../controllers/plannerController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Generate trip plan (Protected endpoint)
router.post("/generate", protect, generateTripPlan);

// Chat based travel advisor (Protected endpoint)
router.post("/chat", protect, handlePlannerChat);

// AI recommendations endpoint
router.post("/recommendations", protect, getAIRecommendations);

// Parse natural language prompt into filters
router.post("/parse-prompt", protect, parsePromptController);

// Bookmark recommendation item
router.post("/bookmark", protect, bookmarkRecommendationItem);

export default router;


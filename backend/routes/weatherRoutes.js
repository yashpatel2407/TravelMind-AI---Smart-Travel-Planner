import express from "express";
import { getWeather, getForecast } from "../controllers/weatherController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Weather search endpoints (Protected)
router.get("/:city", protect, getWeather);
router.get("/forecast/:city", protect, getForecast);

export default router;

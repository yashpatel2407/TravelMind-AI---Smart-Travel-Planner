import express from "express";
import { searchGlobal, recommendSmart } from "../controllers/searchController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Smart recommender and keyword routes
router.get("/global", protect, searchGlobal);
router.get("/recommend-smart", protect, recommendSmart);

export default router;

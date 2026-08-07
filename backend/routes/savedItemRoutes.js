import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
    getSavedItems,
    createSavedItem,
    deleteSavedItem
} from "../controllers/savedItemController.js";

const router = express.Router();

router.get("/", protect, getSavedItems);
router.post("/", protect, createSavedItem);
router.delete("/:id", protect, deleteSavedItem);

export default router;

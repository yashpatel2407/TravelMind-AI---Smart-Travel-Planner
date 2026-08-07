import express from "express";
import { getUsers, addSavedItem, getSavedItems, removeSavedItem } from "../controllers/userController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, admin, getUsers);

router.route("/saved-items")
    .get(protect, getSavedItems)
    .post(protect, addSavedItem);

router.delete("/saved-items/:id", protect, removeSavedItem);

export default router;

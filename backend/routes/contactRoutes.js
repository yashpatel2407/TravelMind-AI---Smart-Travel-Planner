import express from "express";
import { handleContactFormSubmission } from "../controllers/contactController.js";

const router = express.Router();

// @route   POST /api/contact
// @desc    Submit contact form and dispatch email notifications
// @access  Public
router.post("/", handleContactFormSubmission);

export default router;

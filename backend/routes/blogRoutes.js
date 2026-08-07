import express from "express";
import { getBlogs, createBlog, deleteBlog } from "../controllers/blogController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Blog routes mapping
router.get("/", getBlogs);
router.post("/create", protect, createBlog);
router.delete("/:id", protect, deleteBlog);

export default router;

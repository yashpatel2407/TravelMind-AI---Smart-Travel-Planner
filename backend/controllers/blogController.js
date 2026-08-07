import Blog from "../models/Blog.js";

/**
 * @desc    Get all blogs
 * @route   GET /api/blogs
 * @access  Public
 */
export const getBlogs = async (req, res, next) => {
    try {
        const blogs = await Blog.find({}).sort({ createdAt: -1 });
        return res.json({
            success: true,
            message: "Blogs fetched successfully",
            data: blogs
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Create a new travel blog
 * @route   POST /api/blogs/create
 * @access  Private
 */
export const createBlog = async (req, res, next) => {
    try {
        const { title, content, author, destination, imageUrl } = req.body;

        if (!title || !content || !destination) {
            res.status(400);
            throw new Error("Title, content, and destination are required");
        }

        const blog = await Blog.create({
            title,
            content,
            author: author || req.user.name,
            destination,
            imageUrl: imageUrl || "https://images.unsplash.com/photo-1488646953014-85cb44e25828"
        });

        return res.status(201).json({
            success: true,
            message: "Blog created successfully",
            data: blog
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Delete a blog by ID (Admin/Owner)
 * @route   DELETE /api/blogs/:id
 * @access  Private
 */
export const deleteBlog = async (req, res, next) => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            res.status(404);
            throw new Error("Blog not found");
        }

        await blog.deleteOne();

        return res.json({
            success: true,
            message: "Blog deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

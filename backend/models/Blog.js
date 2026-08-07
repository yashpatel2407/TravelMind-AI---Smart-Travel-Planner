import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Blog title is required"],
            trim: true
        },
        content: {
            type: String,
            required: [true, "Blog content description is required"]
        },
        author: {
            type: String,
            default: "TravelMind Expert"
        },
        destination: {
            type: String,
            required: [true, "Associated destination is required"]
        },
        imageUrl: {
            type: String,
            default: "https://images.unsplash.com/photo-1488646953014-85cb44e25828"
        }
    },
    {
        timestamps: true
    }
);

const Blog = mongoose.model("Blog", blogSchema);
export default Blog;

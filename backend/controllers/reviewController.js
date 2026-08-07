import Review from "../models/Review.js";
import Destination from "../models/Destination.js";

// Helper to recalculate and update a destination's average rating
const updateDestinationRating = async (destinationId) => {
    try {
        const reviews = await Review.find({ destination: destinationId });
        if (reviews.length === 0) {
            await Destination.findByIdAndUpdate(destinationId, { rating: 4.5 }); // fallback default
            return;
        }

        const avg = reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length;
        const roundedAvg = Math.round(avg * 10) / 10;
        await Destination.findByIdAndUpdate(destinationId, { rating: roundedAvg });
    } catch (err) {
        console.error(`Failed to update destination rating aggregate: ${err.message}`);
    }
};

/**
 * @desc    Get all reviews or filter by destinationId
 * @route   GET /api/reviews
 * @access  Public
 */
export const getReviews = async (req, res, next) => {
    try {
        const { destinationId } = req.query;
        const filterObj = {};

        if (destinationId) {
            filterObj.destination = destinationId;
        }

        const reviews = await Review.find(filterObj)
            .populate("user", "name profileImage")
            .populate("destination", "destinationName")
            .sort({ createdAt: -1 });

        return res.json({
            success: true,
            message: "Reviews list retrieved successfully",
            data: reviews
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Create a new destination review
 * @route   POST /api/reviews
 * @access  Private
 */
export const createReview = async (req, res, next) => {
    try {
        const { destinationId, rating, comment } = req.body;

        if (!destinationId || !rating || !comment) {
            res.status(400);
            throw new Error("destinationId, rating and comment are required");
        }

        // Check if user already reviewed this destination
        const existing = await Review.findOne({ user: req.user._id, destination: destinationId });
        if (existing) {
            res.status(400);
            throw new Error("You have already reviewed this destination. Please update your existing review.");
        }

        const review = await Review.create({
            user: req.user._id,
            destination: destinationId,
            rating: parseFloat(rating),
            comment
        });

        // Update destination rating
        await updateDestinationRating(destinationId);

        return res.status(201).json({
            success: true,
            message: "Review created successfully",
            data: review
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Update a destination review
 * @route   PUT /api/reviews/:id
 * @access  Private
 */
export const updateReview = async (req, res, next) => {
    try {
        const review = await Review.findById(req.params.id);

        if (!review) {
            res.status(404);
            throw new Error("Review not found");
        }

        if (review.user.toString() !== req.user._id.toString() && req.user.role !== "Admin") {
            res.status(401);
            throw new Error("Not authorized to modify this review");
        }

        const { rating, comment } = req.body;
        if (rating) review.rating = parseFloat(rating);
        if (comment) review.comment = comment;

        const updated = await review.save();
        await updateDestinationRating(review.destination);

        return res.json({
            success: true,
            message: "Review updated successfully",
            data: updated
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Delete a destination review
 * @route   DELETE /api/reviews/:id
 * @access  Private
 */
export const deleteReview = async (req, res, next) => {
    try {
        const review = await Review.findById(req.params.id);

        if (!review) {
            res.status(404);
            throw new Error("Review not found");
        }

        if (review.user.toString() !== req.user._id.toString() && req.user.role !== "Admin") {
            res.status(401);
            throw new Error("Not authorized to delete this review");
        }

        const destId = review.destination;
        await review.deleteOne();
        await updateDestinationRating(destId);

        return res.json({
            success: true,
            message: "Review deleted successfully",
            data: {}
        });
    } catch (error) {
        next(error);
    }
};

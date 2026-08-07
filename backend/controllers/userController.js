import User from "../models/User.js";

// User placeholder controller for Admin operations
export const getUsers = async (req, res, next) => {
    try {
        const users = await User.find({}).select("-password");
        res.json({
            success: true,
            message: "Users list retrieved successfully",
            data: users
        });
    } catch (err) {
        next(err);
    }
};

/**
 * @desc Save an item (hotel, restaurant, attraction, itinerary, place) to user wishlist
 * @route POST /api/users/saved-items
 * @access Private
 */
export const addSavedItem = async (req, res, next) => {
    try {
        const { itemType, title, destination, rating, image, details } = req.body;
        if (!title || !itemType) {
            res.status(400);
            throw new Error("Item title and type are required");
        }

        const user = await User.findById(req.user._id);
        if (!user) {
            res.status(404);
            throw new Error("User not found");
        }

        // Avoid exact duplicate titles
        const existing = user.savedItems.find(
            item => item.title.toLowerCase() === title.toLowerCase() && item.itemType === itemType
        );
        if (existing) {
            return res.json({
                success: true,
                message: "Item is already saved in your portfolio",
                data: user.savedItems
            });
        }

        user.savedItems.push({
            itemType,
            title,
            destination: destination || "",
            rating: parseFloat(rating) || 0,
            image: image || "",
            details: details || {}
        });

        await user.save();

        return res.status(201).json({
            success: true,
            message: "Item saved to portfolio successfully!",
            data: user.savedItems
        });
    } catch (err) {
        next(err);
    }
};

/**
 * @desc Get all saved items for logged-in user
 * @route GET /api/users/saved-items
 * @access Private
 */
export const getSavedItems = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) {
            res.status(404);
            throw new Error("User not found");
        }
        return res.json({
            success: true,
            message: "Saved items retrieved successfully",
            data: user.savedItems || []
        });
    } catch (err) {
        next(err);
    }
};

/**
 * @desc Remove a saved item from user wishlist
 * @route DELETE /api/users/saved-items/:id
 * @access Private
 */
export const removeSavedItem = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) {
            res.status(404);
            throw new Error("User not found");
        }

        user.savedItems = user.savedItems.filter(item => item._id.toString() !== req.params.id);
        await user.save();

        return res.json({
            success: true,
            message: "Item removed from portfolio",
            data: user.savedItems
        });
    } catch (err) {
        next(err);
    }
};

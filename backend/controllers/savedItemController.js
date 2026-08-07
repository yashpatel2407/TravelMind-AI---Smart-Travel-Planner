import SavedItem from "../models/SavedItem.js";

/**
 * @desc    Get all saved items for the current user
 * @route   GET /api/saved-items
 * @access  Private
 */
export const getSavedItems = async (req, res, next) => {
    try {
        const { itemType, destinationName } = req.query;
        const filter = { userId: req.user._id };

        if (itemType) filter.itemType = itemType;
        if (destinationName) {
            filter.destinationName = { $regex: destinationName, $options: "i" };
        }

        const items = await SavedItem.find(filter)
            .populate("destinationId", "destinationName state image")
            .sort({ createdAt: -1 });

        return res.json({
            success: true,
            message: "Saved items retrieved successfully",
            data: { items, total: items.length }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Save an item to the user's wishlist/favorites
 * @route   POST /api/saved-items
 * @access  Private
 */
export const createSavedItem = async (req, res, next) => {
    try {
        const { itemType, title, destinationName, destinationId, metadata, notes } = req.body;

        if (!itemType || !title) {
            res.status(400);
            throw new Error("Item type and title are required");
        }

        const existing = await SavedItem.findOne({
            userId: req.user._id,
            itemType,
            title: { $regex: new RegExp(`^${title.trim()}$`, "i") },
            destinationName: destinationName || ""
        });

        if (existing) {
            return res.status(200).json({
                success: true,
                message: "Item already saved to your wishlist",
                data: existing
            });
        }

        const item = await SavedItem.create({
            userId: req.user._id,
            itemType,
            title: title.trim(),
            destinationName: destinationName || "",
            destinationId: destinationId || null,
            metadata: metadata || {},
            notes: notes || ""
        });

        return res.status(201).json({
            success: true,
            message: "Item saved to wishlist successfully",
            data: item
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Delete a saved item
 * @route   DELETE /api/saved-items/:id
 * @access  Private
 */
export const deleteSavedItem = async (req, res, next) => {
    try {
        const item = await SavedItem.findById(req.params.id);

        if (!item) {
            res.status(404);
            throw new Error("Saved item not found");
        }

        if (item.userId.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error("Not authorized to delete this saved item");
        }

        await item.deleteOne();

        return res.json({
            success: true,
            message: "Saved item removed from wishlist",
            data: {}
        });
    } catch (error) {
        next(error);
    }
};

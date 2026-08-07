import Notification from "../models/Notification.js";

/**
 * @desc    Get user notifications
 * @route   GET /api/notifications
 * @access  Private
 */
export const getNotifications = async (req, res, next) => {
    try {
        const notifications = await Notification.find({ user: req.user._id })
            .sort({ createdAt: -1 });

        return res.json({
            success: true,
            message: "User notifications fetched successfully",
            data: notifications
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Mark a notification as read
 * @route   PUT /api/notifications/:id/read
 * @access  Private
 */
export const markAsRead = async (req, res, next) => {
    try {
        const notification = await Notification.findById(req.params.id);

        if (!notification) {
            res.status(404);
            throw new Error("Notification not found");
        }

        if (notification.user.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error("Not authorized to read this notification");
        }

        notification.isRead = true;
        await notification.save();

        return res.json({
            success: true,
            message: "Notification marked as read successfully",
            data: notification
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Create a custom notification
 * @route   POST /api/notifications
 * @access  Private
 */
export const createNotification = async (req, res, next) => {
    try {
        const { title, message, type } = req.body;
        if (!title || !message || !type) {
            res.status(400);
            throw new Error("Title, message and type are required");
        }

        const notification = await Notification.create({
            user: req.user._id,
            title,
            message,
            type
        });

        return res.status(201).json({
            success: true,
            message: "Notification logged successfully",
            data: notification
        });
    } catch (error) {
        next(error);
    }
};

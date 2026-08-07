import User from "../models/User.js";
import Trip from "../models/Trip.js";
import Destination from "../models/Destination.js";
import Expense from "../models/Expense.js";
import Review from "../models/Review.js";
import { exec } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const pythonScriptPath = path.join(__dirname, "../../python/admin_db.py");

const logAdminAction = (email, actionType, details) => {
    const cmd = `python "${pythonScriptPath}" --action insert --email "${email}" --action_type "${actionType}" --details "${details}"`;
    exec(cmd, (err, stdout, stderr) => {
        if (err) {
            console.error("Failed to insert SQLite admin audit log:", err.message);
        }
    });
};

const getAdminLogs = () => {
    return new Promise((resolve) => {
        const cmd = `python "${pythonScriptPath}" --action fetch`;
        exec(cmd, (err, stdout, stderr) => {
            if (err) {
                console.error("Failed to fetch SQLite admin audit logs:", err.message);
                return resolve([]);
            }
            try {
                const logs = JSON.parse(stdout.trim());
                resolve(logs);
            } catch (e) {
                console.error("JSON parse failure on SQLite logs output:", e.message);
                resolve([]);
            }
        });
    });
};

/**
 * @desc    Get admin metrics and aggregations analytics
 * @route   GET /api/admin/stats
 * @access  Private/Admin
 */
export const getAdminStats = async (req, res, next) => {
    try {
        const usersCount = await User.countDocuments();
        const tripsCount = await Trip.countDocuments();
        const destinationsCount = await Destination.countDocuments();
        const expensesCount = await Expense.countDocuments();
        const reviewsCount = await Review.countDocuments();

        // 1. Most Popular Destinations (Aggregation)
        const popularDestinations = await Trip.aggregate([
            {
                $group: {
                    _id: "$destinationId",
                    count: { $sum: 1 }
                }
            },
            {
                $lookup: {
                    from: "destinations",
                    localField: "_id",
                    foreignField: "_id",
                    as: "destination"
                }
            },
            { $unwind: "$destination" },
            {
                $project: {
                    _id: 0,
                    destinationName: "$destination.destinationName",
                    tripsCount: "$count"
                }
            },
            { $sort: { tripsCount: -1 } },
            { $limit: 5 }
        ]);

        // 2. Monthly Trips trends
        const monthlyTrips = await Trip.aggregate([
            {
                $group: {
                    _id: { $month: "$startDate" },
                    count: { $sum: 1 }
                }
            },
            {
                $project: {
                    _id: 0,
                    month: "$_id",
                    tripsCount: "$count"
                }
            },
            { $sort: { month: 1 } }
        ]);

        // 3. Most Active Users (Trips created)
        const activeUsers = await Trip.aggregate([
            {
                $group: {
                    _id: "$userId",
                    count: { $sum: 1 }
                }
            },
            {
                $lookup: {
                    from: "users",
                    localField: "_id",
                    foreignField: "_id",
                    as: "user"
                }
            },
            { $unwind: "$user" },
            {
                $project: {
                    _id: 0,
                    name: "$user.name",
                    email: "$user.email",
                    tripsCount: "$count"
                }
            },
            { $sort: { tripsCount: -1 } },
            { $limit: 5 }
        ]);

        // Retrieve logs from SQLite database
        const adminLogs = await getAdminLogs();

        return res.json({
            success: true,
            message: "Admin statistics aggregated successfully",
            data: {
                counts: {
                    users: usersCount,
                    trips: tripsCount,
                    destinations: destinationsCount,
                    expenses: expensesCount,
                    reviews: reviewsCount
                },
                popularDestinations,
                monthlyTrips,
                activeUsers,
                adminLogs
            }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Delete a user
 * @route   DELETE /api/admin/users/:id
 * @access  Private/Admin
 */
export const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            res.status(404);
            throw new Error("User not found");
        }

        const userEmail = user.email;
        const userName = user.name;
        await user.deleteOne();

        // Write log to Python SQLite db
        logAdminAction(req.user.email, "DELETE_USER", `Deleted user account: ${userEmail} (${userName})`);

        return res.json({ success: true, message: "User account deleted successfully" });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Delete any trip
 * @route   DELETE /api/admin/trips/:id
 * @access  Private/Admin
 */
export const deleteTrip = async (req, res, next) => {
    try {
        const trip = await Trip.findById(req.params.id);
        if (!trip) {
            res.status(404);
            throw new Error("Trip not found");
        }

        const tripTitle = trip.tripTitle;
        await trip.deleteOne();

        // Write log to Python SQLite db
        logAdminAction(req.user.email, "DELETE_TRIP", `Deleted trip: "${tripTitle}"`);

        return res.json({ success: true, message: "Trip deleted successfully" });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Delete any review
 * @route   DELETE /api/admin/reviews/:id
 * @access  Private/Admin
 */
export const deleteReview = async (req, res, next) => {
    try {
        const review = await Review.findById(req.params.id);
        if (!review) {
            res.status(404);
            throw new Error("Review not found");
        }

        const reviewComment = review.comment;
        await review.deleteOne();

        // Write log to Python SQLite db
        logAdminAction(req.user.email, "DELETE_REVIEW", `Deleted review snippet: "${reviewComment}"`);

        return res.json({ success: true, message: "Review deleted successfully" });
    } catch (error) {
        next(error);
    }
};

import Expense from "../models/Expense.js";
import Trip from "../models/Trip.js";
import Notification from "../models/Notification.js";
import mongoose from "mongoose";

// Helper function to check if the active user owns the trip associated with the expense
const checkTripOwnership = async (tripId, userId, userRole) => {
    if (userRole === "Admin") return true;
    const trip = await Trip.findById(tripId);
    if (!trip) return false;
    return trip.userId.toString() === userId.toString();
};

// Auto-trigger budget alerts if total spent > 85% of trip budget
const checkBudgetAlert = async (tripId, userId) => {
    try {
        const trip = await Trip.findById(tripId);
        if (!trip) return;

        const expenses = await Expense.find({ tripId });
        const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);

        if (totalSpent > trip.budget * 0.85) {
            const warningMsg = `Alert! Total expenditures for trip '${trip.tripTitle}' reached ₹${totalSpent.toLocaleString()} which is over 85% of your budget (₹${trip.budget.toLocaleString()}).`;
            
            const existing = await Notification.findOne({ user: userId, type: "Budget", message: warningMsg });
            if (!existing) {
                await Notification.create({
                    user: userId,
                    title: "Over-Budget Advisory Warning",
                    message: warningMsg,
                    type: "Budget"
                });
            }
        }
    } catch (err) {
        console.error("Budget checks failed:", err.message);
    }
};

/**
 * @desc    Get all expenses with categories, dates, trip filters, sorting, and pagination
 * @route   GET /api/expenses
 * @access  Private
 */
export const getExpenses = async (req, res, next) => {
    try {
        const { expenseCategory, tripId, startDate, endDate, month, sort, page = 1, limit = 10 } = req.query;

        // Build filter object
        const filterObj = {};

        if (tripId) {
            const isOwner = await checkTripOwnership(tripId, req.user._id, req.user.role);
            if (!isOwner) {
                res.status(401);
                throw new Error("Not authorized to access expenses for this trip");
            }
            filterObj.tripId = tripId;
        } else if (req.user.role !== "Admin") {
            const myTrips = await Trip.find({ userId: req.user._id }).select("_id");
            const myTripIds = myTrips.map(t => t._id);
            filterObj.tripId = { $in: myTripIds };
        }

        if (expenseCategory) {
            filterObj.expenseCategory = expenseCategory;
        }

        // Date-Range filter
        if (startDate || endDate) {
            filterObj.expenseDate = {};
            if (startDate) filterObj.expenseDate.$gte = new Date(startDate);
            if (endDate) filterObj.expenseDate.$lte = new Date(endDate);
        }

        // Month filter (format: yyyy-mm)
        if (month) {
            const start = new Date(`${month}-01T00:00:00.000Z`);
            const end = new Date(start.getFullYear(), start.getMonth() + 1, 0, 23, 59, 59, 999);
            filterObj.expenseDate = { $gte: start, $lte: end };
        }

        // Sorting mapping rules
        let sortObj = { expenseDate: -1 };
        if (sort) {
            switch (sort) {
                case "amount":
                    sortObj = { amount: 1 };
                    break;
                case "amount_desc":
                    sortObj = { amount: -1 };
                    break;
                case "latest":
                    sortObj = { expenseDate: -1 };
                    break;
                case "oldest":
                    sortObj = { expenseDate: 1 };
                    break;
                default:
                    sortObj = { expenseDate: -1 };
            }
        }

        // Pagination mechanics
        const pageNum = parseInt(page);
        const limitNum = parseInt(limit);
        const skipNum = (pageNum - 1) * limitNum;

        // Execute query
        const total = await Expense.countDocuments(filterObj);
        const expenses = await Expense.find(filterObj)
            .populate("tripId", "tripTitle budget destinationId")
            .sort(sortObj)
            .skip(skipNum)
            .limit(limitNum);

        return res.json({
            success: true,
            message: "Expenses list retrieved successfully",
            data: {
                total,
                page: pageNum,
                limit: limitNum,
                pages: Math.ceil(total / limitNum),
                expenses
            }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get single expense details
 * @route   GET /api/expenses/:id
 * @access  Private
 */
export const getExpenseById = async (req, res, next) => {
    try {
        const expense = await Expense.findById(req.params.id);

        if (!expense) {
            res.status(404);
            throw new Error("Expense record not found");
        }

        const isOwner = await checkTripOwnership(expense.tripId, req.user._id, req.user.role);
        if (!isOwner) {
            res.status(401);
            throw new Error("Not authorized to view this expense record");
        }

        return res.json({
            success: true,
            message: "Expense details retrieved successfully",
            data: expense
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Create a new expense
 * @route   POST /api/expenses
 * @access  Private
 */
export const createExpense = async (req, res, next) => {
    const rawCategory = req.body.expenseCategory || req.body.category;
    const rawTitle = req.body.expenseTitle || req.body.title || req.body.notes;
    const { tripId, amount, currency, expenseDate, paymentMethod, receiptPhoto, notes } = req.body;

    try {
        if (!rawCategory || !String(rawCategory).trim()) {
            res.status(400);
            throw new Error("Valid expense category is required");
        }

        let cat = String(rawCategory).trim();
        cat = cat.charAt(0).toUpperCase() + cat.slice(1);
        if (cat.toLowerCase() === "flights") cat = "Flight";

        const title = (rawTitle && String(rawTitle).trim()) ? String(rawTitle).trim() : `${cat} Expense`;

        const isOwner = await checkTripOwnership(tripId, req.user._id, req.user.role);
        if (!isOwner) {
            res.status(401);
            throw new Error("Not authorized to add expenses to this trip");
        }

        const expense = await Expense.create({
            tripId,
            expenseCategory: cat,
            expenseTitle: title,
            amount: parseFloat(amount),
            currency: currency || "INR",
            expenseDate: expenseDate || new Date(),
            paymentMethod: paymentMethod || "Cash",
            receiptPhoto: receiptPhoto || "",
            notes: notes || ""
        });

        // Trigger budget alarm verification
        await checkBudgetAlert(tripId, req.user._id);

        return res.status(201).json({
            success: true,
            message: "Expense created successfully",
            data: expense
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Update an expense
 * @route   PUT /api/expenses/:id
 * @access  Private
 */
export const updateExpense = async (req, res, next) => {
    try {
        const expense = await Expense.findById(req.params.id);

        if (!expense) {
            res.status(404);
            throw new Error("Expense record not found");
        }

        const isOriginalOwner = await checkTripOwnership(expense.tripId, req.user._id, req.user.role);
        if (!isOriginalOwner) {
            res.status(401);
            throw new Error("Not authorized to update this expense record");
        }

        if (req.body.tripId && req.body.tripId !== expense.tripId.toString()) {
            const isNewOwner = await checkTripOwnership(req.body.tripId, req.user._id, req.user.role);
            if (!isNewOwner) {
                res.status(401);
                throw new Error("Not authorized to transfer expense to the new target trip");
            }
        }

        const rawCat = req.body.expenseCategory || req.body.category;
        const rawTitle = req.body.expenseTitle || req.body.title;

        if (rawCat) {
            let cat = String(rawCat).trim();
            cat = cat.charAt(0).toUpperCase() + cat.slice(1);
            if (cat.toLowerCase() === "flights") cat = "Flight";
            expense.expenseCategory = cat;
        }

        if (rawTitle) {
            expense.expenseTitle = String(rawTitle).trim();
        }

        const fields = ["tripId", "amount", "currency", "expenseDate", "paymentMethod", "receiptPhoto", "notes"];
        fields.forEach(field => {
            if (req.body[field] !== undefined) {
                if (field === "amount") {
                    expense[field] = parseFloat(req.body[field]);
                } else {
                    expense[field] = req.body[field];
                }
            }
        });

        const updatedExpense = await expense.save();
        await checkBudgetAlert(updatedExpense.tripId, req.user._id);

        return res.json({
            success: true,
            message: "Expense updated successfully",
            data: updatedExpense
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Delete an expense
 * @route   DELETE /api/expenses/:id
 * @access  Private
 */
export const deleteExpense = async (req, res, next) => {
    try {
        const expense = await Expense.findById(req.params.id);

        if (!expense) {
            res.status(404);
            throw new Error("Expense record not found");
        }

        const isOwner = await checkTripOwnership(expense.tripId, req.user._id, req.user.role);
        if (!isOwner) {
            res.status(401);
            throw new Error("Not authorized to delete this expense record");
        }

        await expense.deleteOne();

        return res.json({
            success: true,
            message: "Expense deleted successfully",
            data: {}
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get total expenses per trip (Aggregation 1)
 * @route   GET /api/expenses/stats/total-per-trip
 * @access  Private
 */
export const getTotalExpensesPerTrip = async (req, res, next) => {
    try {
        const matchObj = {};
        if (req.user.role !== "Admin") {
            const myTrips = await Trip.find({ userId: req.user._id }).select("_id");
            const myTripIds = myTrips.map(t => t._id);
            matchObj.tripId = { $in: myTripIds };
        }

        const stats = await Expense.aggregate([
            { $match: matchObj },
            {
                $group: {
                    _id: "$tripId",
                    expensesCount: { $sum: 1 },
                    totalExpenses: { $sum: "$amount" }
                }
            },
            {
                $lookup: {
                    from: "trips",
                    localField: "_id",
                    foreignField: "_id",
                    as: "tripDetails"
                }
            },
            { $unwind: "$tripDetails" },
            {
                $project: {
                    _id: 0,
                    tripId: "$_id",
                    tripTitle: "$tripDetails.tripTitle",
                    allocatedBudget: "$tripDetails.budget",
                    expensesCount: 1,
                    totalExpenses: 1,
                    remainingBudget: { $subtract: ["$tripDetails.budget", "$totalExpenses"] }
                }
            },
            { $sort: { totalExpenses: -1 } }
        ]);

        return res.json({
            success: true,
            message: "Total expenses per trip aggregated successfully",
            data: stats
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get category-wise expenses (Aggregation 5)
 * @route   GET /api/expenses/stats/category-wise
 * @access  Private
 */
export const getCategoryWiseExpenses = async (req, res, next) => {
    try {
        const { tripId } = req.query;
        const matchObj = {};

        if (tripId) {
            const isOwner = await checkTripOwnership(tripId, req.user._id, req.user.role);
            if (!isOwner) {
                res.status(401);
                throw new Error("Not authorized to access data for this trip");
            }
            matchObj.tripId = new mongoose.Types.ObjectId(tripId);
        } else if (req.user.role !== "Admin") {
            const myTrips = await Trip.find({ userId: req.user._id }).select("_id");
            const myTripIds = myTrips.map(t => new mongoose.Types.ObjectId(t._id));
            matchObj.tripId = { $in: myTripIds };
        }

        const stats = await Expense.aggregate([
            { $match: matchObj },
            {
                $group: {
                    _id: "$expenseCategory",
                    count: { $sum: 1 },
                    totalAmount: { $sum: "$amount" },
                    averageAmount: { $avg: "$amount" }
                }
            },
            {
                $project: {
                    _id: 0,
                    category: "$_id",
                    count: 1,
                    totalAmount: 1,
                    averageAmount: { $round: ["$averageAmount", 2] }
                }
            },
            { $sort: { totalAmount: -1 } }
        ]);

        return res.json({
            success: true,
            message: "Category-wise expenses aggregated successfully",
            data: stats
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get monthly expenses statistics (Aggregation)
 * @route   GET /api/expenses/stats/monthly
 * @access  Private
 */
export const getMonthlyExpensesStats = async (req, res, next) => {
    try {
        const matchObj = {};
        if (req.user.role !== "Admin") {
            const myTrips = await Trip.find({ userId: req.user._id }).select("_id");
            const myTripIds = myTrips.map(t => t._id);
            matchObj.tripId = { $in: myTripIds };
        }

        const stats = await Expense.aggregate([
            { $match: matchObj },
            {
                $group: {
                    _id: {
                        year: { $year: "$expenseDate" },
                        month: { $month: "$expenseDate" }
                    },
                    totalAmount: { $sum: "$amount" },
                    count: { $sum: 1 }
                }
            },
            {
                $project: {
                    _id: 0,
                    year: "$_id.year",
                    month: "$_id.month",
                    totalAmount: 1,
                    count: 1
                }
            },
            { $sort: { year: -1, month: -1 } }
        ]);

        return res.json({
            success: true,
            message: "Monthly expenses stats compiled successfully",
            data: stats
        });
    } catch (error) {
        next(error);
    }
};

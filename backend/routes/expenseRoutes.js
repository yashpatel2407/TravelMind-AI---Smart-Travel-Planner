import express from "express";
import { check } from "express-validator";
import {
    getExpenses,
    getExpenseById,
    createExpense,
    updateExpense,
    deleteExpense,
    getTotalExpensesPerTrip,
    getCategoryWiseExpenses,
    getMonthlyExpensesStats
} from "../controllers/expenseController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validationResult } from "express-validator";

const router = express.Router();

const validateRequest = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: errors.array().map(err => err.msg).join(", "),
            data: {}
        });
    }
    next();
};

// Aggregation Stats Routes (Protected)
router.get("/stats/total-per-trip", protect, getTotalExpensesPerTrip);
router.get("/stats/category-wise", protect, getCategoryWiseExpenses);
router.get("/stats/monthly", protect, getMonthlyExpensesStats);

// Base CRUD mapping
router.route("/")
    .get(protect, getExpenses)
    .post(
        [
            check("tripId", "Valid Trip ID is required").isMongoId(),
            check("expenseCategory", "Valid expense category is required").isIn(["Food", "Hotel", "Transport", "Shopping", "Entertainment", "Other"]),
            check("expenseTitle", "Expense title is required").notEmpty(),
            check("amount", "Amount must be a positive number").isFloat({ min: 0 }),
            check("expenseDate", "Expense date is required").isISO8601().toDate(),
            check("paymentMethod", "Payment method is required").notEmpty()
        ],
        validateRequest,
        protect,
        createExpense
    );

router.route("/:id")
    .get(protect, getExpenseById)
    .put(
        [
            check("amount", "Amount must be a positive number").optional().isFloat({ min: 0 }),
            check("expenseDate", "Expense date is required").optional().isISO8601().toDate()
        ],
        validateRequest,
        protect,
        updateExpense
    )
    .delete(protect, deleteExpense);

export default router;

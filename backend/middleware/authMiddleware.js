import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Protect middleware: Verifies JWT token and binds user object to request
export const protect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        try {
            token = req.headers.authorization.split(" ")[1];

            // Decode and verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Fetch user, excluding password field
            req.user = await User.findById(decoded.id).select("-password");

            if (!req.user) {
                return res.status(401).json({
                    success: false,
                    message: "User not found with this token"
                });
            }

            next();
        } catch (error) {
            console.error("JWT protect verification error:", error.message);
            return res.status(401).json({
                success: false,
                message: "Not authorized, token validation failed"
            });
        }
    }

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Not authorized, no bearer token provided"
        });
    }
};

// Admin middleware: Limits access to user accounts having Admin role
export const admin = (req, res, next) => {
    if (req.user && req.user.role === "Admin") {
        next();
    } else {
        return res.status(403).json({
            success: false,
            message: "Access denied: Admins permissions only"
        });
    }
};

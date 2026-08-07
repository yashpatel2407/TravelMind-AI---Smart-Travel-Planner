import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import { OAuth2Client } from "google-auth-library";
import axios from "axios";

const googleClient = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID || "1004891981832-p38em9l7ciqut26ubdcue4v8mn1o100l.apps.googleusercontent.com"
);

/**
 * Verify Google ID Token with official google-auth-library or tokeninfo API
 */
const verifyGoogleToken = async (credential) => {
    if (!credential || typeof credential !== "string") {
        throw new Error("Google credential token is missing or invalid");
    }

    // Try verifying with google-auth-library first
    try {
        const ticket = await googleClient.verifyIdToken({
            idToken: credential
        });
        const payload = ticket.getPayload();
        if (payload && payload.email) {
            return {
                googleId: payload.sub,
                email: payload.email,
                name: payload.name || payload.given_name || "Google User",
                picture: payload.picture || ""
            };
        }
    } catch (err) {
        console.warn("[verifyGoogleToken] OAuth2Client verification notice:", err.message);
    }

    // Fallback verification using official Google tokeninfo API endpoint
    try {
        const response = await axios.get(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`);
        const data = response.data;
        if (data && data.email && data.sub) {
            return {
                googleId: data.sub,
                email: data.email,
                name: data.name || data.given_name || "Google User",
                picture: data.picture || ""
            };
        }
    } catch (err) {
        console.error("[verifyGoogleToken] Tokeninfo API verification failed:", err.message);
    }

    throw new Error("Google authentication failed: Invalid or unverified Google token.");
};


/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
export const registerUser = async (req, res, next) => {
    const { name, email, password, phone } = req.body;

    try {
        if (!name || !email || !password) {
            res.status(400);
            throw new Error("Please fill in all required fields (Name, Email, Password)");
        }

        const normalizedEmail = email.toLowerCase().trim();

        // Phone number digits validation
        let cleanPhone = "";
        if (phone) {
            cleanPhone = String(phone).replace(/\D/g, "").slice(0, 10);
        }

        // Check if user already exists
        const userExists = await User.findOne({ email: normalizedEmail });
        if (userExists) {
            res.status(400);
            throw new Error("User with this email already exists. Please log in instead.");
        }

        // Create new user
        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password,
            phone: cleanPhone
        });

        if (user) {
            return res.status(201).json({
                success: true,
                message: "User registered successfully",
                data: {
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    phone: user.phone,
                    role: user.role,
                    profileImage: user.profileImage,
                    token: generateToken(user._id)
                }
            });
        } else {
            res.status(400);
            throw new Error("Invalid user data provided");
        }
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Authenticate user & get token
 * @route   POST /api/auth/login
 * @access  Public
 */
export const loginUser = async (req, res, next) => {
    const { email, password } = req.body;

    try {
        if (!email || !password) {
            res.status(400);
            throw new Error("Please provide email and password");
        }

        const normalizedEmail = email.toLowerCase().trim();
        const user = await User.findOne({ email: normalizedEmail });

        if (!user) {
            res.status(404);
            throw new Error("User with this email does not exist. Please register first.");
        }

        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            res.status(401);
            throw new Error("Invalid password. Please check your credentials.");
        }

        return res.json({
            success: true,
            message: "Authentication successful",
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                profileImage: user.profileImage,
                token: generateToken(user._id)
            }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get user profile details
 * @route   GET /api/auth/profile
 * @access  Private
 */
export const getUserProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            return res.json({
                success: true,
                message: "User profile fetched successfully",
                data: {
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    phone: user.phone,
                    role: user.role,
                    profileImage: user.profileImage
                }
            });
        } else {
            res.status(404);
            throw new Error("User record not found");
        }
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Update user profile details
 * @route   PUT /api/auth/profile
 * @access  Private
 */
export const updateUserProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            user.name = req.body.name || user.name;
            if (req.body.phone !== undefined) {
                user.phone = String(req.body.phone).replace(/\D/g, "").slice(0, 10);
            }
            user.profileImage = req.body.profileImage || user.profileImage;

            // Handle email update safely
            if (req.body.email && req.body.email.toLowerCase().trim() !== user.email.toLowerCase()) {
                const emailExists = await User.findOne({ email: req.body.email.toLowerCase().trim() });
                if (emailExists) {
                    res.status(400);
                    throw new Error("Email is already registered by another account");
                }
                user.email = req.body.email.toLowerCase().trim();
            }

            const updatedUser = await user.save();

            return res.json({
                success: true,
                message: "User profile updated successfully",
                data: {
                    _id: updatedUser._id,
                    name: updatedUser.name,
                    email: updatedUser.email,
                    phone: updatedUser.phone,
                    role: updatedUser.role,
                    profileImage: updatedUser.profileImage
                }
            });
        } else {
            res.status(404);
            throw new Error("User record not found");
        }
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Change user password
 * @route   PUT /api/auth/change-password
 * @access  Private
 */
export const changeUserPassword = async (req, res, next) => {
    const { currentPassword, newPassword } = req.body;

    try {
        if (!currentPassword || !newPassword) {
            res.status(400);
            throw new Error("Please fill both current and new password fields");
        }

        const user = await User.findById(req.user._id);

        if (user && (await user.matchPassword(currentPassword))) {
            user.password = newPassword;
            await user.save();

            return res.json({
                success: true,
                message: "Password changed successfully",
                data: {}
            });
        } else {
            res.status(401);
            throw new Error("Invalid current password");
        }
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Delete user account
 * @route   DELETE /api/auth/profile
 * @access  Private
 */
export const deleteUserProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            res.status(404);
            throw new Error("User not found");
        }

        await user.deleteOne();

        return res.json({
            success: true,
            message: "User account deleted successfully",
            data: {}
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Authenticate user via official Google OAuth credential token
 * @route   POST /api/auth/google-login
 * @access  Public
 */
export const googleLogin = async (req, res, next) => {
    const { credential } = req.body;

    try {
        if (!credential) {
            res.status(400);
            throw new Error("Google credential token is required");
        }

        // 1. Verify token with Google's official API/library
        const verifiedPayload = await verifyGoogleToken(credential);
        const { googleId, email, name, picture } = verifiedPayload;

        const normalizedEmail = email.toLowerCase().trim();

        // 2. Check if user already exists in MongoDB by googleId or email
        let user = await User.findOne({
            $or: [{ googleId }, { email: normalizedEmail }]
        });

        if (user) {
            // Update existing user details if missing
            let updated = false;
            if (!user.googleId) {
                user.googleId = googleId;
                updated = true;
            }
            if (picture && (!user.profileImage || user.profileImage.includes("default"))) {
                user.profileImage = picture;
                updated = true;
            }
            if (updated) {
                await user.save();
            }
        } else {
            // Create new MongoDB user
            user = await User.create({
                googleId,
                name: name || "Google User",
                email: normalizedEmail,
                profileImage: picture || "",
                provider: "google",
                phone: ""
            });
        }

        // 3. Generate JWT and respond securely
        const token = generateToken(user._id);

        return res.json({
            success: true,
            message: "Google authentication successful",
            data: {
                _id: user._id,
                googleId: user.googleId || googleId,
                name: user.name,
                email: user.email,
                phone: user.phone || "",
                role: user.role,
                profileImage: user.profileImage || picture || "",
                provider: user.provider || "google",
                token
            }
        });
    } catch (error) {
        if (res.statusCode === 200) {
            res.status(401);
        }
        next(error);
    }
};

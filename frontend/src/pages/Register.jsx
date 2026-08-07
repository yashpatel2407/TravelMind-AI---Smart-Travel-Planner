import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Register = () => {
    const { register, googleLogin, error, setError, user } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: ""
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [validationError, setValidationError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        const initializeGoogleSignIn = () => {
            if (window.google) {
                try {
                    window.google.accounts.id.initialize({
                        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID || "1004891981832-p38em9l7ciqut26ubdcue4v8mn1o100l.apps.googleusercontent.com",
                        callback: handleGoogleCallback,
                        auto_select: false
                    });
                    const btnContainer = document.getElementById("google-signup-btn");
                    if (btnContainer) {
                        btnContainer.innerHTML = "";
                        window.google.accounts.id.renderButton(
                            btnContainer,
                            {
                                theme: "outline",
                                size: "large",
                                width: "380",
                                text: "signup_with",
                                shape: "rectangular",
                                logo_alignment: "left"
                            }
                        );
                    }
                } catch (e) {
                    console.warn("[Register] Google sign in button render notice:", e.message);
                }
            }
        };

        if (window.google) {
            initializeGoogleSignIn();
        } else {
            const timer = setInterval(() => {
                if (window.google) {
                    initializeGoogleSignIn();
                    clearInterval(timer);
                }
            }, 300);
            return () => clearInterval(timer);
        }
    }, []);

    const handlePostRegistrationRedirect = () => {
        const pendingStr = localStorage.getItem("pendingTripState");
        if (pendingStr) {
            try {
                const pendingState = JSON.parse(pendingStr);
                localStorage.removeItem("pendingTripState");
                navigate("/planner", { state: pendingState, replace: true });
                return;
            } catch (e) {
                console.warn("[Register] Could not parse pendingTripState:", e);
            }
        }
        navigate("/dashboard", { replace: true });
    };

    const handleGoogleCallback = async (response) => {
        setError(null);
        setValidationError("");
        setIsSubmitting(true);
        try {
            if (!response || !response.credential) {
                throw new Error("No Google credential returned from authorization popup.");
            }
            await googleLogin(response.credential);
            handlePostRegistrationRedirect();
        } catch (err) {
            console.error("Google registration failed:", err.message);
            setValidationError(err.message || "Google authentication failed. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    useEffect(() => {
        setError(null);
    }, [setError]);

    useEffect(() => {
        if (user) {
            handlePostRegistrationRedirect();
        }
    }, [user, navigate]);

    // Handle input change with digit-only restriction for Phone Number
    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === "phone") {
            // Strictly allow ONLY numeric digits (0-9) and limit to 10 digits
            const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
            setFormData({ ...formData, phone: digitsOnly });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setValidationError("");
        setError(null);

        const { name, email, phone, password, confirmPassword } = formData;

        if (!name.trim() || !email.trim() || !password || !confirmPassword) {
            setValidationError("All fields (except Phone) are required");
            return;
        }

        const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        if (!emailRegex.test(email)) {
            setValidationError("Please enter a valid email address");
            return;
        }

        if (phone && phone.length < 10) {
            setValidationError("Mobile number must contain exactly 10 digits");
            return;
        }

        if (password.length < 6) {
            setValidationError("Password must be at least 6 characters long");
            return;
        }

        if (password !== confirmPassword) {
            setValidationError("Passwords do not match");
            return;
        }

        setIsSubmitting(true);
        try {
            await register(name, email, password, phone);
            handlePostRegistrationRedirect();
        } catch (err) {
            console.error("Registration form error:", err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 flex items-center justify-center px-4 py-12">
            <div className="max-w-md w-full space-y-6">
                <div className="text-center space-y-2">
                    <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white text-xl font-black mx-auto shadow-md shadow-blue-500/20">
                        ✈️
                    </div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                        Create Your Account
                    </h2>
                    <p className="text-xs text-slate-500 font-semibold">
                        Sign up to begin planning smart travel itineraries
                    </p>
                </div>

                <div className="app-card p-8 space-y-4">
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        
                        {(error || validationError) && (
                            <div className="bg-rose-50 border border-rose-100 text-rose-600 p-3.5 rounded-xl text-xs font-bold">
                                {validationError || error}
                            </div>
                        )}

                        <div>
                            <label htmlFor="name" className="block text-[10px] font-black text-slate-400 uppercase mb-1.5">
                                Full Name
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                                placeholder="Yash Patel"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-[10px] font-black text-slate-400 uppercase mb-1.5">
                                Email Address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                                placeholder="name@domain.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="phone" className="block text-[10px] font-black text-slate-400 uppercase mb-1.5">
                                Mobile Number (Digits Only)
                            </label>
                            <input
                                id="phone"
                                name="phone"
                                type="text"
                                inputMode="numeric"
                                pattern="[0-9]*"
                                maxLength={10}
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold tracking-wider"
                                placeholder="8733986613"
                            />
                            <span className="text-[9px] text-slate-400 font-semibold mt-1 block">
                                Enter 10 numeric digits only (0-9)
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label htmlFor="password" className="block text-[10px] font-black text-slate-400 uppercase mb-1.5">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                                    placeholder="••••••"
                                />
                            </div>
                            <div>
                                <label htmlFor="confirmPassword" className="block text-[10px] font-black text-slate-400 uppercase mb-1.5">
                                    Confirm Pass
                                </label>
                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                                    placeholder="••••••"
                                />
                            </div>
                        </div>

                        <div className="flex items-center">
                            <input
                                id="showPassword"
                                type="checkbox"
                                checked={showPassword}
                                onChange={(e) => setShowPassword(e.target.checked)}
                                className="w-4 h-4 rounded border-slate-300 text-blue-600 cursor-pointer"
                            />
                            <label htmlFor="showPassword" className="ml-2 text-xs font-semibold text-slate-600 cursor-pointer select-none">
                                Show Passwords
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="btn-primary w-full !py-3 text-xs"
                        >
                            {isSubmitting ? "Creating Account..." : "Create Account →"}
                        </button>
                    </form>

                    <div className="relative flex items-center justify-center my-4">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-100"></div>
                        </div>
                        <span className="relative px-3 bg-white text-[9px] font-black text-slate-400 uppercase">Or Register with</span>
                    </div>

                    <div className="w-full flex justify-center">
                        <div id="google-signup-btn" className="w-full min-h-[44px] flex justify-center"></div>
                    </div>

                    <div className="text-center text-xs text-slate-500 font-semibold pt-2">
                        Already have an account?{" "}
                        <Link to="/login" className="font-extrabold text-blue-600 hover:underline">
                            Sign in
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;

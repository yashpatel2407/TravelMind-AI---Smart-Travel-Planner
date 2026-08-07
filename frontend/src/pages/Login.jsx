import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Login = () => {
    const { login, googleLogin, error, setError, user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [validationError, setValidationError] = useState("");
    const [sessionExpiredMsg, setSessionExpiredMsg] = useState("");

    useEffect(() => {
        const initializeGoogleSignIn = () => {
            if (window.google) {
                try {
                    window.google.accounts.id.initialize({
                        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID || "1004891981832-p38em9l7ciqut26ubdcue4v8mn1o100l.apps.googleusercontent.com",
                        callback: handleGoogleCallback,
                        auto_select: false
                    });
                    const btnContainer = document.getElementById("google-signin-btn");
                    if (btnContainer) {
                        btnContainer.innerHTML = "";
                        window.google.accounts.id.renderButton(
                            btnContainer,
                            {
                                theme: "outline",
                                size: "large",
                                width: "380",
                                text: "signin_with",
                                shape: "rectangular",
                                logo_alignment: "left"
                            }
                        );
                    }
                } catch (e) {
                    console.warn("[Login] Google sign in button render notice:", e.message);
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

    const handlePostLoginRedirect = () => {
        const pendingStr = localStorage.getItem("pendingTripState");
        if (pendingStr) {
            try {
                const pendingState = JSON.parse(pendingStr);
                localStorage.removeItem("pendingTripState");
                navigate("/planner", { state: pendingState, replace: true });
                return;
            } catch (e) {
                console.warn("[Login] Could not parse pendingTripState:", e);
            }
        }

        const fromPath = location.state?.from?.pathname;
        const fromState = location.state?.from?.state;
        if (fromPath) {
            navigate(fromPath, { state: fromState, replace: true });
            return;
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
            handlePostLoginRedirect();
        } catch (err) {
            console.error("Google login failed:", err.message);
            setValidationError(err.message || "Google authentication failed. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    useEffect(() => {
        setError(null);
        const queryParams = new URLSearchParams(location.search);
        if (queryParams.get("session_expired") === "true") {
            setSessionExpiredMsg("Your session has expired. Please sign in again.");
        }
    }, [setError, location]);

    useEffect(() => {
        if (user) {
            handlePostLoginRedirect();
        }
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setValidationError("");
        setSessionExpiredMsg("");
        setError(null);

        if (!email.trim() || !password) {
            setValidationError("All fields are required");
            return;
        }

        const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        if (!emailRegex.test(email)) {
            setValidationError("Please enter a valid email address");
            return;
        }

        setIsSubmitting(true);
        try {
            await login(email, password);
            if (rememberMe) {
                localStorage.setItem("remembered_email", email);
            } else {
                localStorage.removeItem("remembered_email");
            }
            handlePostLoginRedirect();
        } catch (err) {
            console.error("Login form error:", err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    useEffect(() => {
        const savedEmail = localStorage.getItem("remembered_email");
        if (savedEmail) {
            setEmail(savedEmail);
            setRememberMe(true);
        }
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 flex items-center justify-center px-4 py-12">
            <div className="max-w-md w-full space-y-6">
                <div className="text-center space-y-2">
                    <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white text-xl font-black mx-auto shadow-md shadow-blue-500/20">
                        ✈️
                    </div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                        Sign In to TravelMind AI
                    </h2>
                    <p className="text-xs text-slate-500 font-semibold">
                        Enter your account credentials to access your dashboard
                    </p>
                </div>

                <div className="app-card p-8 space-y-5">
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        
                        {(error || validationError) && (
                            <div className="bg-rose-50 border border-rose-100 text-rose-600 p-3.5 rounded-xl text-xs font-bold">
                                {validationError || error}
                            </div>
                        )}

                        {sessionExpiredMsg && (
                            <div className="bg-amber-50 border border-amber-100 text-amber-600 p-3.5 rounded-xl text-xs font-bold">
                                {sessionExpiredMsg}
                            </div>
                        )}

                        <div>
                            <label htmlFor="email" className="block text-[10px] font-black text-slate-400 uppercase mb-1.5">
                                Email Address
                            </label>
                            <input
                                id="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                                placeholder="name@domain.com"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-1.5">
                                <label htmlFor="password" className="block text-[10px] font-black text-slate-400 uppercase">
                                    Password
                                </label>
                                <Link to="/forgot-password" className="text-xs font-bold text-blue-600 hover:underline">
                                    Forgot?
                                </Link>
                            </div>
                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold pr-14"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-400 hover:text-slate-600"
                                >
                                    {showPassword ? "HIDE" : "SHOW"}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <input
                                id="rememberMe"
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="w-4 h-4 rounded border-slate-300 text-blue-600 cursor-pointer"
                            />
                            <label htmlFor="rememberMe" className="ml-2 text-xs font-semibold text-slate-600 cursor-pointer select-none">
                                Remember Me
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="btn-primary w-full !py-3 text-xs"
                        >
                            {isSubmitting ? "Signing in..." : "Sign In →"}
                        </button>
                    </form>

                    <div className="relative flex items-center justify-center my-4">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-100"></div>
                        </div>
                        <span className="relative px-3 bg-white text-[9px] font-black text-slate-400 uppercase">Or Sign In with</span>
                    </div>

                    <div className="w-full flex justify-center">
                        <div id="google-signin-btn" className="w-full min-h-[44px] flex justify-center"></div>
                    </div>

                    <div className="text-center text-xs text-slate-500 font-semibold pt-2">
                        New to TravelMind AI?{" "}
                        <Link to="/register" className="font-extrabold text-blue-600 hover:underline">
                            Create Account
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;

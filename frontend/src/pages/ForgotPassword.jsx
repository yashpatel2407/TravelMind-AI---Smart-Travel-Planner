import React, { useState } from "react";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email.trim()) {
            setIsSubmitted(true);
        }
    };

    return (
        <div class="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 relative overflow-hidden py-12">
            <div class="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl"></div>

            <div class="max-w-md w-full space-y-8 relative z-10">
                <div class="text-center">
                    <h2 class="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                        Reset Password
                    </h2>
                    <p class="mt-2 text-sm text-slate-500 dark:text-slate-400 font-semibold">
                        Enter your email address to recover your password details
                    </p>
                </div>

                <div class="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 rounded-3xl p-8 shadow-xl">
                    {!isSubmitted ? (
                        <form class="space-y-6" onSubmit={handleSubmit}>
                            {/* Email Input */}
                            <div>
                                <label htmlFor="email" class="block text-sm font-semibold text-slate-700 dark:text-slate-350 mb-2">
                                    Email Address
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    class="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm font-semibold"
                                    placeholder="name@domain.com"
                                />
                            </div>

                            {/* Submit */}
                            <div>
                                <button
                                    type="submit"
                                    class="w-full py-3.5 bg-blue-600 hover:bg-blue-750 text-white font-extrabold rounded-xl shadow-lg shadow-blue-500/15 active:scale-[0.98] transition-all text-sm"
                                >
                                    Send Reset Link (Simulated)
                                </button>
                            </div>
                        </form>
                    ) : (
                        <div class="text-center space-y-6">
                            <div class="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center text-3xl mx-auto">
                                📩
                            </div>
                            <div class="space-y-2">
                                <h3 class="text-lg font-black text-slate-900 dark:text-white">Check your Inbox</h3>
                                <p class="text-sm text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
                                    We have simulated sending a password recovery link to <span class="text-slate-800 dark:text-slate-200 font-extrabold">{email}</span>.
                                </p>
                            </div>
                        </div>
                    )}

                    <div class="mt-6 text-center text-sm text-slate-550 dark:text-slate-400 font-semibold">
                        Back to{" "}
                        <Link to="/login" class="font-extrabold text-blue-600 dark:text-blue-400 hover:text-blue-750 transition-colors">
                            Sign In
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
//

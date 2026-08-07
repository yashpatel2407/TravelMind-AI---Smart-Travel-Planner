import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../services/authService";

const ChangePassword = () => {
    const navigate = useNavigate();

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState({ text: "", type: "" });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ text: "", type: "" });

        if (!currentPassword || !newPassword || !confirmPassword) {
            setMessage({ text: "All password fields are required", type: "error" });
            return;
        }

        if (newPassword.length < 6) {
            setMessage({ text: "New password must be at least 6 characters long", type: "error" });
            return;
        }

        if (newPassword !== confirmPassword) {
            setMessage({ text: "Confirm password does not match new password", type: "error" });
            return;
        }

        setIsSubmitting(true);
        try {
            const res = await authService.changePassword(currentPassword, newPassword);
            if (res.success) {
                setMessage({ text: "Password updated successfully!", type: "success" });
                setCurrentPassword("");
                setNewPassword("");
                setConfirmPassword("");
                setTimeout(() => {
                    navigate("/profile");
                }, 1500);
            }
        } catch (error) {
            console.error("Change password submit error:", error.message);
            const errMsg = error.response?.data?.message || "Failed to change password. Make sure current password is valid.";
            setMessage({ text: errMsg, type: "error" });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 pb-12">
            <main className="app-container py-8 space-y-6 max-w-xl">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Change Account Password</h1>
                    <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">
                        Update your authentication password to maintain account security
                    </p>
                </div>

                <div className="app-card p-6 sm:p-8">
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        
                        {message.text && (
                            <div className={`p-4 rounded-xl text-xs font-bold border ${
                                message.type === "success"
                                    ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                                    : "bg-rose-50 border-rose-200 text-rose-700"
                            }`}>
                                {message.text}
                            </div>
                        )}

                        <div>
                            <label htmlFor="currentPassword" className="block text-[10px] font-black text-slate-400 uppercase mb-1.5">
                                Current Password
                            </label>
                            <input
                                id="currentPassword"
                                type="password"
                                required
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                                placeholder="••••••••"
                            />
                        </div>

                        <div>
                            <label htmlFor="newPassword" className="block text-[10px] font-black text-slate-400 uppercase mb-1.5">
                                New Password
                            </label>
                            <input
                                id="newPassword"
                                type="password"
                                required
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                                placeholder="••••••••"
                            />
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-[10px] font-black text-slate-400 uppercase mb-1.5">
                                Confirm New Password
                            </label>
                            <input
                                id="confirmPassword"
                                type="password"
                                required
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                                placeholder="••••••••"
                            />
                        </div>

                        <div className="pt-4 border-t border-slate-100">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="btn-primary w-full !py-2.5 text-xs"
                            >
                                {isSubmitting ? "Changing password..." : "Change Password"}
                            </button>
                        </div>

                    </form>
                </div>
            </main>
        </div>
    );
};

export default ChangePassword;

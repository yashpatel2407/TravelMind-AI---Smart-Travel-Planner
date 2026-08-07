import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import authService from "../services/authService";

const EditProfile = () => {
    const { user, updateProfile } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState(user?.name || "");
    const [phone, setPhone] = useState(user?.phone || "");
    const [profileImage, setProfileImage] = useState(user?.profileImage || "");

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [message, setMessage] = useState({ text: "", type: "" });

    const handlePhoneChange = (e) => {
        // Strictly allow ONLY numeric digits (0-9) and limit to 10 digits
        const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 10);
        setPhone(digitsOnly);
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const allowedFormats = ["image/jpeg", "image/png", "image/jpg"];
        if (!allowedFormats.includes(file.type)) {
            setMessage({ text: "Only .jpg, .jpeg, and .png images allowed!", type: "error" });
            return;
        }

        const formData = new FormData();
        formData.append("image", file);

        setIsUploading(true);
        setMessage({ text: "", type: "" });

        try {
            const res = await authService.uploadImage(formData);
            if (res.success && res.data.filePath) {
                setProfileImage(res.data.filePath);
                setMessage({ text: "Profile photo uploaded. Click Save Changes.", type: "success" });
            }
        } catch (error) {
            console.error("Image upload failed:", error.message);
            const errMsg = error.response?.data?.message || "Failed to upload image.";
            setMessage({ text: errMsg, type: "error" });
        } finally {
            setIsUploading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ text: "", type: "" });

        if (!name.trim()) {
            setMessage({ text: "Full Name is required", type: "error" });
            return;
        }

        if (phone && phone.length < 10) {
            setMessage({ text: "Mobile number must contain exactly 10 digits", type: "error" });
            return;
        }

        setIsSubmitting(true);
        try {
            await updateProfile({ name, phone, profileImage });
            setMessage({ text: "Account settings updated successfully!", type: "success" });
            setTimeout(() => {
                navigate("/profile");
            }, 1500);
        } catch (error) {
            console.error("Profile edit submit error:", error.message);
            const errMsg = error.response?.data?.message || "Failed to update profile settings";
            setMessage({ text: errMsg, type: "error" });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 pb-12">
            <main className="app-container py-8 space-y-6 max-w-2xl">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Edit Profile Account</h1>
                    <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">
                        Modify name, phone number, and avatar photos
                    </p>
                </div>

                <div className="app-card p-6 sm:p-8">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        
                        {message.text && (
                            <div className={`p-4 rounded-xl text-xs font-bold border ${
                                message.type === "success"
                                    ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                                    : "bg-rose-50 border-rose-200 text-rose-700"
                            }`}>
                                {message.text}
                            </div>
                        )}

                        <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-slate-100">
                            <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-slate-200 shrink-0">
                                {profileImage ? (
                                    <img
                                        src={profileImage}
                                        alt="Avatar Preview"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-blue-600 flex items-center justify-center text-white text-xl font-black uppercase">
                                        {name[0] || "U"}
                                    </div>
                                )}
                            </div>
                            
                            <div className="space-y-2 text-center sm:text-left">
                                <span className="block text-[10px] font-black text-slate-400 uppercase tracking-wider">Profile Picture</span>
                                <div className="flex items-center gap-3">
                                    <label className="btn-secondary !py-2 !px-3.5 text-xs cursor-pointer">
                                        {isUploading ? "Uploading..." : "Upload Photo"}
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                            className="hidden"
                                            disabled={isUploading}
                                        />
                                    </label>
                                </div>
                                <span className="block text-[10px] font-semibold text-slate-400">Accepted: JPG, JPEG, PNG</span>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="name" className="block text-[10px] font-black text-slate-400 uppercase mb-1.5">
                                Full Name
                            </label>
                            <input
                                id="name"
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                            />
                        </div>

                        <div>
                            <label htmlFor="phone" className="block text-[10px] font-black text-slate-400 uppercase mb-1.5">
                                Mobile Number (Digits Only)
                            </label>
                            <input
                                id="phone"
                                type="text"
                                inputMode="numeric"
                                pattern="[0-9]*"
                                maxLength={10}
                                value={phone}
                                onChange={handlePhoneChange}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold tracking-wider"
                                placeholder="8733986613"
                            />
                            <span className="text-[9px] text-slate-400 font-semibold mt-1 block">
                                Enter 10 numeric digits only (0-9)
                            </span>
                        </div>

                        <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                            <button
                                type="submit"
                                disabled={isSubmitting || isUploading}
                                className="btn-primary !py-2.5 !px-6 text-xs"
                            >
                                {isSubmitting ? "Saving..." : "Save Changes"}
                            </button>
                        </div>

                    </form>
                </div>
            </main>
        </div>
    );
};

export default EditProfile;

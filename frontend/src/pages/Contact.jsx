import React, { useState } from "react";
import Footer from "../components/Footer";
import axiosInstance from "../utils/axiosConfig";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });

    const [validationError, setValidationError] = useState("");
    const [serverError, setServerError] = useState("");
    const [showSuccessToast, setShowSuccessToast] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        if (validationError) setValidationError("");
        if (serverError) setServerError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setValidationError("");
        setServerError("");
        setShowSuccessToast(false);

        const { name, email, phone, subject, message } = formData;

        if (!name.trim()) {
            setValidationError("Please enter your full name.");
            return;
        }
        if (!email.trim()) {
            setValidationError("Please enter your email address.");
            return;
        }
        const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        if (!emailRegex.test(email.trim())) {
            setValidationError("Please enter a valid email address.");
            return;
        }
        if (!phone.trim()) {
            setValidationError("Please enter your phone number.");
            return;
        }
        if (!subject.trim()) {
            setValidationError("Please specify a subject for your message.");
            return;
        }
        if (!message.trim() || message.trim().length < 5) {
            setValidationError("Message must be at least 5 characters long.");
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await axiosInstance.post("/contact", {
                name: name.trim(),
                email: email.trim(),
                phone: phone.trim(),
                subject: subject.trim(),
                message: message.trim()
            });

            setIsSubmitting(false);

            if (response.data?.success) {
                setShowSuccessToast(true);
                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    subject: "",
                    message: ""
                });

                setTimeout(() => {
                    setShowSuccessToast(false);
                }, 8000);
            } else {
                setServerError(response.data?.message || "Unable to send message. Please try again later.");
            }
        } catch (err) {
            setIsSubmitting(false);
            const msg = err.response?.data?.message || "Unable to send message. Please try again later.";
            setServerError(msg);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between">
            <div>
                {/* Header */}
                <div className="bg-white border-b border-slate-200 py-14 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center space-y-3">
                        <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-wider border border-blue-100">
                            Customer Support Center
                        </span>
                        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                            Get in Touch with TravelMind AI
                        </h1>
                        <p className="text-slate-500 font-semibold text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
                            Have travel advisory queries, need help with itineraries, or want to share user feedback? Contact our support team.
                        </p>
                    </div>
                </div>

                {/* Main Content Pane */}
                <main className="app-container py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Customer Support Center Contact Info */}
                    <div className="lg:col-span-5 bg-white border border-slate-200 p-8 rounded-3xl space-y-6 shadow-sm">
                        <div className="space-y-2">
                            <h2 className="text-xl font-black text-slate-900 tracking-tight">Support Desk Details</h2>
                            <p className="text-slate-500 text-xs font-semibold leading-relaxed">
                                Submit a message via the form or reach out directly to our customer support desk.
                            </p>
                        </div>

                        <div className="space-y-5 border-t border-slate-100 pt-5">
                            <div className="flex items-start gap-3.5">
                                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-base shrink-0 border border-blue-100">
                                    📍
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Office Location</h4>
                                    <p className="text-xs font-black text-slate-900 mt-0.5">TravelMind AI Customer Support Center</p>
                                    <p className="text-[11px] font-semibold text-slate-500">Ahmedabad, Gujarat, India</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3.5">
                                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-base shrink-0 border border-blue-100">
                                    ✉️
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Support Email</h4>
                                    <p className="text-xs font-black text-slate-900 mt-0.5">travelmindai2407@gmail.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3.5">
                                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-base shrink-0 border border-blue-100">
                                    📞
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Support Line</h4>
                                    <p className="text-xs font-black text-slate-900 mt-0.5">+91 87339 86613</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3.5">
                                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-base shrink-0 border border-blue-100">
                                    ⏰
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Support Hours</h4>
                                    <p className="text-xs font-black text-slate-900 mt-0.5">Monday – Friday</p>
                                    <p className="text-[11px] font-semibold text-slate-500">9:00 AM – 6:00 PM IST</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Improved Contact Form */}
                    <div className="lg:col-span-7 bg-white border border-slate-200 p-8 rounded-3xl shadow-sm space-y-4">
                        <div>
                            <h2 className="text-xl font-black text-slate-900 tracking-tight">Send Us a Message</h2>
                            <p className="text-xs text-slate-500 font-semibold mt-1">Fill in the fields below and our support team will respond promptly.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                            
                            {validationError && (
                                <div className="bg-amber-50 border border-amber-200 text-amber-800 p-3.5 rounded-xl text-xs font-bold animate-fade-in flex items-center gap-2">
                                    <span>⚠️</span>
                                    <span>{validationError}</span>
                                </div>
                            )}

                            {serverError && (
                                <div className="bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-2xl text-xs font-bold animate-fade-in space-y-1">
                                    <div className="flex items-center gap-2 text-sm">
                                        <span>❌</span>
                                        <span>Unable to send email.</span>
                                    </div>
                                    <p className="text-[11px] font-medium text-rose-600 pl-6 break-words">{serverError}</p>
                                </div>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="name" className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1.5">
                                        Full Name *
                                    </label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                        placeholder="Yash Patel"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1.5">
                                        Email Address *
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                        placeholder="yash@example.com"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="phone" className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1.5">
                                        Phone Number *
                                    </label>
                                    <input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                        placeholder="+91 98765 43210"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="subject" className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1.5">
                                        Subject *
                                    </label>
                                    <input
                                        id="subject"
                                        name="subject"
                                        type="text"
                                        required
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                        placeholder="Itinerary Inquiry, Support Request..."
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1.5">
                                    Message *
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="5"
                                    required
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                    placeholder="Describe your inquiry in detail..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-extrabold rounded-xl text-xs shadow-md shadow-blue-500/10 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Sending message...
                                    </>
                                ) : (
                                    "Send Message →"
                                )}
                            </button>
                        </form>
                    </div>

                </main>
            </div>

            {/* Success Notification Toast */}
            {showSuccessToast && (
                <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-emerald-950 text-white px-5 py-4 rounded-2xl shadow-xl animate-fade-in border border-emerald-500/40 max-w-md">
                    <span className="text-emerald-400 text-xl font-bold">✅</span>
                    <div className="space-y-0.5">
                        <p className="text-xs font-black text-white">Your message has been sent successfully.</p>
                        <p className="text-[11px] text-emerald-200 font-semibold">We will contact you within 24 hours.</p>
                    </div>
                    <button onClick={() => setShowSuccessToast(false)} className="text-slate-400 hover:text-white text-xs font-bold ml-auto pl-2">✕</button>
                </div>
            )}

            <Footer />
        </div>
    );
};

export default Contact;

import React, { useState } from "react";

const Newsletter = () => {
    const [email, setEmail] = useState("");
    const [showToast, setShowToast] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (!email) return;

        // Perform mock subscribe
        setShowToast(true);
        setEmail("");

        // Hide toast after 3 seconds
        setTimeout(() => {
            setShowToast(false);
        }, 3000);
    };

    return (
        <section class="relative py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 border-t border-slate-800 overflow-hidden">
            {/* Background blur circles */}
            <div class="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
            <div class="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>

            <div class="max-w-4xl mx-auto text-center relative z-10 space-y-8">
                <div class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-400 mb-2">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                </div>
                
                <h2 class="text-3xl sm:text-4xl font-black text-white tracking-tight">
                    Get Travel Insights Direct To Your Inbox
                </h2>
                <p class="text-slate-400 max-w-xl mx-auto text-sm sm:text-base font-medium leading-relaxed">
                    Subscribe to our weekly newsletter for curated destination catalogs, budget planning checklists, and weather warnings.
                </p>

                {/* Form container */}
                <form onSubmit={handleSubscribe} class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        class="flex-grow px-4 py-3.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm font-semibold"
                        placeholder="Enter your email address"
                    />
                    <button
                        type="submit"
                        class="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/10 hover:shadow-blue-500/25 active:scale-95 transition-all text-sm"
                    >
                        Subscribe
                    </button>
                </form>
            </div>

            {/* Success Toast */}
            {showToast && (
                <div class="fixed bottom-6 left-6 z-50 flex items-center gap-3 bg-slate-900 border border-slate-800 px-5 py-4 rounded-2xl shadow-2xl animate-fade-in">
                    <div class="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-sm">
                        ✓
                    </div>
                    <div>
                        <p class="text-sm font-extrabold text-white">Subscription Successful!</p>
                        <p class="text-xs font-semibold text-slate-400">Thank you for joining our community.</p>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Newsletter;

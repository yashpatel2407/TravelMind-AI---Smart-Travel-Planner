import React from "react";
import Footer from "../components/Footer";

const About = () => {
    const team = [
        {
            name: "Yash Patel",
            image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&h=500&q=80"
        },
        {
            name: "Kaushal Padsala",
            image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&h=500&q=80"
        },
        {
            name: "Prince Dudhat",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&h=500&q=80"
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between">
            <div>
                {/* Hero Header */}
                <div className="bg-white border-b border-slate-200 py-14 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center space-y-3">
                        <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-wider border border-blue-100">
                            About TravelMind AI
                        </span>
                        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                            Smart Travel Planning, Simplified
                        </h1>
                        <p className="text-slate-500 font-semibold text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
                            Discover our mission, vision, corporate structure, and meet the core engineering team behind TravelMind AI.
                        </p>
                    </div>
                </div>

                {/* Main Content Pane */}
                <main className="app-container py-14 space-y-16">
                    
                    {/* Mission & Vision Cards */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div className="app-card p-8 space-y-4 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-2xl">🎯</span>
                            <h2 className="text-xl font-black text-slate-900 tracking-tight">Our Mission</h2>
                            <p className="text-slate-500 text-xs leading-relaxed font-semibold">
                                Our goal is to eliminate travel planning stress by combining modern full-stack web engineering with smart automated itinerary generation. We believe every trip should be budget-aware, weather-optimized, and customized to user preferences.
                            </p>
                        </div>

                        <div className="app-card p-8 space-y-4 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-2xl">🚀</span>
                            <h2 className="text-xl font-black text-slate-900 tracking-tight">Our Vision</h2>
                            <p className="text-slate-500 text-xs leading-relaxed font-semibold">
                                To establish a seamless travel portal where users can plan itineraries, track real-time vacation expenses in Rupees, view live route maps, and analyze budget predictions within one cohesive platform.
                            </p>
                        </div>
                    </section>

                    {/* Core Engineering Team */}
                    <section className="space-y-8">
                        <div className="text-center space-y-1">
                            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Core Engineering Team</h2>
                            <p className="text-slate-500 text-xs sm:text-sm font-semibold">The team behind TravelMind AI</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
                            {team.map((t, idx) => (
                                <div
                                    key={idx}
                                    className="group bg-white border border-slate-200 p-8 rounded-3xl text-center flex flex-col items-center justify-center space-y-5 shadow-sm hover:shadow-xl hover:border-blue-500/30 transition-all duration-300 h-full"
                                >
                                    <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-slate-100 shadow-md group-hover:border-blue-500/20 transition-all duration-300 shrink-0">
                                        <img
                                            src={t.image}
                                            alt={t.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors">{t.name}</h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Corporate Headquarters Information */}
                    <section className="bg-white border border-slate-200 p-8 rounded-3xl max-w-4xl mx-auto space-y-6 shadow-sm">
                        <div className="text-center space-y-2">
                            <h3 className="text-xl font-black text-slate-900">🏢 Corporate Headquarters</h3>
                            <p className="text-xs text-slate-500 font-semibold">Official corporate details for TravelMind AI Technologies</p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-semibold text-slate-700">
                            <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1 text-center">
                                <span className="text-xl block mb-1">📍</span>
                                <span className="font-black text-slate-900 block">Headquarters</span>
                                <span className="text-slate-500 text-[11px]">TravelMind AI Technologies Pvt. Ltd.<br />Business & Innovation Park<br />Ahmedabad, Gujarat, India</span>
                            </div>
                            <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1 text-center">
                                <span className="text-xl block mb-1">✉️</span>
                                <span className="font-black text-slate-900 block">Email</span>
                                <span className="text-slate-500 text-[11px]">support@travelmind.ai</span>
                            </div>
                            <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1 text-center">
                                <span className="text-xl block mb-1">📞</span>
                                <span className="font-black text-slate-900 block">Phone</span>
                                <span className="text-slate-500 text-[11px]">+91 87339 86613</span>
                            </div>
                            <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1 text-center">
                                <span className="text-xl block mb-1">⏰</span>
                                <span className="font-black text-slate-900 block">Working Hours</span>
                                <span className="text-slate-500 text-[11px]">Mon–Fri<br />9:00 AM – 6:00 PM IST</span>
                            </div>
                        </div>
                    </section>

                </main>
            </div>

            <Footer />
        </div>
    );
};

export default About;

import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white border-t border-slate-200 mt-auto text-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    
                    {/* Brand Column */}
                    <div className="space-y-3.5">
                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white text-xs font-black shadow-sm">
                                ✈
                            </div>
                            <span className="text-lg font-black text-slate-900 tracking-tight">
                                TravelMind <span className="text-blue-600">AI</span>
                            </span>
                        </div>
                        <p className="text-slate-500 text-xs font-medium leading-relaxed max-w-sm">
                            Empowering travelers with smart, automated journey planning tools tailored to their unique preferences and budget parameters.
                        </p>
                    </div>

                    {/* Quick Links Column */}
                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-3">
                            Quick Links
                        </h4>
                        <ul className="space-y-2 text-xs font-semibold">
                            <li>
                                <Link to="/" className="text-slate-600 hover:text-blue-600 transition-colors">
                                    Home Page
                                </Link>
                            </li>
                            <li>
                                <Link to="/explorer" className="text-slate-600 hover:text-blue-600 transition-colors">
                                    Destinations Catalog
                                </Link>
                            </li>
                            <li>
                                <Link to="/planner" className="text-slate-600 hover:text-blue-600 transition-colors">
                                    AI Itinerary Planner
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-slate-600 hover:text-blue-600 transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-slate-600 hover:text-blue-600 transition-colors">
                                    Contact Team
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info Column */}
                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-3">
                            Contact Information
                        </h4>
                        <ul className="space-y-2 text-xs text-slate-600 font-semibold">
                            <li className="flex items-center gap-2">
                                <span>📍</span> TravelMind AI Headquarters, Tech Park, Ahmedabad, India
                            </li>
                            <li className="flex items-center gap-2">
                                <span>✉️</span> travelmindai2407@gmail.com
                            </li>
                            <li className="flex items-center gap-2">
                                <span>📞</span> +91 8733986613
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-400">
                    <p>© {currentYear} TravelMind AI. All rights reserved.</p>
                    <div className="flex gap-4">
                        <Link to="/about" className="hover:text-slate-600">Privacy Policy</Link>
                        <Link to="/about" className="hover:text-slate-600">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

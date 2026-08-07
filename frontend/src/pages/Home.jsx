import React from "react";
import Hero from "../components/Hero";
import DestinationCard from "../components/DestinationCard";
import CategoryCard from "../components/CategoryCard";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const Home = () => {
    const destinations = [
        {
            id: 1,
            name: "Goa Beachside",
            rating: 4.8,
            description: "Golden sand beaches, thrilling water sports adventures, and vibrant coastal dining shacks.",
            image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=90",
            cost: "medium",
            type: "beach"
        },
        {
            id: 2,
            name: "Manali Peaks",
            rating: 4.7,
            description: "Snow-capped Himalayan slopes, rafting activities, and pine forest hiking trails.",
            image: "https://images.unsplash.com/photo-1597075095800-3ac9e80e1af5?auto=format&fit=crop&w=1200&q=90",
            cost: "economy",
            type: "adventure"
        },
        {
            id: 3,
            name: "Udaipur Lakes",
            rating: 4.9,
            description: "Stunning Mewar royal palaces overlooking pristine, calm lakes.",
            image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=90",
            cost: "luxury",
            type: "historical"
        },
        {
            id: 4,
            name: "Jaipur Forts",
            rating: 4.6,
            description: "The historical Pink City showcasing majestic hill forts and traditional Rajasthani markets.",
            image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=90",
            cost: "economy",
            type: "historical"
        },
        {
            id: 5,
            name: "Munnar Hills",
            rating: 4.8,
            description: "Rolling emerald tea gardens, misty valley viewpoints, and quiet nature retreats.",
            image: "https://images.unsplash.com/photo-1545579133-99bb5ad189be?auto=format&fit=crop&w=1200&q=90",
            cost: "medium",
            type: "nature"
        },
        {
            id: 6,
            name: "Leh Ladakh Pass",
            rating: 4.9,
            description: "Dramatic barren mountain landscapes and high-altitude Pangong Tso lake.",
            image: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1200&q=90",
            cost: "luxury",
            type: "adventure"
        }
    ];

    const categories = [
        { name: "Adventure", icon: "🧗", image: "/images/destinations/manali.jpg" },
        { name: "Beach", icon: "🏖️", image: "/images/destinations/goa.jpg" },
        { name: "Nature", icon: "🍃", image: "/images/destinations/munnar.jpg" },
        { name: "Historical", icon: "🏛️", image: "/images/destinations/udaipur.jpg" },
        { name: "Culture", icon: "🎭", image: "/images/destinations/varanasi.jpg" },
        { name: "Hillstation", icon: "⛰️", image: "/images/destinations/saputara.jpg" },
    ];

    return (
        <div className="bg-slate-50 min-h-screen flex flex-col justify-between text-slate-800">
            <div>
                {/* Hero Section */}
                <Hero />

                {/* Travel Categories */}
                <section className="py-14 app-container">
                    <div className="text-center mb-9">
                        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Explore Travel Categories</h2>
                        <p className="text-slate-500 text-xs sm:text-sm mt-1.5 font-semibold">Handcrafted experiences for every traveler</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
                        {categories.map((category, idx) => (
                            <CategoryCard
                                key={idx}
                                image={category.image}
                                name={category.name}
                                icon={category.icon}
                            />
                        ))}
                    </div>
                </section>

                {/* Popular Destinations */}
                <section className="py-14 app-container">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Trending Destinations</h2>
                            <p className="text-slate-500 text-xs sm:text-sm mt-1.5 font-semibold">Popular choices for upcoming vacations</p>
                        </div>
                        <Link
                            to="/explorer"
                            className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 group shrink-0"
                        >
                            View All Catalog Destinations 
                            <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </Link>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        {destinations.map((dest) => (
                            <DestinationCard
                                key={dest.id}
                                id={dest.id}
                                name={dest.name}
                                rating={dest.rating}
                                description={dest.description}
                                image={dest.image}
                                cost={dest.cost}
                                type={dest.type}
                            />
                        ))}
                    </div>
                </section>

                {/* Testimonials */}
                <section className="py-14 bg-white border-y border-slate-200">
                    <div className="app-container">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">What Our Travelers Say</h2>
                            <p className="text-slate-500 text-xs sm:text-sm mt-1.5 font-semibold">Real feedback from automated AI planning users</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                            {[
                                { name: "Yash Patel", role: "Solo Adventurer", quote: "The AI Planner built a flawless 5-day trekking plan in Manali. Saved me hours of routing and researching hotels!" },
                                { name: "Kaushal Padsala", role: "Family Planner", quote: "Expense tracking with Rupee ledger sheets made managing budgets for a group of 6 extremely convenient." },
                                { name: "Prince Dudhat", role: "Backpacker", quote: "Smart Search recommendations hit the mark. Found great lesser-known spots near Udaipur that were not in generic guides." }
                            ].map((test, idx) => (
                                <div key={idx} className="bg-slate-50 border border-slate-200/80 p-6 rounded-2xl shadow-xs space-y-3 flex flex-col justify-between">
                                    <p className="text-slate-600 italic text-xs leading-relaxed font-medium">"{test.quote}"</p>
                                    <div className="border-t border-slate-200 pt-3">
                                        <h4 className="font-extrabold text-slate-900 text-xs">{test.name}</h4>
                                        <span className="text-[10px] text-slate-400 font-bold uppercase">{test.role}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Statistics Highlights */}
                <section className="py-14 app-container">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
                        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs">
                            <span className="text-2xl sm:text-3xl font-black text-blue-600 block">15,000+</span>
                            <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider block">Trips Created</span>
                        </div>
                        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs">
                            <span className="text-2xl sm:text-3xl font-black text-blue-600 block">250+</span>
                            <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider block">Destinations</span>
                        </div>
                        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs">
                            <span className="text-2xl sm:text-3xl font-black text-blue-600 block">99.2%</span>
                            <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider block">Satisfaction Rate</span>
                        </div>
                        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs">
                            <span className="text-2xl sm:text-3xl font-black text-blue-600 block">4.8★</span>
                            <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider block">User Rating</span>
                        </div>
                    </div>
                </section>
            </div>

            {/* Shared Site Footer */}
            <Footer />
        </div>
    );
};

export default Home;

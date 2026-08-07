import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import DestinationCard from "../components/DestinationCard";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

const Destinations = () => {
    const location = useLocation();

    // 12 Handpicked Mock Destinations for a complete catalogs list
    const initialDestinations = [
        { id: 1, name: "Goa", rating: 4.8, description: "Pristine golden beaches, thrilling water sports, and historical Portuguese churches.", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80", cost: "economy", type: "beach" },
        { id: 2, name: "Manali", rating: 4.7, description: "Snow-covered peaks, adventure sports, and scenic Solang Valley vistas.", image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80", cost: "medium", type: "adventure" },
        { id: 3, name: "Udaipur", rating: 4.9, description: "The city of lakes, royal palaces, and majestic Rajasthani architecture.", image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80", cost: "luxury", type: "historical" },
        { id: 4, name: "Kashmir", rating: 4.9, description: "Paradise on Earth with serene Dal Lake shikaras and snow-clad Gulmarg slopes.", image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=600&q=80", cost: "luxury", type: "honeymoon" },
        { id: 5, name: "Kerala", rating: 4.8, description: "Tranquil emerald backwaters, houseboats, and rich Ayurvedic wellness resorts.", image: "https://images.unsplash.com/photo-1602216056096-3c40cc0c9944?auto=format&fit=crop&w=600&q=80", cost: "medium", type: "family" },
        { id: 6, name: "Leh Ladakh", rating: 4.9, description: "Dramatic barren mountains, high-altitude passes, and deep blue Pangong Tso.", image: "https://images.unsplash.com/photo-1597079910443-60c43fc4f929?auto=format&fit=crop&w=600&q=80", cost: "medium", type: "adventure" },
        { id: 7, name: "Rishikesh", rating: 4.6, description: "Yoga retreats, white water river rafting, and religious evening ganga aarti prayers.", image: "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=600&q=80", cost: "economy", type: "adventure" },
        { id: 8, name: "Andaman Islands", rating: 4.8, description: "Turquoise ocean waters, coral reef scuba diving, and white sandy Radhanagar Beach.", image: "https://images.unsplash.com/photo-1589982441113-ffdf95df5be4?auto=format&fit=crop&w=600&q=80", cost: "luxury", type: "beach" },
        { id: 9, name: "Jim Corbett National Park", rating: 4.5, description: "Jungle jeep safaris, wild Bengal tiger sights, and riverside forest lodgings.", image: "https://images.unsplash.com/photo-1615959189197-484c0fc98817?auto=format&fit=crop&w=600&q=80", cost: "medium", type: "wildlife" },
        { id: 10, name: "Shimla", rating: 4.6, description: "Quaint colonial toy train rides, pine forest hiking, and Mall Road shopping.", image: "https://images.unsplash.com/photo-1562920841-029f9d72a4ee?auto=format&fit=crop&w=600&q=80", cost: "economy", type: "family" },
        { id: 11, name: "Jaipur", rating: 4.8, description: "The Pink City featuring astronomical Jantar Mantar and royal Amer Fort walls.", image: "https://images.unsplash.com/photo-1477584305882-3d7c8fc3afb2?auto=format&fit=crop&w=600&q=80", cost: "medium", type: "historical" },
        { id: 12, name: "Darjeeling", rating: 4.7, description: "Sip classic black tea overlooking endless tea plantations and Mt. Kanchenjunga.", image: "https://images.unsplash.com/photo-1557997931-15c54ccba247?auto=format&fit=crop&w=600&q=80", cost: "economy", type: "honeymoon" }
    ];

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [filteredDestinations, setFilteredDestinations] = useState(initialDestinations);

    // Read initial filter from category clicks
    useEffect(() => {
        if (location.state && location.state.filterCategory) {
            setSelectedCategory(location.state.filterCategory);
            // Clear state so refreshes start fresh
            window.history.replaceState({}, document.title);
        }
    }, [location]);

    // Perform searching and filtering logic
    useEffect(() => {
        let results = initialDestinations;

        // Search text filter
        if (searchQuery) {
            results = results.filter((dest) =>
                dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                dest.description.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Category filter
        if (selectedCategory !== "all") {
            results = results.filter((dest) => dest.type === selectedCategory);
        }

        setFilteredDestinations(results);
    }, [searchQuery, selectedCategory]);

    const categories = [
        { value: "all", label: "All" },
        { value: "adventure", label: "🧗 Adventure" },
        { value: "beach", label: "🏖️ Beach" },
        { value: "family", label: "👨‍👩‍👧‍👦 Family" },
        { value: "honeymoon", label: "💖 Honeymoon" },
        { value: "wildlife", label: "🦁 Wildlife" },
        { value: "historical", label: "🏛️ Historical" }
    ];

    return (
        <div class="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-all duration-300">
            {/* Header section */}
            <div class="bg-white dark:bg-slate-900 border-b border-slate-200/60 dark:border-slate-900/60 py-12 px-4 sm:px-6 lg:px-8">
                <div class="max-w-7xl mx-auto text-center space-y-4">
                    <h1 class="text-3xl sm:text-5xl font-black tracking-tight">Explore Destinations</h1>
                    <p class="text-slate-500 dark:text-slate-400 max-w-xl mx-auto font-medium text-sm sm:text-base">
                        Browse through our collection of premium, handpicked vacation spots and start planning with AI.
                    </p>
                </div>
            </div>

            {/* Filter controls panel */}
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                <div class="flex flex-col lg:flex-row gap-4 items-center justify-between">
                    {/* Search Bar */}
                    <div class="w-full lg:max-w-md relative">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            class="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm font-semibold"
                            placeholder="Search by destination name, description..."
                        />
                        <span class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-450 dark:text-slate-500">
                            🔍
                        </span>
                    </div>

                    {/* Category tabs */}
                    <div class="flex flex-wrap gap-2 w-full lg:w-auto justify-start lg:justify-end">
                        {categories.map((cat) => (
                            <button
                                key={cat.value}
                                onClick={() => setSelectedCategory(cat.value)}
                                class={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all duration-200 active:scale-95 ${
                                    selectedCategory === cat.value
                                        ? "bg-blue-600 text-white border-transparent shadow-lg shadow-blue-500/10"
                                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-350 hover:border-slate-300 dark:hover:border-slate-700"
                                }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Destinations Grid Output */}
                {filteredDestinations.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 py-4">
                        {filteredDestinations.map((dest) => (
                            <div key={dest.id} className="animate-fade-in">
                                <DestinationCard
                                    id={dest.id}
                                    name={dest.name}
                                    rating={dest.rating}
                                    description={dest.description}
                                    image={dest.image}
                                    cost={dest.cost}
                                    type={dest.type}
                                />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div class="text-center py-20 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-850 rounded-3xl space-y-4">
                        <div class="text-4xl">🏝️</div>
                        <h3 class="text-lg font-extrabold text-slate-800 dark:text-slate-200">No destinations match your search</h3>
                        <p class="text-slate-500 dark:text-slate-450 text-sm max-w-xs mx-auto leading-relaxed">
                            Try checking for spelling, selecting a different category, or resetting your filter.
                        </p>
                        <button
                            onClick={() => {
                                setSearchQuery("");
                                setSelectedCategory("all");
                            }}
                            class="px-4 py-2.5 bg-blue-600 hover:bg-blue-750 text-white font-bold rounded-xl text-xs transition-colors"
                        >
                            Reset All Filters
                        </button>
                    </div>
                )}
            </div>

            {/* Newsletter and Footer */}
            <Newsletter />
            <Footer />
        </div>
    );
};

export default Destinations;

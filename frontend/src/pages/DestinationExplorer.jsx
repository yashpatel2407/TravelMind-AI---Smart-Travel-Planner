import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosConfig";
import { getDestinationSingleImage } from "../services/destinationImageService";
import { planDestination } from "../utils/plannerHelper";

const DestinationExplorer = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Catalog Search States
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [minBudget, setMinBudget] = useState("");
    const [maxBudget, setMaxBudget] = useState("");
    const [rating, setRating] = useState("");
    const [sort, setSort] = useState("popularity");
    const [page, setPage] = useState(1);
    
    const [destinations, setDestinations] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [loadingCatalog, setLoadingCatalog] = useState(true);

    const categories = ["adventure", "beach", "nature", "historical", "culture", "hillstation"];

    // Fetch catalog destinations
    const fetchCatalogDestinations = async () => {
        setLoadingCatalog(true);
        try {
            const queryParams = new URLSearchParams();
            if (search) queryParams.append("search", search);
            if (category) queryParams.append("category", category);
            if (minBudget) queryParams.append("minBudget", minBudget);
            if (maxBudget) queryParams.append("maxBudget", maxBudget);
            if (rating) queryParams.append("rating", rating);
            if (sort) queryParams.append("sort", sort);
            queryParams.append("page", page);
            queryParams.append("limit", 12);

            const res = await axiosInstance.get(`/destinations/search?${queryParams.toString()}`);
            if (res.data && res.data.success && res.data.data) {
                setDestinations(res.data.data.destinations || []);
                setTotalPages(res.data.data.pages || 1);
            }
        } catch (error) {
            console.error("Explorer search error:", error.message);
        } finally {
            setLoadingCatalog(false);
        }
    };

    useEffect(() => {
        if (location.state && location.state.filterCategory) {
            setCategory(location.state.filterCategory.toLowerCase());
        }
    }, [location.state]);

    useEffect(() => {
        fetchCatalogDestinations();
    }, [category, rating, sort, minBudget, maxBudget, page]);

    const handleCatalogSearchSubmit = (e) => {
        e.preventDefault();
        setPage(1);
        fetchCatalogDestinations();
    };

    const resetFilters = () => {
        setSearch("");
        setCategory("");
        setMinBudget("");
        setMaxBudget("");
        setRating("");
        setSort("popularity");
        setPage(1);
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 pb-16">
            <main className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto w-full">
                
                {/* Header Welcome */}
                <div className="flex justify-between items-start flex-col sm:flex-row gap-4 border-b border-slate-200 pb-5">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Destination Explorer</h1>
                        <p className="text-sm font-semibold text-slate-500 mt-1">
                            Explore famous travel destinations, real hotels, authentic restaurants, and top attractions with Google Maps guidance
                        </p>
                    </div>

                    <Link
                        to="/planner"
                        className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold rounded-xl text-xs shadow-md shadow-blue-500/20 active:scale-95 transition-all flex items-center gap-2"
                    >
                        ✨ Create AI Itinerary
                    </Link>
                </div>

                {/* Filter and Search Panel */}
                <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
                    <form onSubmit={handleCatalogSearchSubmit} className="flex flex-col lg:flex-row gap-3">
                        {/* Search input */}
                        <div className="flex-1 relative">
                            <span className="absolute left-3.5 top-3 text-slate-400 text-sm">🔍</span>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search destination (e.g., Udaipur, Goa, Manali, Jaipur, Kashmir)..."
                                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-bold">
                            {/* Category Filter */}
                            <select
                                value={category}
                                onChange={(e) => { setCategory(e.target.value); setPage(1); }}
                                className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-700 focus:outline-none focus:border-blue-500"
                            >
                                <option value="">All Categories</option>
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                                ))}
                            </select>

                            {/* Minimum Budget Filter */}
                            <select
                                value={minBudget}
                                onChange={(e) => { setMinBudget(e.target.value); setPage(1); }}
                                className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-700 focus:outline-none focus:border-blue-500"
                            >
                                <option value="">Min Budget</option>
                                <option value="5000">₹5,000</option>
                                <option value="10000">₹10,000</option>
                                <option value="15000">₹15,000</option>
                                <option value="20000">₹20,000</option>
                            </select>

                            {/* Maximum Budget Filter */}
                            <select
                                value={maxBudget}
                                onChange={(e) => { setMaxBudget(e.target.value); setPage(1); }}
                                className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-700 focus:outline-none focus:border-blue-500"
                            >
                                <option value="">Max Budget</option>
                                <option value="15000">₹15,000</option>
                                <option value="25000">₹25,000</option>
                                <option value="35000">₹35,000</option>
                                <option value="50000">₹50,000+</option>
                            </select>

                            {/* Rating Filter */}
                            <select
                                value={rating}
                                onChange={(e) => { setRating(e.target.value); setPage(1); }}
                                className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-700 focus:outline-none focus:border-blue-500"
                            >
                                <option value="">Min Rating</option>
                                <option value="4.5">⭐ 4.5+</option>
                                <option value="4.7">⭐ 4.7+</option>
                                <option value="4.9">⭐ 4.9</option>
                            </select>
                        </div>

                        <div className="flex gap-2">
                            <button
                                type="submit"
                                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-2xl text-xs shadow-md shadow-blue-500/20 active:scale-95 transition-all"
                            >
                                Search
                            </button>
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-extrabold rounded-2xl text-xs transition-colors"
                            >
                                Reset
                            </button>
                        </div>
                    </form>

                    {/* Filter Pills & Selectors */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 text-xs">
                        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
                            <button
                                onClick={() => { setCategory(""); setPage(1); }}
                                className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-all ${
                                    category === "" ? "bg-slate-900 text-white shadow-md" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                }`}
                            >
                                All Categories
                            </button>
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => { setCategory(cat); setPage(1); }}
                                    className={`px-4 py-2 rounded-xl font-bold capitalize whitespace-nowrap transition-all ${
                                        category === cat ? "bg-blue-600 text-white shadow-md" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                            <select
                                value={sort}
                                onChange={(e) => setSort(e.target.value)}
                                className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none"
                            >
                                <option value="popularity">Popularity</option>
                                <option value="rating">Top Rated</option>
                                <option value="budget_asc">Budget: Low to High</option>
                                <option value="budget_desc">Budget: High to Low</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Destinations Grid */}
                {loadingCatalog ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                            <div key={n} className="bg-white rounded-3xl h-96 animate-pulse border border-slate-100"></div>
                        ))}
                    </div>
                ) : destinations.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center space-y-4 border border-slate-100 shadow-sm">
                        <span className="text-4xl">🏝️</span>
                        <h3 className="text-lg font-bold text-slate-800">No destinations found</h3>
                        <p className="text-xs text-slate-500">Try adjusting your filters or search keywords.</p>
                        <button
                            onClick={resetFilters}
                            className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl"
                        >
                            Clear Filters
                        </button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {destinations.map((dest) => {
                                const imgPath = getDestinationSingleImage(dest.destinationName, dest.imageUrl);
                                return (
                                    <div
                                        key={dest._id || dest.destinationName}
                                        className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group justify-between"
                                    >
                                        <div>
                                            {/* Card Cover Image — strictly single destination photo */}
                                            <div className="relative h-52 bg-slate-100 overflow-hidden shrink-0">
                                                <img
                                                    src={imgPath}
                                                    alt={dest.destinationName}
                                                    loading="lazy"
                                                    onError={(e) => {
                                                        e.target.src = "/images/destinations/udaipur.jpg";
                                                    }}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none"></div>

                                                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-slate-800 shadow-md flex items-center gap-1">
                                                    <span>⭐</span> {dest.rating || 4.8}
                                                </div>

                                                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                                                    <span className="bg-blue-600/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-white uppercase tracking-wider shadow-md">
                                                        {dest.category || "Popular"}
                                                    </span>
                                                </div>

                                                <div className="absolute bottom-0 left-0 right-0 px-4 pb-3 pt-8 bg-gradient-to-t from-black/90 to-transparent pointer-events-none">
                                                    <h3 className="text-xl font-black tracking-tight text-white leading-tight" style={{textShadow: "0 2px 6px rgba(0,0,0,1)"}}>
                                                        {dest.destinationName}
                                                    </h3>
                                                    <p className="text-[11px] font-bold text-slate-200 mt-0.5" style={{textShadow: "0 1px 4px rgba(0,0,0,0.9)"}}>
                                                        📍 {dest.state || dest.country || "India"}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Card Body Details */}
                                            <div className="p-5 space-y-3">
                                                <p className="text-xs text-slate-600 line-clamp-2 font-medium leading-relaxed">
                                                    {dest.description}
                                                </p>

                                                <div className="grid grid-cols-2 gap-2 text-[11px] font-bold pt-2 border-t border-slate-100 text-slate-600">
                                                    <div>
                                                        <span className="text-[9px] uppercase tracking-wider text-slate-400 block font-black">Est. Budget</span>
                                                        <span className="text-emerald-600 font-extrabold text-xs">
                                                            ₹{dest.estimatedBudget ? dest.estimatedBudget.toLocaleString() : "15,000"}
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <span className="text-[9px] uppercase tracking-wider text-slate-400 block font-black">Best Season</span>
                                                        <span className="text-slate-800 text-xs truncate block">{dest.bestSeason || "Oct - Mar"}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="p-5 pt-0">
                                            <div className="flex gap-2">
                                                <Link
                                                    to={`/destination/${dest._id || encodeURIComponent(dest.destinationName)}`}
                                                    className="flex-1 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs text-center rounded-xl transition-all shadow-sm flex items-center justify-center"
                                                >
                                                    View Details ➔
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        if (e) {
                                                            e.stopPropagation();
                                                            e.preventDefault();
                                                        }
                                                        planDestination(dest, navigate);
                                                    }}
                                                    className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-1"
                                                >
                                                    ✨ Plan
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Pagination Bar */}
                        {totalPages > 1 && (
                            <div className="flex justify-center items-center gap-2 pt-4">
                                <button
                                    disabled={page <= 1}
                                    onClick={() => setPage(prev => Math.max(1, prev - 1))}
                                    className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 disabled:opacity-40"
                                >
                                    Previous
                                </button>
                                <span className="text-xs font-black text-slate-600 px-3">
                                    Page {page} of {totalPages}
                                </span>
                                <button
                                    disabled={page >= totalPages}
                                    onClick={() => setPage(prev => Math.min(totalPages, prev + 1))}
                                    className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 disabled:opacity-40"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </div>
                )}

            </main>
        </div>
    );
};

export default DestinationExplorer;

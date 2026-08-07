import React, { useState, useEffect } from "react";
import axiosInstance from "../utils/axiosConfig";

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [msg, setMsg] = useState("");

    // Active listing states for management
    const [users, setUsers] = useState([]);
    const [trips, setTrips] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [destinations, setDestinations] = useState([]);
    const [blogs, setBlogs] = useState([]);
    const [activeTab, setActiveTab] = useState("users");

    // Form inputs state: Destination creation
    const [destForm, setDestForm] = useState({
        destinationName: "",
        state: "",
        country: "India",
        category: "beach",
        description: "",
        bestSeason: "October to March",
        estimatedBudget: "",
        latitude: "15.49",
        longitude: "73.82"
    });

    // Form inputs state: Blog creation
    const [blogForm, setBlogForm] = useState({
        title: "",
        content: "",
        author: "",
        destination: "",
        imageUrl: ""
    });

    const fetchAdminStats = async () => {
        setLoading(true);
        try {
            const res = await axiosInstance.get("/admin/stats");
            if (res.data.success) {
                setStats(res.data.data);
            }

            // Fetch users list
            const usersRes = await axiosInstance.get("/users");
            if (usersRes.data.success) {
                setUsers(usersRes.data.data);
            }

            // Fetch trips list
            const tripsRes = await axiosInstance.get("/trips?limit=100");
            if (tripsRes.data.success && tripsRes.data.data.trips) {
                setTrips(tripsRes.data.data.trips);
            }

            // Fetch reviews list
            const reviewsRes = await axiosInstance.get("/reviews");
            if (reviewsRes.data.success) {
                setReviews(reviewsRes.data.data);
            }

            // Fetch destinations list
            const destsRes = await axiosInstance.get("/destinations/search?limit=100");
            if (destsRes.data.success && destsRes.data.data.destinations) {
                setDestinations(destsRes.data.data.destinations);
            }

            // Fetch blogs list
            const blogsRes = await axiosInstance.get("/blogs");
            if (blogsRes.data.success && blogsRes.data.data) {
                setBlogs(blogsRes.data.data);
            }

        } catch (error) {
            console.error("Admin stats compilation error:", error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAdminStats();
    }, []);

    const handleDeleteUser = async (userId) => {
        if (!window.confirm("Are you sure you want to delete this user?")) return;
        try {
            const res = await axiosInstance.delete(`/admin/users/${userId}`);
            if (res.data.success) {
                setMsg("User account deleted successfully");
                fetchAdminStats();
            }
        } catch (error) {
            setMsg(error.message);
        }
    };

    const handleDeleteTrip = async (tripId) => {
        if (!window.confirm("Are you sure you want to delete this trip itinerary?")) return;
        try {
            const res = await axiosInstance.delete(`/admin/trips/${tripId}`);
            if (res.data.success) {
                setMsg("Trip itinerary deleted successfully");
                fetchAdminStats();
            }
        } catch (error) {
            setMsg(error.message);
        }
    };

    const handleDeleteReview = async (reviewId) => {
        if (!window.confirm("Are you sure you want to delete this review comment?")) return;
        try {
            const res = await axiosInstance.delete(`/admin/reviews/${reviewId}`);
            if (res.data.success) {
                setMsg("Review deleted successfully");
                fetchAdminStats();
            }
        } catch (error) {
            setMsg(error.message);
        }
    };

    const handleDeleteDestination = async (destId) => {
        if (!window.confirm("Delete this destination from the explorer catalog?")) return;
        try {
            const res = await axiosInstance.delete(`/destinations/${destId}`);
            if (res.data.success) {
                setMsg("Destination removed successfully");
                fetchAdminStats();
            }
        } catch (error) {
            setMsg(error.response?.data?.message || error.message);
        }
    };

    const handleDeleteBlog = async (blogId) => {
        if (!window.confirm("Delete this travel blog post?")) return;
        try {
            const res = await axiosInstance.delete(`/blogs/${blogId}`);
            if (res.data.success) {
                setMsg("Blog post deleted successfully");
                fetchAdminStats();
            }
        } catch (error) {
            setMsg(error.message);
        }
    };

    const handleCreateDestination = async (e) => {
        e.preventDefault();
        setMsg("");
        try {
            const res = await axiosInstance.post("/destinations", {
                ...destForm,
                estimatedBudget: parseFloat(destForm.estimatedBudget) || 12000,
                latitude: parseFloat(destForm.latitude) || 20,
                longitude: parseFloat(destForm.longitude) || 75
            });
            if (res.data.success) {
                setMsg("New destination registered successfully!");
                setDestForm({
                    destinationName: "",
                    state: "",
                    country: "India",
                    category: "beach",
                    description: "",
                    bestSeason: "October to March",
                    estimatedBudget: "",
                    latitude: "15.49",
                    longitude: "73.82"
                });
                fetchAdminStats();
            }
        } catch (error) {
            setMsg(error.response?.data?.message || "Failed to create destination.");
        }
    };

    const handleCreateBlog = async (e) => {
        e.preventDefault();
        setMsg("");
        try {
            const res = await axiosInstance.post("/blogs/create", blogForm);
            if (res.data.success) {
                setMsg("New travel blog logged successfully!");
                setBlogForm({
                    title: "",
                    content: "",
                    author: "",
                    destination: "",
                    imageUrl: ""
                });
                fetchAdminStats();
            }
        } catch (error) {
            setMsg(error.response?.data?.message || "Failed to log blog post.");
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 pb-16 text-slate-800">
            <main className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto w-full">
                
                {/* Header Welcome banner */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Admin Central Console</h1>
                        <p className="text-sm font-semibold text-slate-500 mt-1">
                            Monitor system analytics, popular destination metrics, and manage user portfolios
                        </p>
                    </div>

                    <button
                        onClick={() => window.print()}
                        className="px-4.5 py-2.5 bg-blue-600 hover:bg-blue-755 text-white font-extrabold rounded-xl text-xs shadow-sm"
                    >
                        🖨️ Export Page Report (PDF)
                    </button>
                </div>

                {msg && (
                    <div className="bg-blue-50 border border-blue-100 text-blue-650 p-4.5 rounded-2xl text-xs font-black uppercase tracking-wider">
                        {msg}
                    </div>
                )}

                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
                    </div>
                ) : (
                    stats && (
                        <div className="space-y-8 animate-fade-in">
                            
                            {/* Summary Metrics */}
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                <div className="bg-white border border-slate-200/60 p-5 rounded-2xl shadow-sm text-center">
                                    <span className="block text-[9px] font-black uppercase text-slate-400 mb-1">Users</span>
                                    <span className="text-xl font-black text-slate-900">{stats.counts.users}</span>
                                </div>
                                <div className="bg-white border border-slate-200/60 p-5 rounded-2xl shadow-sm text-center">
                                    <span className="block text-[9px] font-black uppercase text-slate-400 mb-1">Trips</span>
                                    <span className="text-xl font-black text-slate-900">{stats.counts.trips}</span>
                                </div>
                                <div className="bg-white border border-slate-200/60 p-5 rounded-2xl shadow-sm text-center">
                                    <span className="block text-[9px] font-black uppercase text-slate-400 mb-1">Reviews</span>
                                    <span className="text-xl font-black text-slate-900">{stats.counts.reviews}</span>
                                </div>
                                <div className="bg-white border border-slate-200/60 p-5 rounded-2xl shadow-sm text-center">
                                    <span className="block text-[9px] font-black uppercase text-slate-400 mb-1">Destinations</span>
                                    <span className="text-xl font-black text-slate-900">{stats.counts.destinations}</span>
                                </div>
                                <div className="bg-white border border-slate-200/60 p-5 rounded-2xl shadow-sm text-center">
                                    <span className="block text-[9px] font-black uppercase text-slate-400 mb-1">Blogs</span>
                                    <span className="text-xl font-black text-slate-900">{blogs.length}</span>
                                </div>
                            </div>

                            {/* Aggregates row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Destination Ratios chart */}
                                <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-4">
                                    <h3 className="text-base font-black text-slate-900">🌍 Destination Shares Ratio</h3>
                                    <div className="space-y-3.5">
                                        {stats.popularDestinations.map((p, idx) => (
                                            <div key={idx} className="space-y-1 text-xs font-semibold">
                                                <div className="flex justify-between text-slate-600">
                                                    <span>{p.destinationName}</span>
                                                    <span className="font-black text-slate-900">{p.tripsCount} trips</span>
                                                </div>
                                                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                                    <div className="bg-blue-600 h-full rounded-full" style={{ width: `${Math.min(p.tripsCount * 20, 100)}%` }}></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Active users */}
                                <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-4">
                                    <h3 className="text-base font-black text-slate-900">👤 Active Travel Planners</h3>
                                    <div className="space-y-3">
                                        {stats.activeUsers.map((u, idx) => (
                                            <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold">
                                                <div>
                                                    <h4 className="text-slate-900 font-extrabold">{u.name}</h4>
                                                    <span className="text-[10px] text-slate-400 font-semibold">{u.email}</span>
                                                </div>
                                                <span className="px-2.5 py-1 bg-blue-500/10 text-blue-600 rounded-full text-[10px] font-black">
                                                    {u.tripsCount} Trips
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Tabs Switch Section */}
                            <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-6">
                                <div className="flex border-b border-slate-200 pb-3 gap-6 text-xs font-black uppercase tracking-wider overflow-x-auto select-none">
                                    {["users", "trips", "reviews", "destinations", "blogs", "logs"].map((tab) => (
                                        <button
                                            key={tab}
                                            type="button"
                                            onClick={() => setActiveTab(tab)}
                                            className={`pb-2 transition-colors shrink-0 ${
                                                activeTab === tab ? "text-blue-600 border-b-2 border-blue-650" : "text-slate-400 hover:text-slate-700"
                                            }`}
                                        >
                                            {tab === "logs" ? "SQLite Audit Logs" : `${tab}`}
                                        </button>
                                    ))}
                                </div>

                                {/* Tab Panels */}
                                {activeTab === "users" && (
                                    <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                                        {users.map(u => (
                                            <div key={u._id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center text-xs font-bold">
                                                <div>
                                                    <h4 className="text-slate-900 font-black">{u.name} ({u.role})</h4>
                                                    <span className="text-[10px] text-slate-400 block mt-0.5">{u.email}</span>
                                                </div>
                                                <button onClick={() => handleDeleteUser(u._id)} className="text-rose-500 hover:text-rose-700 text-[10px] font-black uppercase">
                                                    Delete Account
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {activeTab === "trips" && (
                                    <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                                        {trips.map(t => (
                                            <div key={t._id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center text-xs font-bold">
                                                <div>
                                                    <h4 className="text-slate-900 font-black">{t.tripTitle}</h4>
                                                    <span className="text-[10px] text-slate-400 block mt-0.5">Budget: ₹{t.budget} | Days: {t.numberOfDays}</span>
                                                </div>
                                                <button onClick={() => handleDeleteTrip(t._id)} className="text-rose-500 hover:text-rose-700 text-[10px] font-black uppercase">
                                                    Remove Trip
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {activeTab === "reviews" && (
                                    <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                                        {reviews.map(r => (
                                            <div key={r._id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-start gap-4 text-xs font-bold">
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-black text-slate-900">{r.user?.name}</span>
                                                        <span className="text-[10px] text-amber-500">⭐ {r.rating}/5</span>
                                                    </div>
                                                    <p className="text-[10px] text-slate-500 font-semibold mt-1">{r.comment}</p>
                                                </div>
                                                <button onClick={() => handleDeleteReview(r._id)} className="text-rose-500 hover:text-rose-700 text-[10px] font-black uppercase shrink-0">
                                                    Delete
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {activeTab === "destinations" && (
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                        {/* List destinations */}
                                        <div className="lg:col-span-2 space-y-3 max-h-[400px] overflow-y-auto pr-2">
                                            {destinations.map(d => (
                                                <div key={d._id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center text-xs font-bold">
                                                    <div>
                                                        <h4 className="text-slate-900 font-black">{d.destinationName}</h4>
                                                        <span className="text-[10px] text-slate-400 block mt-0.5">📍 {d.state} | Budget: ₹{d.estimatedBudget}</span>
                                                    </div>
                                                    <button onClick={() => handleDeleteDestination(d._id)} className="text-rose-500 hover:text-rose-700 text-[10px] font-black uppercase">
                                                        Delete Spot
                                                    </button>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Destination create form */}
                                        <div className="bg-slate-50 border border-slate-200 p-4.5 rounded-2xl space-y-3">
                                            <h4 className="text-xs font-black text-slate-900 uppercase">Add New Destination</h4>
                                            <form onSubmit={handleCreateDestination} className="space-y-2.5 text-[10px]">
                                                <input
                                                    type="text"
                                                    placeholder="Destination Name"
                                                    value={destForm.destinationName}
                                                    onChange={(e) => setDestForm({ ...destForm, destinationName: e.target.value })}
                                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none"
                                                    required
                                                />
                                                <div className="grid grid-cols-2 gap-2">
                                                    <input
                                                        type="text"
                                                        placeholder="State"
                                                        value={destForm.state}
                                                        onChange={(e) => setDestForm({ ...destForm, state: e.target.value })}
                                                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none"
                                                        required
                                                    />
                                                    <input
                                                        type="text"
                                                        placeholder="Country"
                                                        value={destForm.country}
                                                        onChange={(e) => setDestForm({ ...destForm, country: e.target.value })}
                                                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none"
                                                        required
                                                    />
                                                </div>
                                                <div className="grid grid-cols-2 gap-2">
                                                    <select
                                                        value={destForm.category}
                                                        onChange={(e) => setDestForm({ ...destForm, category: e.target.value })}
                                                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none"
                                                    >
                                                        <option value="beach">🏖️ Beach</option>
                                                        <option value="adventure">🧗 Adventure</option>
                                                        <option value="nature">🍃 Nature</option>
                                                        <option value="historical">🏛️ Historical</option>
                                                    </select>
                                                    <input
                                                        type="number"
                                                        placeholder="Budget (₹)"
                                                        value={destForm.estimatedBudget}
                                                        onChange={(e) => setDestForm({ ...destForm, estimatedBudget: e.target.value })}
                                                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none"
                                                        required
                                                    />
                                                </div>
                                                <input
                                                    type="text"
                                                    placeholder="Best Season"
                                                    value={destForm.bestSeason}
                                                    onChange={(e) => setDestForm({ ...destForm, bestSeason: e.target.value })}
                                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none"
                                                    required
                                                />
                                                <textarea
                                                    placeholder="Brief description description..."
                                                    value={destForm.description}
                                                    onChange={(e) => setDestForm({ ...destForm, description: e.target.value })}
                                                    rows="2"
                                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none"
                                                    required
                                                ></textarea>
                                                
                                                <button type="submit" className="w-full py-2 bg-blue-600 hover:bg-blue-755 text-white font-extrabold rounded-lg text-xs">
                                                    Register Destination
                                                </button>
                                            </form>
                                        </div>
                                    </div>
                                )}

                                {activeTab === "blogs" && (
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                        {/* List blogs */}
                                        <div className="lg:col-span-2 space-y-3 max-h-[400px] overflow-y-auto pr-2">
                                            {blogs.map(b => (
                                                <div key={b._id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center text-xs font-bold">
                                                    <div>
                                                        <h4 className="text-slate-900 font-black">{b.title}</h4>
                                                        <span className="text-[10px] text-slate-400 block mt-0.5">Author: {b.author} | Spot: {b.destination}</span>
                                                    </div>
                                                    <button onClick={() => handleDeleteBlog(b._id)} className="text-rose-500 hover:text-rose-700 text-[10px] font-black uppercase">
                                                        Delete Post
                                                    </button>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Blog author form */}
                                        <div className="bg-slate-50 border border-slate-200 p-4.5 rounded-2xl space-y-3">
                                            <h4 className="text-xs font-black text-slate-900 uppercase">Write Travel Blog</h4>
                                            <form onSubmit={handleCreateBlog} className="space-y-2.5 text-[10px]">
                                                <input
                                                    type="text"
                                                    placeholder="Blog Title"
                                                    value={blogForm.title}
                                                    onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none"
                                                    required
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="Associated Destination"
                                                    value={blogForm.destination}
                                                    onChange={(e) => setBlogForm({ ...blogForm, destination: e.target.value })}
                                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none"
                                                    required
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="Author Name"
                                                    value={blogForm.author}
                                                    onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
                                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none"
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="Image URL"
                                                    value={blogForm.imageUrl}
                                                    onChange={(e) => setBlogForm({ ...blogForm, imageUrl: e.target.value })}
                                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none"
                                                />
                                                <textarea
                                                    placeholder="Write blog text logs..."
                                                    value={blogForm.content}
                                                    onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                                                    rows="3"
                                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none"
                                                    required
                                                ></textarea>

                                                <button type="submit" className="w-full py-2 bg-blue-600 hover:bg-blue-755 text-white font-extrabold rounded-lg text-xs">
                                                    Post Travel Blog
                                                </button>
                                            </form>
                                        </div>
                                    </div>
                                )}

                                {activeTab === "logs" && (
                                    <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                                        {(stats.adminLogs || []).length === 0 ? (
                                            <p className="text-xs text-slate-400 font-semibold py-4 text-center">No action logs tracked in SQLite Audit Database.</p>
                                        ) : (
                                            (stats.adminLogs || []).map(l => (
                                                <div key={l.id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center text-xs font-bold">
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <span className="px-2 py-0.5 bg-blue-500/10 text-blue-600 text-[8px] font-black uppercase rounded-full">{l.action_type}</span>
                                                            <span className="text-slate-900 font-black">{l.admin_email}</span>
                                                        </div>
                                                        <p className="text-[10px] text-slate-500 mt-1 font-semibold leading-normal">{l.details}</p>
                                                    </div>
                                                    <span className="text-[9px] text-slate-400 font-bold uppercase shrink-0">{new Date(l.timestamp).toLocaleString()}</span>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                )}

                            </div>

                        </div>
                    )
                )}

            </main>
        </div>
    );
};

export default AdminDashboard;

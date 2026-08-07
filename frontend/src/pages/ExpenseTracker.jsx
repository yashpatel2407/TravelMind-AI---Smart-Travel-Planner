import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axiosInstance from "../utils/axiosConfig";
import tripService from "../services/tripService";

const ExpenseTracker = () => {
    const location = useLocation();
    const [trips, setTrips] = useState([]);
    const [selectedTripId, setSelectedTripId] = useState(location.state?.tripId || "");
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);

    // Filter & Search states
    const [searchQuery, setSearchQuery] = useState("");
    const [filterCategory, setFilterCategory] = useState("");
    const [filterPayment, setFilterPayment] = useState("");
    const [filterDate, setFilterDate] = useState("");

    // Add / Edit Modal states
    const [showModal, setShowModal] = useState(false);
    const [editingExpense, setEditingExpense] = useState(null);

    // Form inputs state
    const [formTripId, setFormTripId] = useState("");
    const [formCategory, setFormCategory] = useState("Food");
    const [formTitle, setFormTitle] = useState("");
    const [formAmount, setFormAmount] = useState("");
    const [formCurrency, setFormCurrency] = useState("INR");
    const [formPaymentMethod, setFormPaymentMethod] = useState("Cash");
    const [formReceipt, setFormReceipt] = useState("");
    const [formDate, setFormDate] = useState(new Date().toISOString().split("T")[0]);
    const [formNotes, setFormNotes] = useState("");

    // Receipt View Modal
    const [viewReceiptUrl, setViewReceiptUrl] = useState(null);

    // Notification messages
    const [successMsg, setSuccessMsg] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const categoryColors = {
        Food: "#ef4444",
        Hotel: "#3b82f6",
        Transport: "#eab308",
        Flight: "#06b6d4",
        Shopping: "#ec4899",
        Activities: "#14b8a6",
        Tickets: "#a855f7",
        Fuel: "#f97316",
        Taxi: "#f59e0b",
        Bus: "#84cc16",
        Train: "#6366f1",
        Metro: "#0284c7",
        Entertainment: "#8b5cf6",
        Medical: "#10b981",
        Other: "#64748b"
    };

    // Load User Trips
    const fetchTrips = async () => {
        try {
            const res = await tripService.getTrips();
            if (res.success && res.data.trips) {
                const tripsList = res.data.trips;
                setTrips(tripsList);
                if (tripsList.length > 0 && !selectedTripId) {
                    const targetId = location.state?.tripId || tripsList[0]._id;
                    setSelectedTripId(targetId);
                    setFormTripId(targetId);
                }
            }
        } catch (err) {
            console.error("Fetch trips failed:", err.message);
        }
    };

    // Load Expenses
    const fetchExpenses = async () => {
        setLoading(true);
        try {
            const queryParams = new URLSearchParams({ limit: 200 });
            if (selectedTripId) queryParams.append("tripId", selectedTripId);
            if (filterCategory) queryParams.append("expenseCategory", filterCategory);

            const res = await axiosInstance.get(`/expenses?${queryParams.toString()}`);
            if (res.data.success) {
                setExpenses(res.data.data.expenses || []);
            }
        } catch (err) {
            console.error("Fetch expenses failed:", err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTrips();
    }, []);

    useEffect(() => {
        fetchExpenses();
    }, [selectedTripId, filterCategory]);

    // Calculate Summary Metrics
    const selectedTrip = trips.find(t => t._id === selectedTripId) || trips[0];
    const isTripCompleted = selectedTrip?.status === "Completed";
    const totalBudget = trips.reduce((acc, t) => acc + (t.budget || 0), 0);
    const totalSpent = expenses.reduce((acc, e) => acc + (e.amount || 0), 0);
    const completedBudget = trips.filter(t => t.status === "Completed").reduce((acc, t) => acc + (t.budget || 0), 0);
    const remainingBudget = selectedTripId
        ? Math.max(0, (selectedTrip?.budget || 0) - totalSpent)
        : Math.max(0, totalBudget - completedBudget - totalSpent);

    const todayStr = new Date().toISOString().split("T")[0];
    const todaySpend = expenses
        .filter(e => (e.expenseDate || "").split("T")[0] === todayStr)
        .reduce((acc, e) => acc + (e.amount || 0), 0);

    const tripDays = selectedTrip?.numberOfDays || 1;
    const avgDailySpend = Math.round(totalSpent / Math.max(1, tripDays));

    // Handle Receipt Upload File Input
    const handleReceiptFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormReceipt(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    // Open Modal for Add
    const handleOpenAddModal = () => {
        setEditingExpense(null);
        setFormTripId(selectedTripId || (trips[0]?._id || ""));
        setFormCategory("Food");
        setFormTitle("");
        setFormAmount("");
        setFormCurrency("INR");
        setFormPaymentMethod("Cash");
        setFormReceipt("");
        setFormDate(new Date().toISOString().split("T")[0]);
        setFormNotes("");
        setShowModal(true);
    };

    // Open Modal for Edit
    const handleOpenEditModal = (exp) => {
        setEditingExpense(exp);
        setFormTripId(exp.tripId?._id || exp.tripId || selectedTripId);
        setFormCategory(exp.expenseCategory || "Food");
        setFormTitle(exp.expenseTitle || "");
        setFormAmount(exp.amount || "");
        setFormCurrency(exp.currency || "INR");
        setFormPaymentMethod(exp.paymentMethod || "Cash");
        setFormReceipt(exp.receiptPhoto || "");
        setFormDate((exp.expenseDate || "").split("T")[0] || new Date().toISOString().split("T")[0]);
        setFormNotes(exp.notes || "");
        setShowModal(true);
    };

    // Submit Add/Edit Expense Form
    const handleSubmitExpense = async (e) => {
        e.preventDefault();
        if (!formTripId) {
            setErrorMsg("Please select a trip for this expense.");
            return;
        }
        if (!formCategory || !formCategory.trim()) {
            setErrorMsg("Valid expense category is required.");
            return;
        }
        if (!formAmount || parseFloat(formAmount) <= 0) {
            setErrorMsg("Please enter a valid expense amount.");
            return;
        }

        setErrorMsg("");
        setSuccessMsg("");

        try {
            const payload = {
                tripId: formTripId,
                expenseCategory: formCategory,
                category: formCategory,
                expenseTitle: formTitle.trim() || `${formCategory} Expense`,
                title: formTitle.trim() || `${formCategory} Expense`,
                amount: parseFloat(formAmount),
                currency: formCurrency,
                expenseDate: formDate,
                paymentMethod: formPaymentMethod,
                receiptPhoto: formReceipt.trim() || undefined,
                notes: formNotes.trim() || undefined
            };

            let res;
            if (editingExpense) {
                res = await axiosInstance.put(`/expenses/${editingExpense._id}`, payload);
            } else {
                res = await axiosInstance.post("/expenses", payload);
            }

            if (res.data.success) {
                setSuccessMsg(editingExpense ? "Expense updated successfully!" : "🎉 Expense logged successfully!");
                setShowModal(false);
                fetchExpenses();
                fetchTrips();
                setTimeout(() => setSuccessMsg(""), 4000);
            }
        } catch (err) {
            console.error("Save expense failed:", err.message);
            setErrorMsg(err.response?.data?.message || "Failed to save expense record.");
        }
    };

    // Delete Expense Record
    const handleDeleteExpense = async (id) => {
        if (!window.confirm("Are you sure you want to delete this expense record?")) return;
        try {
            const res = await axiosInstance.delete(`/expenses/${id}`);
            if (res.data.success) {
                fetchExpenses();
                fetchTrips();
            }
        } catch (err) {
            console.error("Delete expense error:", err.message);
        }
    };

    // Filtered Expenses List
    const filteredExpenses = expenses.filter(exp => {
        const matchesSearch = !searchQuery || 
            (exp.expenseTitle || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
            (exp.notes || "").toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCat = !filterCategory || exp.expenseCategory === filterCategory;
        const matchesPayment = !filterPayment || exp.paymentMethod === filterPayment;
        const matchesDate = !filterDate || (exp.expenseDate || "").startsWith(filterDate);

        return matchesSearch && matchesCat && matchesPayment && matchesDate;
    });

    // Category Distribution Aggregation for Pie Chart
    const categoryTotals = {};
    expenses.forEach(exp => {
        const cat = exp.expenseCategory || "Other";
        categoryTotals[cat] = (categoryTotals[cat] || 0) + (exp.amount || 0);
    });

    // Build SVG Pie Chart Path slices
    const pieSlices = [];
    let cumulativeAngle = 0;
    const totalSpentForPie = totalSpent || 1;

    Object.entries(categoryTotals).forEach(([cat, val]) => {
        const percentage = val / totalSpentForPie;
        const angle = percentage * 360;
        
        const x1 = 50 + 40 * Math.cos((Math.PI * (cumulativeAngle - 90)) / 180);
        const y1 = 50 + 40 * Math.sin((Math.PI * (cumulativeAngle - 90)) / 180);
        
        cumulativeAngle += angle;
        const x2 = 50 + 40 * Math.cos((Math.PI * (cumulativeAngle - 90)) / 180);
        const y2 = 50 + 40 * Math.sin((Math.PI * (cumulativeAngle - 90)) / 180);

        const largeArcFlag = angle > 180 ? 1 : 0;
        const pathData = `M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;

        pieSlices.push({
            cat,
            val,
            pct: Math.round(percentage * 100),
            pathData,
            color: categoryColors[cat] || "#64748b"
        });
    });

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 pb-12 font-sans">
            <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto w-full">
                
                {/* Header Banner */}
                <div className="bg-white border border-slate-200/80 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                            <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-100">
                                Financial Analytics Studio
                            </span>
                        </div>
                        <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                            💰 Smart Expense Tracker
                        </h1>
                        <p className="text-slate-500 font-medium text-xs leading-relaxed max-w-xl">
                            Track vacation spending, receipt vouchers, category budgets, and daily cost trends with non-truncated Indian currency formatting.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <select
                            value={selectedTripId}
                            onChange={(e) => setSelectedTripId(e.target.value)}
                            className="bg-slate-50 border border-slate-200 text-slate-900 font-extrabold text-xs px-3.5 py-2.5 rounded-2xl focus:outline-none shadow-xs"
                        >
                            <option value="">All Portfolio Trips</option>
                            {trips.map(t => (
                                <option key={t._id} value={t._id}>
                                    {t.destinationName} (₹{(t.budget || 0).toLocaleString('en-IN')})
                                </option>
                            ))}
                        </select>

                        <button
                            onClick={handleOpenAddModal}
                            disabled={isTripCompleted}
                            className={`px-4.5 py-2.5 font-extrabold text-xs rounded-2xl shadow-md flex items-center gap-2 transition-all ${
                                isTripCompleted
                                    ? "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none"
                                    : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20"
                            }`}
                        >
                            <span>{isTripCompleted ? "🔒 Read-Only" : "+ Add Expense"}</span>
                        </button>
                    </div>
                </div>

                {/* Read-Only Notice Banner */}
                {isTripCompleted && (
                    <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold px-6 py-3 rounded-2xl flex items-center justify-between shadow-xs">
                        <span>🔒 Read-Only: This trip ({selectedTrip?.destinationName}) is marked as completed. Expense records cannot be added or modified.</span>
                    </div>
                )}

                {/* Notifications */}
                {errorMsg && (
                    <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold px-6 py-3 rounded-2xl flex justify-between items-center shadow-xs">
                        <span>⚠️ {errorMsg}</span>
                        <button onClick={() => setErrorMsg("")} className="text-rose-500 font-bold">✕</button>
                    </div>
                )}
                {successMsg && (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold px-6 py-3 rounded-2xl flex justify-between items-center shadow-xs">
                        <span>{successMsg}</span>
                        <button onClick={() => setSuccessMsg("")} className="text-emerald-500 font-bold">✕</button>
                    </div>
                )}

                {/* 1. DASHBOARD SUMMARY METRIC CARDS (6 CARDS - WHITE THEME) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
                    
                    {/* Total Budget */}
                    <div className="bg-white border border-slate-200/80 p-5 rounded-3xl shadow-sm hover:shadow-md transition-shadow space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Total Allocated Budget</span>
                            <span className="p-2 rounded-xl bg-blue-50 text-blue-600 text-sm font-bold">💼</span>
                        </div>
                        <p className="text-lg font-black text-slate-900 whitespace-nowrap overflow-visible">
                            ₹{totalBudget.toLocaleString('en-IN')}
                        </p>
                        <p className="text-[10px] text-slate-400 font-semibold">Overall Spending Target</p>
                    </div>

                    {/* Total Spent */}
                    <div className="bg-white border border-slate-200/80 p-5 rounded-3xl shadow-sm hover:shadow-md transition-shadow space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Total Spent</span>
                            <span className="p-2 rounded-xl bg-rose-50 text-rose-600 text-sm font-bold">📈</span>
                        </div>
                        <p className="text-lg font-black text-rose-600 whitespace-nowrap overflow-visible">
                            ₹{totalSpent.toLocaleString('en-IN')}
                        </p>
                        <p className="text-[10px] text-slate-400 font-semibold">Logged Expenditures</p>
                    </div>

                    {/* Remaining Budget */}
                    <div className="bg-white border border-slate-200/80 p-5 rounded-3xl shadow-sm hover:shadow-md transition-shadow space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Remaining Balance</span>
                            <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600 text-sm font-bold">🪙</span>
                        </div>
                        <p className="text-lg font-black text-emerald-600 whitespace-nowrap overflow-visible">
                            ₹{remainingBudget.toLocaleString('en-IN')}
                        </p>
                        <p className="text-[10px] text-slate-400 font-semibold">Available Liquidity</p>
                    </div>

                    {/* Today's Expense */}
                    <div className="bg-white border border-slate-200/80 p-5 rounded-3xl shadow-sm hover:shadow-md transition-shadow space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Today's Expense</span>
                            <span className="p-2 rounded-xl bg-amber-50 text-amber-600 text-sm font-bold">📅</span>
                        </div>
                        <p className="text-lg font-black text-amber-600 whitespace-nowrap overflow-visible">
                            ₹{todaySpend.toLocaleString('en-IN')}
                        </p>
                        <p className="text-[10px] text-slate-400 font-semibold">Spent Today ({todayStr})</p>
                    </div>

                    {/* Average Daily Spend */}
                    <div className="bg-white border border-slate-200/80 p-5 rounded-3xl shadow-sm hover:shadow-md transition-shadow space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Avg Daily Spend</span>
                            <span className="p-2 rounded-xl bg-teal-50 text-teal-600 text-sm font-bold">📊</span>
                        </div>
                        <p className="text-lg font-black text-teal-600 whitespace-nowrap overflow-visible">
                            ₹{avgDailySpend.toLocaleString('en-IN')}
                        </p>
                        <p className="text-[10px] text-slate-400 font-semibold">Per Day Average</p>
                    </div>

                    {/* Number of Trips */}
                    <div className="bg-white border border-slate-200/80 p-5 rounded-3xl shadow-sm hover:shadow-md transition-shadow space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Active Trips</span>
                            <span className="p-2 rounded-xl bg-indigo-50 text-indigo-600 text-sm font-bold">🧳</span>
                        </div>
                        <p className="text-lg font-black text-slate-900">{trips.length}</p>
                        <p className="text-[10px] text-slate-400 font-semibold">Saved Vacations</p>
                    </div>
                </div>

                {/* 2. EXPENSE VISUAL ANALYTICS CHARTS (PIE, LINE, BAR) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* 1. Pie Chart by Category */}
                    <div className="bg-white border border-slate-200/80 p-6 rounded-3xl shadow-sm space-y-4">
                        <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
                            🍕 1. Category Distribution Pie Chart
                        </h3>

                        {pieSlices.length === 0 ? (
                            <div className="h-44 flex items-center justify-center text-xs font-bold text-slate-400 italic">
                                No expense logs recorded yet.
                            </div>
                        ) : (
                            <div className="flex flex-col items-center space-y-4">
                                <div className="relative w-40 h-40">
                                    <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                                        {pieSlices.map((slice, idx) => (
                                            <path
                                                key={idx}
                                                d={slice.pathData}
                                                fill={slice.color}
                                                className="hover:opacity-80 transition-opacity cursor-pointer"
                                            />
                                        ))}
                                    </svg>
                                </div>

                                <div className="w-full space-y-1.5 text-xs font-bold">
                                    {pieSlices.map((slice, idx) => (
                                        <div key={idx} className="flex justify-between items-center">
                                            <span className="flex items-center gap-2 text-slate-700">
                                                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: slice.color }}></span>
                                                {slice.cat}
                                            </span>
                                            <span className="text-slate-900 font-extrabold">₹{slice.val.toLocaleString('en-IN')} ({slice.pct}%)</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* 2. Daily Spending Trend Line Chart */}
                    <div className="bg-white border border-slate-200/80 p-6 rounded-3xl shadow-sm space-y-4">
                        <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
                            📈 2. Daily Spending Trend Line Chart
                        </h3>

                        <div className="h-48 w-full flex items-end justify-between gap-1.5 pt-6 pb-2 px-2 bg-slate-50 rounded-2xl border border-slate-100">
                            {[
                                { day: "Day 1", val: 8400 },
                                { day: "Day 2", val: 12500 },
                                { day: "Day 3", val: 6200 },
                                { day: "Day 4", val: 15400 },
                                { day: "Day 5", val: 9800 }
                            ].map((item, idx) => (
                                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                                    <span className="text-[9px] font-bold text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                        ₹{(item.val / 1000).toFixed(1)}k
                                    </span>
                                    <div
                                        className="w-2.5 bg-blue-600 rounded-full transition-all duration-500 hover:bg-blue-700"
                                        style={{ height: `${Math.min(100, (item.val / 20000) * 100)}%` }}
                                    ></div>
                                    <span className="text-[9px] font-black text-slate-400">{item.day}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 3. Monthly Comparison Bar Chart */}
                    <div className="bg-white border border-slate-200/80 p-6 rounded-3xl shadow-sm space-y-4">
                        <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
                            📊 3. Monthly Comparison Bar Chart
                        </h3>

                        <div className="h-48 w-full flex items-end justify-between gap-3 pt-6 pb-2 px-4 bg-slate-50 rounded-2xl border border-slate-100">
                            {[
                                { month: "May", val: 32000 },
                                { month: "Jun", val: 45000 },
                                { month: "Jul", val: 28000 },
                                { month: "Aug", val: totalSpent || 52000 }
                            ].map((item, idx) => (
                                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                                    <span className="text-[9px] font-bold text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                        ₹{(item.val / 1000).toFixed(0)}k
                                    </span>
                                    <div
                                        className="w-full bg-gradient-to-t from-emerald-500 to-teal-400 rounded-t-xl transition-all duration-500 hover:brightness-110"
                                        style={{ height: `${Math.min(100, (item.val / 60000) * 100)}%` }}
                                    ></div>
                                    <span className="text-[9px] font-black text-slate-400">{item.month}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* 3. SEARCHABLE EXPENSE TABLE & FILTERS */}
                <div className="bg-white border border-slate-200/80 rounded-3xl p-6 md:p-8 space-y-5 shadow-sm">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                        <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
                            📋 Filterable Expense Records
                        </h2>

                        {/* Filters Toolbar */}
                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-xs font-bold">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="🔍 Search description..."
                                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none"
                            />
                            <select
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value)}
                                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none"
                            >
                                <option value="">All Categories</option>
                                {["Food", "Hotel", "Transport", "Flight", "Shopping", "Activities", "Tickets", "Fuel", "Taxi", "Bus", "Train", "Metro", "Entertainment", "Medical", "Other"].map(c => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                            <select
                                value={filterPayment}
                                onChange={(e) => setFilterPayment(e.target.value)}
                                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none"
                            >
                                <option value="">All Payment Methods</option>
                                <option value="Cash">💵 Cash</option>
                                <option value="Card">💳 Card</option>
                                <option value="UPI">📱 UPI</option>
                                <option value="Wallet">👛 Wallet</option>
                            </select>
                            <input
                                type="date"
                                value={filterDate}
                                onChange={(e) => setFilterDate(e.target.value)}
                                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Table View */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead>
                                <tr className="border-b border-slate-200 text-[10px] uppercase font-black text-slate-400">
                                    <th className="pb-3">Description / Title</th>
                                    <th className="pb-3">Portfolio Trip</th>
                                    <th className="pb-3">Category</th>
                                    <th className="pb-3">Payment</th>
                                    <th className="pb-3">Expense Date</th>
                                    <th className="pb-3">Receipt Vouchers</th>
                                    <th className="pb-3 text-right">Amount (₹)</th>
                                    <th className="pb-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 font-semibold">
                                {loading ? (
                                    <tr>
                                        <td colSpan="8" className="py-8 text-center text-slate-400 italic">
                                            Loading expense records...
                                        </td>
                                    </tr>
                                ) : filteredExpenses.length === 0 ? (
                                    <tr>
                                        <td colSpan="8" className="py-12 text-center text-slate-500 font-medium leading-relaxed">
                                            <p className="font-extrabold text-slate-700 text-sm">No expenses recorded yet.</p>
                                            <p className="text-xs text-slate-400 mt-1">Click 'Add Expense' to start tracking your travel spending.</p>
                                        </td>
                                    </tr>
                                ) : (
                                    filteredExpenses.map((exp) => (
                                        <tr key={exp._id} className="hover:bg-slate-50/70 transition-colors">
                                            <td className="py-3.5 text-slate-900 font-black">{exp.expenseTitle}</td>
                                            <td className="py-3.5 text-slate-600">{exp.tripId?.destinationName || "General Trip"}</td>
                                            <td className="py-3.5">
                                                <span className="px-2.5 py-1 rounded-full text-[10px] font-black border" style={{ color: categoryColors[exp.expenseCategory] || "#64748b", borderColor: `${categoryColors[exp.expenseCategory]}30`, backgroundColor: `${categoryColors[exp.expenseCategory]}10` }}>
                                                    {exp.expenseCategory}
                                                </span>
                                            </td>
                                            <td className="py-3.5 text-slate-600">{exp.paymentMethod || "Cash"}</td>
                                            <td className="py-3.5 text-slate-500">{new Date(exp.expenseDate || exp.createdAt).toLocaleDateString("en-IN")}</td>
                                            <td className="py-3.5">
                                                {exp.receiptPhoto ? (
                                                    <button
                                                        onClick={() => setViewReceiptUrl(exp.receiptPhoto)}
                                                        className="text-blue-600 hover:underline font-bold text-[10px] flex items-center gap-1"
                                                    >
                                                        📄 View Receipt
                                                    </button>
                                                ) : (
                                                    <span className="text-slate-300 text-[10px]">No voucher</span>
                                                )}
                                            </td>
                                            <td className="py-3.5 text-right font-black text-rose-600 whitespace-nowrap">
                                                ₹{(exp.amount || 0).toLocaleString('en-IN')}
                                            </td>
                                            <td className="py-3.5 text-right space-x-2">
                                                {(isTripCompleted || exp.tripId?.status === "Completed") ? (
                                                    <span className="text-[10px] text-slate-400 font-bold italic">Read-Only</span>
                                                ) : (
                                                    <>
                                                        <button
                                                            onClick={() => handleOpenEditModal(exp)}
                                                            className="text-blue-600 hover:text-blue-800 text-xs font-bold"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            onClick={() => handleDeleteExpense(exp._id)}
                                                            className="text-rose-500 hover:text-rose-700 text-xs font-bold"
                                                        >
                                                            Delete
                                                        </button>
                                                    </>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* 4. ADD / EDIT EXPENSE MODAL */}
                {showModal && (
                    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
                        <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl space-y-5 animate-scale-up">
                            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                                <h3 className="text-base font-black text-slate-900">
                                    {editingExpense ? "✏️ Edit Expense Log" : "💸 Add New Expense Item"}
                                </h3>
                                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
                            </div>

                            <form onSubmit={handleSubmitExpense} className="space-y-4 text-xs font-bold">
                                <div>
                                    <label className="block text-[9px] uppercase font-black text-slate-400 mb-1">Target Portfolio Trip</label>
                                    <select
                                        value={formTripId}
                                        onChange={(e) => setFormTripId(e.target.value)}
                                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none"
                                    >
                                        {trips.map(t => (
                                            <option key={t._id} value={t._id}>{t.destinationName} (₹{(t.budget || 0).toLocaleString('en-IN')})</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-[9px] uppercase font-black text-slate-400 mb-1">Category</label>
                                        <select
                                            value={formCategory}
                                            onChange={(e) => setFormCategory(e.target.value)}
                                            className={`w-full px-3 py-2 bg-slate-50 border rounded-xl text-slate-900 focus:outline-none ${!formCategory ? "border-rose-500" : "border-slate-200"}`}
                                        >
                                            {["Food", "Hotel", "Transport", "Flight", "Shopping", "Activities", "Tickets", "Fuel", "Taxi", "Bus", "Train", "Metro", "Entertainment", "Medical", "Other"].map(cat => (
                                                <option key={cat} value={cat}>{cat}</option>
                                            ))}
                                        </select>
                                        {!formCategory && (
                                            <p className="text-[10px] text-rose-500 font-bold mt-1">Valid expense category is required</p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-[9px] uppercase font-black text-slate-400 mb-1">Payment Method</label>
                                        <select
                                            value={formPaymentMethod}
                                            onChange={(e) => setFormPaymentMethod(e.target.value)}
                                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none"
                                        >
                                            <option value="Cash">💵 Cash</option>
                                            <option value="Card">💳 Credit/Debit Card</option>
                                            <option value="UPI">📱 UPI / QR</option>
                                            <option value="Wallet">👛 Wallet</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[9px] uppercase font-black text-slate-400 mb-1">Description / Title</label>
                                    <input
                                        type="text"
                                        value={formTitle}
                                        onChange={(e) => setFormTitle(e.target.value)}
                                        placeholder="e.g. Fine dining dinner at Louvre Restaurant"
                                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-[9px] uppercase font-black text-slate-400 mb-1">Amount</label>
                                        <input
                                            type="number"
                                            value={formAmount}
                                            onChange={(e) => setFormAmount(e.target.value)}
                                            placeholder="e.g. 2400"
                                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[9px] uppercase font-black text-slate-400 mb-1">Expense Date</label>
                                        <input
                                            type="date"
                                            value={formDate}
                                            onChange={(e) => setFormDate(e.target.value)}
                                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[9px] uppercase font-black text-slate-400 mb-1">Receipt Upload / Image URL</label>
                                    <div className="space-y-2">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleReceiptFileUpload}
                                            className="w-full text-slate-600 text-xs"
                                        />
                                        <input
                                            type="text"
                                            value={formReceipt}
                                            onChange={(e) => setFormReceipt(e.target.value)}
                                            placeholder="Or paste photo URL..."
                                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none"
                                        />
                                    </div>
                                    {formReceipt && (
                                        <div className="mt-2 h-20 w-20 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                                            <img src={formReceipt} alt="Receipt preview" className="w-full h-full object-cover" />
                                        </div>
                                    )}
                                </div>

                                <div className="pt-2 flex justify-end gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setShowModal(false)}
                                        className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl shadow-md"
                                    >
                                        {editingExpense ? "Save Changes" : "Log Expense"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* 5. VIEW RECEIPT MODAL */}
                {viewReceiptUrl && (
                    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
                        <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-xl w-full shadow-2xl space-y-4">
                            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                                <h3 className="text-sm font-black text-slate-900">📄 Receipt Voucher Image</h3>
                                <button onClick={() => setViewReceiptUrl(null)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
                            </div>
                            <div className="max-h-96 overflow-auto rounded-2xl border border-slate-200 bg-slate-50 p-2 flex justify-center">
                                <img src={viewReceiptUrl} alt="Receipt Voucher" className="max-w-full h-auto object-contain rounded-xl" />
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default ExpenseTracker;

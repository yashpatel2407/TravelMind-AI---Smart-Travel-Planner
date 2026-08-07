import React, { useState, useEffect, useRef } from "react";
import {
    WORLDWIDE_DESTINATIONS,
    TRENDING_DESTINATIONS,
    getRecentSearches,
    saveRecentSearch,
    searchIndianLocations,
    getCountryFlagEmoji,
    getCountryCode
} from "../services/api/locationService";

const LocationSelect = ({
    value = "",
    onChange,
    placeholder = "Search worldwide city or destination...",
    label,
    icon = "📍",
    isDark = false,
    className = ""
}) => {
    const [inputValue, setInputValue] = useState(value);
    const [options, setOptions] = useState([]);
    const [recentSearches, setRecentSearches] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);

    const containerRef = useRef(null);
    const inputRef = useRef(null);
    const debounceTimer = useRef(null);
    const abortControllerRef = useRef(null);

    // Sync input value with prop
    useEffect(() => {
        setInputValue(value || "");
    }, [value]);

    // Load recent searches on mount
    useEffect(() => {
        setRecentSearches(getRecentSearches());
    }, []);

    // Handle outside click to close dropdown
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Perform 250ms debounced search with AbortController cancellation
    const performSearch = (query) => {
        if (debounceTimer.current) clearTimeout(debounceTimer.current);
        if (abortControllerRef.current) abortControllerRef.current.abort();

        if (!query.trim()) {
            setOptions([]);
            setLoading(false);
            return;
        }

        setLoading(true);
        debounceTimer.current = setTimeout(async () => {
            const controller = new AbortController();
            abortControllerRef.current = controller;

            try {
                const results = await searchIndianLocations(query, controller.signal);
                setOptions(results);
            } catch (err) {
                if (err.name !== "CanceledError" && err.name !== "AbortError") {
                    console.warn("Location search error:", err.message);
                }
            } finally {
                setLoading(false);
            }
        }, 250);
    };

    const handleInputChange = (e) => {
        const val = e.target.value;
        setInputValue(val);
        setIsOpen(true);
        setHighlightedIndex(-1);
        performSearch(val);
    };

    const handleSelectOption = (item) => {
        const selectedName = item.name;
        setInputValue(selectedName);
        saveRecentSearch(item);
        setRecentSearches(getRecentSearches());
        setIsOpen(false);
        setHighlightedIndex(-1);

        if (onChange) {
            onChange(selectedName, item);
        }
    };

    // Keyboard Navigation Handler (ArrowUp, ArrowDown, Enter, Escape)
    const handleKeyDown = (e) => {
        if (!isOpen) {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                setIsOpen(true);
            }
            return;
        }

        const currentList = inputValue.trim() ? options : [...recentSearches, ...TRENDING_DESTINATIONS];

        if (e.key === "ArrowDown") {
            e.preventDefault();
            setHighlightedIndex(prev => (prev < currentList.length - 1 ? prev + 1 : 0));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setHighlightedIndex(prev => (prev > 0 ? prev - 1 : currentList.length - 1));
        } else if (e.key === "Enter") {
            e.preventDefault();
            if (highlightedIndex >= 0 && highlightedIndex < currentList.length) {
                handleSelectOption(currentList[highlightedIndex]);
            } else if (inputValue.trim()) {
                handleSelectOption({ name: inputValue.trim(), country: "Worldwide", flag: "🌐", icon: "📍" });
            }
        } else if (e.key === "Escape") {
            setIsOpen(false);
            setHighlightedIndex(-1);
        }
    };

    // Reusable Professional Location Row Renderer (Height: 72px, Flexbox, Full Subtitles, Country Badges)
    const renderLocationRow = (item, idx, isHighlighted, keyPrefix = "opt") => {
        const subtitleParts = [
            item.district && item.district !== item.name ? item.district : null,
            item.state && item.state !== item.name ? item.state : null,
            item.country
        ].filter(Boolean);

        const subtitle = subtitleParts.join(", ") || item.country || "Worldwide";
        const countryCode = item.countryCode || getCountryCode(item.country);
        const flagEmoji = item.flag || getCountryFlagEmoji(item.country);

        return (
            <div
                key={`${keyPrefix}-${item.name}-${idx}`}
                onClick={() => handleSelectOption(item)}
                onMouseEnter={() => setHighlightedIndex(idx)}
                className={`flex items-center justify-between min-h-[72px] px-4 py-3.5 rounded-xl cursor-pointer transition-all border-l-4 ${
                    isHighlighted
                        ? isDark
                            ? "bg-blue-950/70 border-blue-500 text-blue-200 font-bold shadow-xs"
                            : "bg-blue-50/90 border-blue-600 text-blue-900 font-extrabold shadow-xs"
                        : isDark
                            ? "bg-transparent border-transparent hover:bg-slate-800/80 text-slate-100"
                            : "bg-transparent border-transparent hover:bg-blue-50/50 text-slate-800"
                }`}
            >
                {/* Left section: Icon + City Name (16px bold) + Full Location Subtitle (13px gray) */}
                <div className="flex items-center gap-3.5 flex-1 min-w-0 pr-3">
                    <span className="text-xl shrink-0 leading-none">{item.icon || "📍"}</span>
                    <div className="flex-1 min-w-0 space-y-0.5">
                        <h4 className={`text-[16px] font-bold break-words whitespace-normal leading-tight tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                            {item.name}
                        </h4>
                        <p className="text-[13px] text-slate-400 font-medium break-words whitespace-normal leading-tight">
                            {subtitle}
                        </p>
                    </div>
                </div>

                {/* Right section: Country Flag Emoji + Fixed 48px Country Code Column */}
                <div className="shrink-0 w-[48px] flex flex-col items-center justify-center text-center">
                    <span className="text-xl leading-none">{flagEmoji}</span>
                    <span className="text-[10px] font-black uppercase text-slate-400 tracking-tighter mt-1">
                        {countryCode}
                    </span>
                </div>
            </div>
        );
    };

    return (
        <div ref={containerRef} className={`relative w-full ${className}`}>
            {label && (
                <label className={`block mb-1.5 text-xs font-bold uppercase tracking-wider ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                    {label}
                </label>
            )}

            {/* Input Element (Disables Browser Autofill) */}
            <div className="relative flex items-center">
                <span className="absolute left-3.5 text-base pointer-events-none">{icon}</span>
                <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={handleInputChange}
                    onFocus={() => setIsOpen(true)}
                    onKeyDown={handleKeyDown}
                    placeholder={placeholder}
                    autoComplete="off"
                    spellCheck={false}
                    autoCorrect="off"
                    autoCapitalize="off"
                    data-lpignore="true"
                    className={`w-full pl-10 pr-10 py-3 rounded-2xl text-xs font-bold transition-all focus:outline-none ${
                        isDark
                            ? "bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:border-blue-500 shadow-inner"
                            : "bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:bg-white shadow-xs"
                    }`}
                />
                {inputValue && (
                    <button
                        type="button"
                        onClick={() => {
                            setInputValue("");
                            setOptions([]);
                            if (onChange) onChange("", null);
                            inputRef.current?.focus();
                        }}
                        className="absolute right-3 text-slate-400 hover:text-slate-600 text-xs font-bold"
                    >
                        ✕
                    </button>
                )}
            </div>

            {/* Professional Autocomplete Dropdown Menu (Expanded Width: min-w-[420px-480px]) */}
            {isOpen && (
                <div
                    className={`absolute left-0 min-w-[320px] sm:min-w-[440px] md:min-w-[480px] w-full max-w-[90vw] mt-2 z-50 rounded-2xl shadow-2xl border max-h-[380px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300 p-2 animate-fade-in ${
                        isDark
                            ? "bg-slate-900 border-slate-800 text-slate-100 divide-slate-800/60"
                            : "bg-white border-slate-200 text-slate-800 divide-slate-100"
                    }`}
                >
                    {loading ? (
                        /* Loading Skeleton */
                        <div className="p-3 space-y-2.5">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex items-center gap-3 animate-pulse">
                                    <div className="w-8 h-8 rounded-xl bg-slate-200/60 shrink-0"></div>
                                    <div className="space-y-1.5 flex-1">
                                        <div className="h-3 bg-slate-200/80 rounded-md w-1/2"></div>
                                        <div className="h-2 bg-slate-200/60 rounded-md w-3/4"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : inputValue.trim() ? (
                        /* Active Search Results */
                        options.length === 0 ? (
                            <div className="p-6 text-center text-xs font-semibold text-slate-400 italic">
                                No matching destinations found.
                            </div>
                        ) : (
                            <div className="space-y-1">
                                {options.map((item, idx) => renderLocationRow(item, idx, highlightedIndex === idx, "search"))}
                            </div>
                        )
                    ) : (
                        /* Empty Input State: Recent & Trending Destinations */
                        <div className="space-y-3 p-1">
                            {/* Recent Searches */}
                            {recentSearches.length > 0 && (
                                <div className="space-y-1">
                                    <div className="px-3 py-1.5 text-[10px] font-black uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                                        <span>🕒 Recent Searches</span>
                                    </div>
                                    {recentSearches.map((item, idx) => renderLocationRow(item, idx, highlightedIndex === idx, "recent"))}
                                </div>
                            )}

                            {/* Trending Worldwide Destinations */}
                            <div className="space-y-1">
                                <div className="px-3 py-1.5 text-[10px] font-black uppercase text-blue-600 tracking-wider flex items-center gap-1.5">
                                    <span>🔥 Trending Worldwide</span>
                                </div>
                                <div className="space-y-1">
                                    {TRENDING_DESTINATIONS.map((item, idx) => {
                                        const actualIndex = recentSearches.length + idx;
                                        return renderLocationRow(item, actualIndex, highlightedIndex === actualIndex, "trending");
                                    })}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default LocationSelect;

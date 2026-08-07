import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CategoryCard = ({ image, name, icon }) => {
    const navigate = useNavigate();
    const [imgError, setImgError] = useState(false);

    const handleCategoryClick = () => {
        navigate("/explorer", { state: { filterCategory: name.toLowerCase() } });
    };

    const fallbackImg = name?.toLowerCase().includes("nature")
        ? "/images/destinations/munnar.jpg"
        : name?.toLowerCase().includes("hill")
        ? "/images/destinations/saputara.jpg"
        : "/images/destinations/fallback-destination.jpg";

    return (
        <button
            onClick={handleCategoryClick}
            className="flex flex-col items-center gap-2.5 group focus:outline-none cursor-pointer"
        >
            {/* Circular Image Container */}
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-slate-200 group-hover:border-blue-600 shadow-sm group-hover:shadow-md transition-all duration-300 transform group-hover:scale-105">
                <img
                    src={imgError ? fallbackImg : (image || fallbackImg)}
                    alt={name}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Overlay with Icon */}
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/35 flex items-center justify-center transition-all duration-300">
                    <span className="text-2xl text-white drop-shadow-sm group-hover:scale-110 transition-transform">
                        {icon}
                    </span>
                </div>
            </div>

            {/* Label */}
            <span className="text-xs font-bold text-slate-800 group-hover:text-blue-600 tracking-wide transition-colors">
                {name}
            </span>
        </button>
    );
};

export default CategoryCard;

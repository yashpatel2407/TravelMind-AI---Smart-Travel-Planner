import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDestinationSingleImage } from "../services/destinationImageService";
import { planDestination } from "../utils/plannerHelper";

const DestinationCard = (props) => {
    const {
        id,
        destinationId,
        _id,
        image,
        imageUrl,
        name,
        destinationName,
        city,
        country,
        rating,
        description,
        cost,
        estimatedBudget,
        bestSeason,
        category,
        type,
        coordinates,
        lat,
        lng,
        latitude,
        longitude
    } = props;

    const navigate = useNavigate();

    const resolvedName = destinationName || name || "Destination";
    const resolvedUrl = getDestinationSingleImage(resolvedName, imageUrl || image);
    const [imgError, setImgError] = useState(false);

    const handlePlan = (e) => {
        if (e) {
            e.stopPropagation();
            e.preventDefault();
        }
        planDestination(props, navigate);
    };

    return (
        <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between">
            <div>
                {/* Single Local Cover Image */}
                <div className="relative h-[240px] w-full overflow-hidden bg-slate-100">
                    <img
                        src={imgError ? "/images/destinations/udaipur.jpg" : resolvedUrl}
                        alt={resolvedName}
                        loading="lazy"
                        onError={() => setImgError(true)}
                        className="w-full h-[240px] object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent pointer-events-none"></div>
                    
                    {/* Rating Badge */}
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-lg text-xs font-black flex items-center gap-1 shadow-sm text-slate-800">
                        <span className="text-amber-500 text-xs">★</span> {rating || 4.5}
                    </div>

                    {/* Category Tag */}
                    {(type || category) && (
                        <div className="absolute bottom-3 left-3 text-[9px] font-black text-blue-600 bg-white/90 px-2 py-0.5 rounded-md uppercase tracking-wider shadow-xs">
                            {type || category}
                        </div>
                    )}
                </div>

                {/* Content Details */}
                <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between">
                        <h3 className="text-base font-black text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                            {resolvedName}
                        </h3>
                        <span className="text-xs font-bold text-slate-400 shrink-0">
                            {cost === "economy" ? "₹" : cost === "luxury" ? "₹₹₹" : "₹₹"}
                        </span>
                    </div>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 font-medium">
                        {description}
                    </p>
                </div>
            </div>

            {/* Action Button */}
            <div className="p-5 pt-0">
                <button
                    type="button"
                    onClick={handlePlan}
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white border border-transparent rounded-xl text-xs font-black shadow-md shadow-blue-500/20 transition-all duration-200 active:scale-98 flex items-center justify-center gap-1 cursor-pointer"
                >
                    ✨ Plan
                </button>
            </div>
        </div>
    );
};

export default DestinationCard;

import Destination from "../models/Destination.js";
import mongoose from "mongoose";
import { getDynamicCityInfo } from "../services/destinationInfoService.js";
import { getDestinationImageUrl } from "../utils/imageUtils.js";

/**
 * @desc    Search destinations with multi-filters, sorting, and pagination
 * @route   GET /api/destinations/search
 * @access  Public
 */
export const searchDestinations = async (req, res, next) => {
    try {
        const { search, country, state, category, minBudget, maxBudget, season, rating, sort, page = 1, limit = 10 } = req.query;

        const queryObj = {};

        if (search) {
            queryObj.$or = [
                { destinationName: { $regex: search, $options: "i" } },
                { country: { $regex: search, $options: "i" } },
                { state: { $regex: search, $options: "i" } }
            ];
        }

        if (country) queryObj.country = { $regex: country, $options: "i" };
        if (state) queryObj.state = { $regex: state, $options: "i" };
        if (category) queryObj.category = category.toLowerCase().trim();
        if (season) queryObj.bestSeason = { $regex: season, $options: "i" };
        if (rating) queryObj.rating = { $gte: parseFloat(rating) };

        if (minBudget || maxBudget) {
            queryObj.estimatedBudget = {};
            if (minBudget) queryObj.estimatedBudget.$gte = parseFloat(minBudget);
            if (maxBudget) queryObj.estimatedBudget.$lte = parseFloat(maxBudget);
        }

        let sortObj = { rating: -1 };
        if (sort) {
            switch (sort) {
                case "popularity": sortObj = { rating: -1 }; break;
                case "budget": sortObj = { estimatedBudget: 1 }; break;
                case "rating": sortObj = { rating: -1 }; break;
                case "alphabetical": sortObj = { destinationName: 1 }; break;
                default: sortObj = { rating: -1 };
            }
        }

        const pageNum = parseInt(page);
        const limitNum = parseInt(limit);
        const skipNum = (pageNum - 1) * limitNum;

        const total = await Destination.countDocuments(queryObj);
        const destinations = await Destination.find(queryObj).sort(sortObj).skip(skipNum).limit(limitNum);

        const sanitized = destinations.map(d => {
            const obj = d.toObject();
            obj.imageUrl = getDestinationImageUrl(obj.destinationName);
            obj.image = obj.imageUrl;
            return obj;
        });

        return res.json({
            success: true,
            message: "Explorer query results fetched successfully",
            data: { total, page: pageNum, limit: limitNum, pages: Math.ceil(total / limitNum), destinations: sanitized }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get detailed destination by ID or Name (from MongoDB or dynamic master dataset)
 * @route   GET /api/destinations/:id
 * @access  Public
 */
export const getExplorerDestinationById = async (req, res, next) => {
    try {
        const rawId = req.params.id;
        let dest = null;

        if (mongoose.Types.ObjectId.isValid(rawId)) {
            dest = await Destination.findById(rawId);
        }

        if (!dest) {
            const cleanName = decodeURIComponent(rawId).trim();
            dest = await Destination.findOne({ destinationName: { $regex: `^${cleanName}$`, $options: "i" } });
        }

        const cleanName = decodeURIComponent(rawId).trim();
        const dynamicInfo = await getDynamicCityInfo(dest ? dest.destinationName : cleanName);
        const imgUrl = getDestinationImageUrl(dest ? dest.destinationName : cleanName);

        if (!dest) {
            const richData = {
                _id: rawId,
                destinationName: cleanName,
                state: "India",
                country: "India",
                description: `Explore top attractions, hotels, dining, and transit options for ${cleanName}.`,
                estimatedBudget: 15000,
                rating: 4.8,
                bestSeason: "Oct - Mar",
                ...dynamicInfo,
                imageUrl: imgUrl,
                image: imgUrl,
                gallery: [imgUrl, "/images/destinations/fallback-destination.jpg"]
            };

            return res.json({
                success: true,
                message: "Destination travel log retrieved successfully",
                data: richData
            });
        }

        const richData = {
            ...dest.toObject(),
            ...dynamicInfo,
            imageUrl: imgUrl,
            image: imgUrl,
            gallery: [
                imgUrl,
                "/images/destinations/fallback-destination.jpg"
            ]
        };

        return res.json({
            success: true,
            message: "Destination detailed travel log retrieved successfully",
            data: richData
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get fully dynamic city info for any city name (no DB required)
 * @route   GET /api/destinations/dynamic-info?city=Tokyo
 * @access  Public
 */
export const getDynamicCityInfoHandler = async (req, res, next) => {
    try {
        const { city } = req.query;
        if (!city || !city.trim()) {
            res.status(400);
            throw new Error("City name is required.");
        }
        const info = await getDynamicCityInfo(city.trim());
        return res.json({
            success: true,
            message: `Dynamic city info fetched for: ${city}`,
            data: info
        });
    } catch (error) {
        next(error);
    }
};

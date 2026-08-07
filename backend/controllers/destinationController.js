import Destination from "../models/Destination.js";
import axios from "axios";
import mongoose from "mongoose";
import { fetchORSRoute } from "../services/openRouteService.js";
import { fetchLiveOverpassPlaces } from "../services/overpassLiveService.js";
import { getEnrichedRealPlaces } from "../data/fallbackDestinations.js";

/**
 * @desc    Get all destinations with search, filter, sort, paginate
 * @route   GET /api/destinations
 * @access  Public
 */
export const getDestinations = async (req, res, next) => {
    try {
        const { search, destinationName, country, state, category, sort, page = 1, limit = 10 } = req.query;

        // Build search query object
        const queryObj = {};

        // Search parameter checks
        if (search) {
            queryObj.$or = [
                { destinationName: { $regex: search, $options: "i" } },
                { country: { $regex: search, $options: "i" } },
                { state: { $regex: search, $options: "i" } }
            ];
        }
        if (destinationName) {
            queryObj.destinationName = { $regex: destinationName, $options: "i" };
        }
        if (country) {
            queryObj.country = { $regex: country, $options: "i" };
        }
        if (state) {
            queryObj.state = { $regex: state, $options: "i" };
        }
        if (category) {
            queryObj.category = category.toLowerCase();
        }

        // Sorting mapping rules
        let sortObj = { createdAt: -1 }; // default: latest
        if (sort) {
            switch (sort) {
                case "budget":
                    sortObj = { estimatedBudget: 1 };
                    break;
                case "rating":
                    sortObj = { rating: -1 };
                    break;
                case "latest":
                    sortObj = { createdAt: -1 };
                    break;
                case "oldest":
                    sortObj = { createdAt: 1 };
                    break;
                case "alphabetical":
                    sortObj = { destinationName: 1 };
                    break;
                default:
                    sortObj = { createdAt: -1 };
            }
        }

        // Pagination mechanics
        const pageNum = parseInt(page);
        const limitNum = parseInt(limit);
        const skipNum = (pageNum - 1) * limitNum;

        // Execute query
        const total = await Destination.countDocuments(queryObj);
        const destinations = await Destination.find(queryObj)
            .sort(sortObj)
            .skip(skipNum)
            .limit(limitNum);

        return res.json({
            success: true,
            message: "Destinations catalog fetched successfully",
            data: {
                total,
                page: pageNum,
                limit: limitNum,
                pages: Math.ceil(total / limitNum),
                destinations
            }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get single destination details
 * @route   GET /api/destinations/:id
 * @access  Public
 */
export const getDestinationById = async (req, res, next) => {
    try {
        const { id } = req.params;
        let destination = null;

        if (mongoose.Types.ObjectId.isValid(id)) {
            destination = await Destination.findById(id);
        }
        if (!destination) {
            destination = await Destination.findOne({
                destinationName: { $regex: new RegExp(`^${id}$`, "i") }
            });
        }

        if (!destination) {
            res.status(404);
            throw new Error("Destination record not found");
        }

        const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
        const isCacheValid = destination.placesFetchedAt &&
            (Date.now() - new Date(destination.placesFetchedAt).getTime() < SEVEN_DAYS_MS) &&
            destination.attractions?.length > 0;

        if (!isCacheValid) {
            const destName = destination.destinationName;
            const fallbackDb = getEnrichedRealPlaces(destName);
            let livePlaces = null;

            if (destination.latitude && destination.longitude) {
                try {
                    livePlaces = await fetchLiveOverpassPlaces(destName, destination.latitude, destination.longitude);
                } catch (err) {
                    console.warn(`Overpass live fetch notice for ${destName}:`, err.message);
                }
            }

            const rawAttractions = [
                ...(fallbackDb?.attractions || []),
                ...(livePlaces?.attractions || [])
            ];
            const rawHotels = [
                ...(fallbackDb?.hotels || []),
                ...(livePlaces?.hotels || [])
            ];
            const rawRestaurants = [
                ...(fallbackDb?.restaurants || []),
                ...(livePlaces?.restaurants || [])
            ];
            const rawCafes = [
                ...(fallbackDb?.cafes || []),
                ...(livePlaces?.cafes || [])
            ];

            // Deduplicate by name
            const seenAttractions = new Set();
            destination.attractions = rawAttractions.filter(a => {
                const k = (a.name || "").toLowerCase().trim();
                if (!k || seenAttractions.has(k)) return false;
                seenAttractions.add(k);
                return true;
            }).map(a => ({
                name: a.name,
                category: a.category || "Landmark",
                description: a.description || `Historic landmark and cultural point of interest in ${destName}.`,
                openingTime: a.openingTime || a.hours || "09:00 AM - 06:00 PM",
                entryFee: a.entryFee || a.cost || "Free Entry",
                rating: a.rating || 4.8,
                mapsLink: a.mapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a.name + " " + destName)}`,
                photo: a.photo || a.image || `https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80`
            }));

            const seenHotels = new Set();
            destination.hotels = rawHotels.filter(h => {
                const k = (h.name || "").toLowerCase().trim();
                if (!k || seenHotels.has(k)) return false;
                seenHotels.add(k);
                return true;
            }).map(h => ({
                name: h.name,
                type: h.type || "Luxury Hotel",
                price: h.price || h.cost || "₹8,500/night",
                rating: h.rating || 4.7,
                address: h.address || destName,
                mapsLink: h.mapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.name + " " + destName)}`,
                photo: h.photo || h.image || `https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80`
            }));

            const seenRestaurants = new Set();
            destination.restaurants = rawRestaurants.filter(r => {
                const k = (r.name || "").toLowerCase().trim();
                if (!k || seenRestaurants.has(k)) return false;
                seenRestaurants.add(k);
                return true;
            }).map(r => ({
                name: r.name,
                cuisine: r.cuisine || "Local Specialties",
                cost: r.cost || r.price || "₹1,200 for two",
                rating: r.rating || 4.8,
                address: r.address || destName,
                mapsLink: r.mapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.name + " " + destName)}`,
                photo: r.photo || r.image || `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80`
            }));

            const seenCafes = new Set();
            destination.cafes = rawCafes.filter(c => {
                const k = (c.name || "").toLowerCase().trim();
                if (!k || seenCafes.has(k)) return false;
                seenCafes.add(k);
                return true;
            }).map(c => ({
                name: c.name,
                cuisine: c.cuisine || "Coffee & Snacks",
                cost: c.cost || c.price || "₹600 for two",
                rating: c.rating || 4.7,
                address: c.address || destName,
                mapsLink: c.mapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.name + " " + destName)}`,
                photo: c.photo || c.image || `https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80`
            }));

            destination.placesFetchedAt = new Date();
            await destination.save();
        }

        return res.json({
            success: true,
            message: "Destination details retrieved successfully",
            data: destination
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Create a new destination
 * @route   POST /api/destinations
 * @access  Private/Admin
 */
export const createDestination = async (req, res, next) => {
    const { destinationName, state, country, category, description, bestSeason, estimatedBudget, rating, image, latitude, longitude } = req.body;

    try {
        // Prevent duplicate destination names
        const duplicate = await Destination.findOne({ destinationName });
        if (duplicate) {
            res.status(400);
            throw new Error("A destination with this name already exists");
        }

        const destination = await Destination.create({
            destinationName,
            state,
            country,
            category,
            description,
            bestSeason,
            estimatedBudget,
            rating: rating !== undefined ? rating : 4.5,
            image: image || "",
            latitude,
            longitude
        });

        return res.status(201).json({
            success: true,
            message: "Destination created successfully",
            data: destination
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Update a destination
 * @route   PUT /api/destinations/:id
 * @access  Private/Admin
 */
export const updateDestination = async (req, res, next) => {
    try {
        const destination = await Destination.findById(req.params.id);

        if (!destination) {
            res.status(404);
            throw new Error("Destination record not found");
        }

        // Prevent duplicate names on update
        if (req.body.destinationName && req.body.destinationName !== destination.destinationName) {
            const duplicate = await Destination.findOne({ destinationName: req.body.destinationName });
            if (duplicate) {
                res.status(400);
                throw new Error("A destination with this name already exists");
            }
        }

        // Merge fields
        const fields = [
            "destinationName", "state", "country", "category",
            "description", "bestSeason", "estimatedBudget",
            "rating", "image", "latitude", "longitude"
        ];
        fields.forEach(field => {
            if (req.body[field] !== undefined) {
                destination[field] = req.body[field];
            }
        });

        const updatedDestination = await destination.save();

        return res.json({
            success: true,
            message: "Destination updated successfully",
            data: updatedDestination
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Delete a destination
 * @route   DELETE /api/destinations/:id
 * @access  Private/Admin
 */
export const deleteDestination = async (req, res, next) => {
    try {
        const destination = await Destination.findById(req.params.id);

        if (!destination) {
            res.status(404);
            throw new Error("Destination record not found");
        }

        await destination.deleteOne();

        return res.json({
            success: true,
            message: "Destination deleted successfully",
            data: {}
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get top rated destinations (Aggregation 3)
 * @route   GET /api/destinations/stats/top-rated
 * @access  Public
 */
export const getTopRatedDestinations = async (req, res, next) => {
    try {
        // Aggregation pipeline to match high ratings, group/project, and sort
        const stats = await Destination.aggregate([
            {
                $match: { rating: { $gte: 4.5 } }
            },
            {
                $group: {
                    _id: "$category",
                    destinationsCount: { $sum: 1 },
                    averageRating: { $avg: "$rating" },
                    averageEstimatedBudget: { $avg: "$estimatedBudget" },
                    destinationsList: {
                        $push: {
                            id: "$_id",
                            name: "$destinationName",
                            rating: "$rating",
                            country: "$country"
                        }
                    }
                }
            },
            {
                $project: {
                    _id: 0,
                    category: "$_id",
                    destinationsCount: 1,
                    averageRating: { $round: ["$averageRating", 2] },
                    averageEstimatedBudget: { $round: ["$averageEstimatedBudget", 2] },
                    destinationsList: 1
                }
            },
            {
                $sort: { averageRating: -1 }
            }
        ]);

        return res.json({
            success: true,
            message: "Top rated destinations aggregated by category successfully",
            data: stats
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get route calculation using OpenRouteService API with fallback
 * @route   GET /api/destinations/route
 * @access  Public
 */
export const getRouteDetails = async (req, res, next) => {
    const { srcLat, srcLng, dstLat, dstLng, mode = "driving" } = req.query;

    try {
        if (!srcLat || !srcLng || !dstLat || !dstLng) {
            res.status(400);
            throw new Error("Source and destination coordinates are required to compute route");
        }

        const sLat = parseFloat(srcLat);
        const sLng = parseFloat(srcLng);
        const dLat = parseFloat(dstLat);
        const dLng = parseFloat(dstLng);

        const routeProfile = mode === "walking" ? "foot-walking" : "driving-car";
        let route = await fetchORSRoute(sLat, sLng, dLat, dLng, routeProfile);

        if (!route) {
            // OSRM fallback with fast timeout mirrors
            const profile = mode === "walking" ? "foot" : "driving";
            const mirrorUrls = [
                `https://routing.openstreetmap.de/routed-car/route/v1/${profile}/${sLng},${sLat};${dLng},${dLat}?overview=full&geometries=geojson`,
                `https://router.project-osrm.org/route/v1/${profile}/${sLng},${sLat};${dLng},${dLat}?overview=full&geometries=geojson`
            ];

            for (const osrmUrl of mirrorUrls) {
                try {
                    const osrmRes = await axios.get(osrmUrl, { timeout: 3500 });
                    if (osrmRes.data && osrmRes.data.routes && osrmRes.data.routes.length > 0) {
                        const r = osrmRes.data.routes[0];
                        const distKm = (r.distance / 1000).toFixed(1);
                        const durMin = Math.round(r.duration / 60);
                        const hours = Math.floor(durMin / 60);
                        const mins = durMin % 60;
                        const durationStr = hours > 0 ? `${hours} hr${hours > 1 ? "s" : ""} ${mins} min` : `${mins} min`;
                        const coords = r.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
                        route = { distKm, durationStr, coords, profile };
                        break;
                    }
                } catch (e) {
                    console.warn(`[OSRM Mirror Notice] ${osrmUrl} failed: ${e.message}`);
                }
            }
        }

        if (!route) {
            // Guaranteed mathematical Bezier route fallback if external APIs are unreachable
            const R = 6371;
            const deltaLat = (dLat - sLat) * (Math.PI / 180);
            const deltaLon = (dLng - sLng) * (Math.PI / 180);
            const a =
                Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
                Math.cos(sLat * (Math.PI / 180)) * Math.cos(dLat * (Math.PI / 180)) *
                Math.sin(deltaLon / 2) * Math.sin(deltaLon / 2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            const distKm = (R * c * 1.22).toFixed(1);
            const durMin = Math.round((parseFloat(distKm) / 65) * 60);
            const hours = Math.floor(durMin / 60);
            const mins = durMin % 60;
            const durationStr = hours > 0 ? `${hours} hr${hours > 1 ? "s" : ""} ${mins} min` : `${mins} min`;

            const points = [];
            const steps = 30;
            const midLat = (sLat + dLat) / 2 + (dLng - sLng) * 0.05;
            const midLng = (sLng + dLng) / 2 - (dLat - sLat) * 0.05;

            for (let i = 0; i <= steps; i++) {
                const t = i / steps;
                const lat = (1 - t) * (1 - t) * sLat + 2 * (1 - t) * t * midLat + t * t * dLat;
                const lng = (1 - t) * (1 - t) * sLng + 2 * (1 - t) * t * midLng + t * t * dLng;
                points.push([parseFloat(lat.toFixed(5)), parseFloat(lng.toFixed(5))]);
            }

            route = { distKm, durationStr, coords: points, profile: mode };
        }

        return res.json({
            success: true,
            message: "Route details retrieved successfully",
            data: route
        });

    } catch (error) {
        next(error);
    }
};


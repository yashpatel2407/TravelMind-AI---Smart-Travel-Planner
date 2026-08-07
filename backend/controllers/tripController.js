import Trip from "../models/Trip.js";
import Destination from "../models/Destination.js";

/**
 * @desc    Get all trips with filters, sorting, and pagination
 * @route   GET /api/trips
 * @access  Private
 */
export const getTrips = async (req, res, next) => {
    try {
        const { status, travelType, minBudget, maxBudget, sort, page = 1, limit = 10 } = req.query;

        // Build filter object (Non-admins only access their own trips)
        const filterObj = {};
        if (req.user.role !== "Admin") {
            filterObj.userId = req.user._id;
        }

        // Apply filters
        if (status) {
            filterObj.status = status;
        }
        if (travelType) {
            filterObj.travelType = { $regex: travelType, $options: "i" };
        }
        if (minBudget || maxBudget) {
            filterObj.budget = {};
            if (minBudget) filterObj.budget.$gte = parseFloat(minBudget);
            if (maxBudget) filterObj.budget.$lte = parseFloat(maxBudget);
        }

        // Sorting mapping rules
        let sortObj = { createdAt: -1 };
        if (sort) {
            switch (sort) {
                case "budget":
                    sortObj = { budget: 1 };
                    break;
                case "latest":
                    sortObj = { createdAt: -1 };
                    break;
                case "oldest":
                    sortObj = { createdAt: 1 };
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
        const total = await Trip.countDocuments(filterObj);
        const trips = await Trip.find(filterObj)
            .populate("destinationId", "destinationName state country image")
            .sort(sortObj)
            .skip(skipNum)
            .limit(limitNum);

        return res.json({
            success: true,
            message: "Trips list retrieved successfully",
            data: {
                total,
                page: pageNum,
                limit: limitNum,
                pages: Math.ceil(total / limitNum),
                trips
            }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get single trip details
 * @route   GET /api/trips/:id
 * @access  Private
 */
export const getTripById = async (req, res, next) => {
    try {
        const trip = await Trip.findById(req.params.id).populate("destinationId", "destinationName state country image");

        if (!trip) {
            res.status(404);
            throw new Error("Trip record not found");
        }

        // Access control check: Users can only access their own trips unless they are Admin
        if (req.user.role !== "Admin" && trip.userId.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error("Not authorized to access this trip record");
        }

        return res.json({
            success: true,
            message: "Trip details retrieved successfully",
            data: trip
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Create a new trip (supports form input & AI Planner save)
 * @route   POST /api/trips & POST /api/trips/create
 * @access  Private
 */
export const createTrip = async (req, res, next) => {
    const { 
        destinationId: reqDestId, 
        destination, 
        destinationName, 
        sourceLocation,
        tripTitle, 
        startDate, 
        endDate, 
        numberOfDays, 
        budget, 
        travelType, 
        status, 
        notes, 
        itinerary,
        itineraryDays,
        activities,
        weatherForecast
    } = req.body;

    try {
        const targetDestName = destination || destinationName || "Custom Destination";
        let resolvedDestId = reqDestId;

        // If destinationId is missing, attempt lookup or create a destination
        if (!resolvedDestId && targetDestName) {
            let foundDest = await Destination.findOne({
                destinationName: { $regex: new RegExp(`^${targetDestName.trim()}$`, "i") }
            });
            if (!foundDest) {
                foundDest = await Destination.create({
                    destinationName: targetDestName,
                    state: "India",
                    country: "India",
                    category: "general",
                    description: `Exploration trip to ${targetDestName}`,
                    bestSeason: "October to March",
                    estimatedBudget: budget || 15000,
                    rating: 4.8,
                    image: "/images/destinations/goa.svg",
                    latitude: 20.5937,
                    longitude: 78.9629
                });
            }
            resolvedDestId = foundDest._id;
        }

        const start = startDate ? new Date(startDate) : new Date();
        const end = endDate ? new Date(endDate) : new Date(Date.now() + 5 * 24 * 60 * 60 * 1000);
        const days = numberOfDays || Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
        const title = tripTitle || `${targetDestName} Vacation Plan`;
        
        const detailsObj = req.body.itineraryDetails || req.body.activeItinerary || {};
        const compiledItinerary = itinerary || itineraryDays || activities || detailsObj.dailyPlan || [];

        const trip = await Trip.create({
            userId: req.user?._id || "650000000000000000000000",
            destinationId: resolvedDestId || null,
            destinationName: targetDestName,
            sourceLocation: sourceLocation || detailsObj.sourceLocation || "Ahmedabad",
            tripTitle: title,
            startDate: start,
            endDate: end,
            numberOfDays: days,
            budget: parseFloat(budget) || detailsObj.totalEstimatedBudget || 15000,
            travelType: travelType || req.body.travelMode || "Leisure",
            travelersCount: req.body.travelersCount || detailsObj.travelersCount || 1,
            travelerCategory: req.body.travelerCategory || detailsObj.travelerLabel || "1 Adult",
            checklist: req.body.checklist || detailsObj.checklist || [],
            status: status || "Upcoming",
            notes: notes || detailsObj.summary || "",
            imageUrl: req.body.imageUrl || detailsObj.imageUrl || `/images/destinations/${targetDestName.toLowerCase().replace(/\s+/g, '-')}.jpg`,
            itinerary: compiledItinerary,
            itineraryDetails: detailsObj
        });

        return res.status(201).json({
            success: true,
            message: "Trip saved to portfolio successfully!",
            data: trip
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Update a trip
 * @route   PUT /api/trips/:id
 * @access  Private
 */
export const updateTrip = async (req, res, next) => {
    try {
        const trip = await Trip.findById(req.params.id);

        if (!trip) {
            res.status(404);
            throw new Error("Trip record not found");
        }

        // Access control check
        if (req.user.role !== "Admin" && trip.userId.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error("Not authorized to update this trip record");
        }

        // Merge fields
        const fields = ["tripTitle", "startDate", "endDate", "numberOfDays", "budget", "travelType", "status", "notes", "itinerary"];
        fields.forEach(field => {
            if (req.body[field] !== undefined) {
                trip[field] = req.body[field];
            }
        });

        const updatedTrip = await trip.save();

        return res.json({
            success: true,
            message: "Trip updated successfully",
            data: updatedTrip
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Delete a trip
 * @route   DELETE /api/trips/:id
 * @access  Private
 */
export const deleteTrip = async (req, res, next) => {
    try {
        const trip = await Trip.findById(req.params.id);

        if (!trip) {
            res.status(404);
            throw new Error("Trip record not found");
        }

        // Access control check
        if (req.user.role !== "Admin" && trip.userId.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error("Not authorized to delete this trip record");
        }

        await trip.deleteOne();

        return res.json({
            success: true,
            message: "Trip deleted successfully",
            data: {}
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get average trip budget per travelType (Aggregation 2)
 * @route   GET /api/trips/stats/average-budget
 * @access  Private/Admin
 */
export const getAverageTripBudget = async (req, res, next) => {
    try {
        const stats = await Trip.aggregate([
            {
                $group: {
                    _id: "$travelType",
                    tripsCount: { $sum: 1 },
                    averageBudget: { $avg: "$budget" },
                    minimumBudget: { $min: "$budget" },
                    maximumBudget: { $max: "$budget" }
                }
            },
            {
                $project: {
                    _id: 0,
                    travelType: "$_id",
                    tripsCount: 1,
                    averageBudget: { $round: ["$averageBudget", 2] },
                    minimumBudget: 1,
                    maximumBudget: 1
                }
            },
            {
                $sort: { averageBudget: -1 }
            }
        ]);

        return res.json({
            success: true,
            message: "Average trip budget aggregated by travel type successfully",
            data: stats
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get total trips counts grouped by status (Aggregation 4)
 * @route   GET /api/trips/stats/total-trips
 * @access  Private/Admin
 */
export const getTotalTripsStats = async (req, res, next) => {
    try {
        const stats = await Trip.aggregate([
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 },
                    totalBudgetAllocated: { $sum: "$budget" }
                }
            },
            {
                $project: {
                    _id: 0,
                    status: "$_id",
                    count: 1,
                    totalBudgetAllocated: 1
                }
            },
            {
                $sort: { count: -1 }
            }
        ]);

        return res.json({
            success: true,
            message: "Total trips statistics aggregated by status successfully",
            data: stats
        });
    } catch (error) {
        next(error);
    }
};

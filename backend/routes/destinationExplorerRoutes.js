import express from "express";
import { 
    searchDestinations, 
    getExplorerDestinationById, 
    getDynamicCityInfoHandler
} from "../controllers/destinationExplorerController.js";
import { getRouteDetails } from "../controllers/destinationController.js";

const router = express.Router();

// Destination Explorer routes
router.get("/search", searchDestinations);
router.get("/route", getRouteDetails);
router.get("/dynamic-info", getDynamicCityInfoHandler);
router.get("/:id", getExplorerDestinationById);

export default router;

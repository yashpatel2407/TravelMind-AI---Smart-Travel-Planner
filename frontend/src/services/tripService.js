import axiosInstance from "../utils/axiosConfig";

const tripService = {
    // Fetch all user trips with filters
    getTrips: async (params = {}) => {
        const response = await axiosInstance.get("/trips", { params });
        return response.data;
    },
    // Fetch expenses summary for dashboard metrics
    getExpensesSummary: async () => {
        const response = await axiosInstance.get("/expenses/stats/total-per-trip");
        return response.data;
    }
};

export default tripService;

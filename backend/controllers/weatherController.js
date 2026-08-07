import { fetchWeatherByCity } from "../services/weatherService.js";

/**
 * @desc    Get current, forecast, and processed live weather data for a city using OpenWeather
 * @route   GET /api/weather/:city
 * @access  Public / Private
 */
export const getWeather = async (req, res, next) => {
    try {
        const city = req.params.city;
        if (!city || !city.trim()) {
            return res.status(400).json({
                success: false,
                message: "City parameter is required",
                data: {}
            });
        }

        const weatherData = await fetchWeatherByCity(city);
        
        return res.json({
            success: true,
            message: `Live OpenWeather data for ${city} compiled successfully`,
            noticeMessage: weatherData.noticeMessage || "",
            suggestions: weatherData.suggestions || [],
            data: weatherData
        });
    } catch (error) {
        console.warn(`[Weather Controller Notice] Query "${req.params.city}": ${error.message}`);
        return res.status(400).json({
            success: false,
            message: error.message || "Unable to fetch live weather.",
            suggestions: error.suggestions || [],
            data: {}
        });
    }
};

/**
 * @desc    Get weather forecast for a city
 * @route   GET /api/weather/forecast/:city
 * @access  Public / Private
 */
export const getForecast = async (req, res, next) => {
    try {
        const city = req.params.city;
        if (!city || !city.trim()) {
            return res.status(400).json({
                success: false,
                message: "City parameter is required",
                data: []
            });
        }

        const weatherData = await fetchWeatherByCity(city);

        return res.json({
            success: true,
            message: `Forecast data for ${city} compiled successfully`,
            data: weatherData.forecast || []
        });
    } catch (error) {
        console.warn(`[Forecast Controller Notice] Query "${req.params.city}": ${error.message}`);
        return res.status(400).json({
            success: false,
            message: error.message || "Unable to fetch live weather forecast.",
            suggestions: error.suggestions || [],
            data: []
        });
    }
};

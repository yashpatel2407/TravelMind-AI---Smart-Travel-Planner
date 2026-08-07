import { fetchOpenWeatherByCityPipeline } from "./openWeatherService.js";

/**
 * Primary export to fetch real live OpenWeather data
 */
export const fetchWeatherByCity = async (city) => {
    return await fetchOpenWeatherByCityPipeline(city);
};

export const fetchDateSpecificWeather = async (city, dateString) => {
    const liveData = await fetchOpenWeatherByCityPipeline(city);
    return {
        temp: liveData.temp,
        minTemp: liveData.temp - 3,
        maxTemp: liveData.temp + 3,
        description: liveData.description,
        icon: liveData.icon,
        date: dateString ? new Date(dateString).toDateString() : new Date().toDateString()
    };
};

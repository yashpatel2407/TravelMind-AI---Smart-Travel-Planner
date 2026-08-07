import axiosInstance from "../../utils/axiosConfig";
import axios from "axios";

export const fetchWeatherByCity = async (cityName) => {
    try {
        const res = await axiosInstance.get(`/weather/${encodeURIComponent(cityName)}`);
        if (res.data.success) return res.data.data;
    } catch (e) {
        console.warn("Weather fetch notice:", e.message);
    }
    return null;
};

export const fetchOpenMeteoDirect = async (lat, lng) => {
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`;
        const res = await axios.get(url, { timeout: 5000 });
        if (res.data?.current) {
            return {
                temperature: Math.round(res.data.current.temperature_2m),
                humidity: `${res.data.current.relative_humidity_2m}%`,
                windSpeed: `${Math.round(res.data.current.wind_speed_10m)} km/h`
            };
        }
    } catch (e) {
        console.warn("Direct OpenMeteo error:", e.message);
    }
    return null;
};

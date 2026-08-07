import axios from "axios";

// Axios Instance configured to use the Vite dev server proxy path
const axiosInstance = axios.create({
    baseURL: "/api",
    headers: {
        "Content-Type": "application/json"
    }
});

// Request interceptor to dynamically inject the JWT Authorization token
axiosInstance.interceptors.request.use(
    (config) => {
        const storedUser = localStorage.getItem("travelmind_user");
        if (storedUser) {
            try {
                const parsed = JSON.parse(storedUser);
                if (parsed.token) {
                    config.headers["Authorization"] = `Bearer ${parsed.token}`;
                }
            } catch (error) {
                console.error("Error reading token from localStorage:", error);
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle session expiries (401 Unauthorized)
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            console.warn("Session expired or token invalid. Clearing credentials...");
            localStorage.removeItem("travelmind_user");
            // Redirect user to login page smoothly
            if (window.location.pathname !== "/login" && window.location.pathname !== "/register") {
                window.location.href = "/login?session_expired=true";
            }
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;

import axios from "axios";

// Create an axios instance with default config
const api = axios.create({
    baseURL: "/api", // Relies on Vite proxy
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true, // Important for cookies!
});

export default api;

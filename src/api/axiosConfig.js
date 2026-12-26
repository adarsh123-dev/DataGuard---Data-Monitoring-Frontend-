import axios from "axios";

const api = axios.create({
    baseURL: "https://dataguard-data-monitoring.onrender.com",
    headers: {
        "Content-Type": "application/json"
    },
    timeout: 240000,
});

api.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem("accessToken");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
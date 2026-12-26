import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8080/api"
});

API.interceptors.request.use((config) => {
    const token = localStorage.getItem("applytrack_token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("applytrack_token");

            if (window.location.pathname !== "/") {
                window.location.href = "/";
            }
        }

        return Promise.reject(error);
    }
);

export default API;

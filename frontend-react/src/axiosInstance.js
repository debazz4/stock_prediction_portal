import axios from "axios";

const baseURL = import.meta.env.VITE_BACKEND_BASE_API 
const axiosInstance = axios.create({
    baseURL: baseURL,
    headers: {
        'Content-Type': 'application/json',
    }
})

// Request Interceptor to add Authorization header

axiosInstance.interceptors.request.use(
    function (config) {
        const accessToken = localStorage.getItem("access_token");
        if (accessToken) {
            config.headers['Authorization'] = `Bearer ${accessToken}`;
        }
        return config;
    }, 
    function (error) {
        return Promise.reject(error);
    }
);

// Response Interceptor to handle 401 errors and refresh token logic
axiosInstance.interceptors.response.use(
    function (response) {
        return response;
    },

    // Handle failed responses
    async function(error) {
        const originalRequest = error.config;
        if (error.response.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            const refreshToken = localStorage.getItem("refresh_token");
            try{
                const response = await axiosInstance.post("/token/refresh/", { refresh: refreshToken })
                const newAccessToken = response.data.access;
                localStorage.setItem("access_token", newAccessToken);
                originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
                return axiosInstance(originalRequest);
            } catch (err) {
                localStorage.removeItem("access_token");
                localStorage.removeItem("refresh_token");
                window.location.href = "/login/";
            }
        }
        return Promise.reject(error);
    }
);

export default axiosInstance
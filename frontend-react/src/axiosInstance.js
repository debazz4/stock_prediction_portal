import axios from "axios";

const baseURL = import.meta.env.VITE_BACKEND_BASE_API;

const axiosInstance = axios.create({
    baseURL,
    headers: { "Content-Type": "application/json" },
});

axiosInstance.interceptors.request.use((config) => {
    const accessToken = localStorage.getItem("access_token");
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
});

function logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    window.location.replace("/login");
}

let refreshing = null; // shared by requests that fail together

axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        const refreshToken = localStorage.getItem("refresh_token");

        // no refresh token (e.g. a wrong password at login): just return the error
        if (error.response?.status !== 401 || originalRequest._retry || !refreshToken) {
            return Promise.reject(error);
        }
        originalRequest._retry = true;

        // plain axios, so this call skips the interceptors
        refreshing ??= axios
            .post(`${baseURL.replace(/\/$/, "")}/token/refresh/`, { refresh: refreshToken })
            .finally(() => { refreshing = null; });

        try {
            const { data } = await refreshing;
            localStorage.setItem("access_token", data.access);
        } catch (err) {
            if (err.response?.status === 401) logout();
            return Promise.reject(err);
        }
        return axiosInstance(originalRequest); // request interceptor adds the new token
    }
);

export default axiosInstance;
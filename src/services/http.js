import axios from "axios";

export const TOKEN_KEY = "financoche_token";

export const http = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
});

http.interceptors.request.use((config) => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Si el token caduca o deja de valer, avisamos a AuthContext
http.interceptors.response.use(
    (res) => res,
    (error) => {
    if (error.response?.status === 401 && !error.config.url.endsWith("/login")) {
        localStorage.removeItem(TOKEN_KEY);
        window.dispatchEvent(new Event("sesion-caducada"));
    }
        return Promise.reject(error);
    }
);

export const mensajeError = (error) =>
    error.response?.data?.message ?? "No se pudo conectar con el servidor";

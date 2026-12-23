import { http } from "./http.js";

export const getFavoritos = () => http.get("/usuarios/me/favoritos").then((r) => r.data);
export const addFavorito = (id) => http.put(`/usuarios/me/favoritos/${id}`).then((r) => r.data);
export const removeFavorito = (id) => http.delete(`/usuarios/me/favoritos/${id}`).then((r) => r.data);

import { useContext } from "react";
import { FavoritosContext } from "../context/favoritosContext.js";

export const useFavoritos = () => useContext(FavoritosContext);

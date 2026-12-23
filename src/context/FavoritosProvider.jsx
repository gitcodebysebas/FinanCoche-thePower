import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FavoritosContext } from "./favoritosContext.js";
import { useAuth } from "../hooks/useAuth.js";
import * as api from "../services/favoritos.js";
import { mensajeError } from "../services/http.js";

const VACIO = [];

export default function FavoritosProvider({ children }) {
  const { usuario } = useAuth();
  const id = usuario?.role === "user" ? usuario._id : null;
  const [estado, setEstado] = useState({ id: null, coches: VACIO });

  useEffect(() => {
    if (!id) return;
    let vigente = true;
    api
      .getFavoritos()
      .then((coches) => vigente && setEstado({ id, coches }))
      .catch((e) => toast.error(mensajeError(e), { id: "favoritos" }));
    return () => {
      vigente = false;
    };
  }, [id]);

  // Nunca se muestran los favoritos de otra sesión
  const cargado = Boolean(id) && estado.id === id;
  const favoritos = cargado ? estado.coches : VACIO;
  const esFavorito = (cocheId) => favoritos.some((c) => c._id === cocheId);

  const alternar = async (coche) => {
    const quitar = esFavorito(coche._id);
    const cambiar = (poner) =>
      setEstado((e) => {
        const resto = (e.id === id ? e.coches : VACIO).filter((c) => c._id !== coche._id);
        return { id, coches: poner ? [...resto, coche] : resto };
      });

    cambiar(!quitar); // respuesta inmediata
    try {
      await (quitar ? api.removeFavorito(coche._id) : api.addFavorito(coche._id));
    } catch (e) {
      cambiar(quitar); // si falla, se deshace
      toast.error(mensajeError(e));
    }
  };

  return (
    <FavoritosContext.Provider value={{ favoritos, cargado, esFavorito, alternar }}>
      {children}
    </FavoritosContext.Provider>
  );
}

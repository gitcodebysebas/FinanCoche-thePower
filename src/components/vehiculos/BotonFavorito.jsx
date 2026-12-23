import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { useFavoritos } from "../../hooks/useFavoritos.js";

export default function BotonFavorito({ coche }) {
  const { usuario } = useAuth();
  const { esFavorito, alternar } = useFavoritos();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  if (usuario?.role === "admin") return null;
  const activo = esFavorito(coche._id);

  const pulsar = () =>
    usuario ? alternar(coche) : navigate("/login", { state: { desde: pathname + search } });

  return (
    <button
      type="button"
      className="favorito"
      aria-pressed={activo}
      aria-label={`${activo ? "Quitar de" : "Añadir a"} favoritos: ${coche.marca} ${coche.modelo}`}
      onClick={pulsar}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill={activo ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11Z" />
      </svg>
      {activo ? "Guardado" : "Favorito"}
    </button>
  );
}

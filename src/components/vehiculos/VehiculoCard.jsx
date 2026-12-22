import { Link, useLocation } from "react-router-dom";
import { formatEuro } from "../../utils/format.js";
import "./Vehiculos.css";

export default function VehiculoCard({ vehiculo }) {
    const { _id, marca, modelo, anio, km, combustible, precio, imagenes } = vehiculo;
    const foto = imagenes?.[0]?.url;
    const { search } = useLocation(); // conserva la entrada y el plazo del simulador

    return (
        <Link to={`/comprar-coche/${_id}${search}`} className="card coche">
        {foto ? (
            <img className="coche__foto" src={foto} alt={`${marca} ${modelo}`} loading="lazy" />
        ) : (
            <div className="coche__foto coche__foto--vacia">Sin foto</div>
        )}
        <h2 className="coche__titulo">{marca} {modelo}</h2>
        <p className="text-muted">{anio} · {km.toLocaleString("es-ES")} km · {combustible}</p>
        <strong>{formatEuro(precio)}</strong>
    </Link>
    );
}
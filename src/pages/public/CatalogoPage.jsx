import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useApi } from "../../hooks/useApi.js";
import { getCatalogo } from "../../services/vehiculos.js";
import { cuotasCatalogo } from "../../features/simulador/utils/cuotasCatalogo.js";
import Aviso from "../../components/vehiculos/Aviso.jsx";
import VehiculoCard from "../../components/vehiculos/VehiculoCard.jsx";

export default function CatalogoPage() {
    const { datos, cargando, error } = useApi(getCatalogo);
    const [anio, setAnio] = useState("");
    const [combustible, setCombustible] = useState("");
    const [params] = useSearchParams();
    const [precioMax, setPrecioMax] = useState(params.get("precioMax") ?? "");
    const [cuotaMax, setCuotaMax] = useState("");

    const anios = [...new Set((datos ?? []).map((c) => c.anio))].sort((a, b) => b - a);
    const coches = (datos ?? []).filter(
        (c) =>
        (!anio || c.anio === Number(anio)) &&
        (!combustible || c.combustible === combustible) &&
        (!precioMax || c.precio <= Number(precioMax)) &&
        (!cuotaMax || cuotasCatalogo(c.precio).total <= Number(cuotaMax))
    );

    return (
        <section className="container section">
        <h1>Comprar coche</h1>
        <div className="filtros">
            <select aria-label="Año" value={anio} onChange={(e) => setAnio(e.target.value)}>
            <option value="">Todos los años</option>
            {anios.map((a) => <option key={a}>{a}</option>)}
            </select>
            <select aria-label="Combustible" value={combustible} onChange={(e) => setCombustible(e.target.value)}>
            <option value="">Todos los combustibles</option>
            {["Gasolina", "Diésel", "Híbrido", "Eléctrico"].map((o) => <option key={o}>{o}</option>)}
            </select>
            <input aria-label="Precio máximo" type="number" min="0" placeholder="Precio máximo" value={precioMax} onChange={(e) => setPrecioMax(e.target.value)} />
            <input aria-label="Cuota máxima al mes" type="number" min="0" placeholder="Cuota máxima (€/mes)" value={cuotaMax} onChange={(e) => setCuotaMax(e.target.value)} />
        </div>
        <Aviso cargando={cargando} error={error} />
        {datos && coches.length === 0 && <p className="text-muted">No hay coches con esos filtros.</p>}
        <div className="coches">
            {coches.map((c) => <VehiculoCard key={c._id} vehiculo={c} />)}
        </div>
        </section>
    );
}
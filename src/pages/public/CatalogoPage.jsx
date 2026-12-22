import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useApi } from "../../hooks/useApi.js";
import { getCatalogo } from "../../services/vehiculos.js";
import Aviso from "../../components/vehiculos/Aviso.jsx";
import VehiculoCard from "../../components/vehiculos/VehiculoCard.jsx";

export default function CatalogoPage() {
    const { datos, cargando, error } = useApi(getCatalogo);
    const [busqueda, setBusqueda] = useState("");
    const [combustible, setCombustible] = useState("");
    const [params] = useSearchParams();
    const [precioMax, setPrecioMax] = useState(params.get("precioMax") ?? "");

    const coches = (datos ?? []).filter(
        (c) =>
        `${c.marca} ${c.modelo}`.toLowerCase().includes(busqueda.trim().toLowerCase()) &&
        (!combustible || c.combustible === combustible) &&
        (!precioMax || c.precio <= Number(precioMax))
    );

    return (
        <section className="container section">
        <h1>Comprar coche</h1>
        <div className="filtros">
            <input aria-label="Marca o modelo" placeholder="Marca o modelo" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
            <select aria-label="Combustible" value={combustible} onChange={(e) => setCombustible(e.target.value)}>
            <option value="">Todos los combustibles</option>
            {["Gasolina", "Diésel", "Híbrido", "Eléctrico"].map((o) => <option key={o}>{o}</option>)}
            </select>
            <input aria-label="Precio máximo" type="number" min="0" placeholder="Precio máximo" value={precioMax} onChange={(e) => setPrecioMax(e.target.value)} />
        </div>
        <Aviso cargando={cargando} error={error} />
        {datos && coches.length === 0 && <p className="text-muted">No hay coches con esos filtros.</p>}
        <div className="coches">
            {coches.map((c) => <VehiculoCard key={c._id} vehiculo={c} />)}
        </div>
        </section>
    );
}
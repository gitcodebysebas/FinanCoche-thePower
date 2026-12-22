import { useCallback, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../../components/ui/Button.jsx";
import FinanciarPanel from "../../components/financiacion/FinanciarPanel.jsx";
import Aviso from "../../components/vehiculos/Aviso.jsx";
import { useApi } from "../../hooks/useApi.js";
import { useAuth } from "../../hooks/useAuth.js";
import { getVehiculo } from "../../services/vehiculos.js";
import { crearSolicitud } from "../../services/solicitudes.js";
import { mensajeError } from "../../services/http.js";
import { formatEuro } from "../../utils/format.js";
import "../../components/vehiculos/Vehiculos.css";

export default function VehiculoPage() {
    const { id } = useParams();
    const { pathname, search } = useLocation();
    const { usuario } = useAuth();
    const { datos: coche, cargando, error } = useApi(useCallback(() => getVehiculo(id), [id]));
    const [envio, setEnvio] = useState("inicial"); // inicial | confirmar | enviando | enviada

    const comprar = async () => {
        setEnvio("enviando");
        try {
        await crearSolicitud({ tipo: "compra", vehiculo: id });
        toast.success("Solicitud enviada");
        setEnvio("enviada");
        } catch (e) {
        toast.error(mensajeError(e));
        setEnvio("inicial");
        }
    };

    return (
        <section className="container section">
        <Link to={`/comprar-coche${search}`}>← Volver al catálogo</Link>
        <Aviso cargando={cargando} error={error} />
        {coche && (
            <>
            <h1>{coche.marca} {coche.modelo}</h1>
            <p><strong>{formatEuro(coche.precio)}</strong></p>
            <p className="text-muted">
                {[coche.anio, `${coche.km.toLocaleString("es-ES")} km`, coche.combustible, coche.cambio, coche.color].filter(Boolean).join(" · ")}
            </p>
            <div className="coches">
                {coche.imagenes.map((img) => (
                <img key={img.publicId} className="coche__foto" src={img.url} alt={`${coche.marca} ${coche.modelo}`} />
                ))}
            </div>
            <div className="acciones">
                {!usuario && <Button to="/login" state={{ desde: pathname + search }}>Inicia sesión para comprar o financiar</Button>}
                {usuario?.role === "user" && envio === "inicial" && <Button onClick={() => setEnvio("confirmar")}>Quiero comprarlo</Button>}
                {(envio === "confirmar" || envio === "enviando") && (
                <>
                    <Button onClick={comprar} disabled={envio === "enviando"}>Confirmar solicitud</Button>
                    <Button variant="ghost" onClick={() => setEnvio("inicial")}>Cancelar</Button>
                </>
                    )}
                {envio === "enviada" && <p>Puedes seguirla en <Link to="/mi-cuenta">Mi cuenta</Link>.</p>}
            </div>
            {usuario?.role !== "admin" && (
            <>
            <h2>Financiar este coche</h2>
            <FinanciarPanel key={coche._id} coche={coche} />
            </>
            )}
            </>
        )}
        </section>
    );
}
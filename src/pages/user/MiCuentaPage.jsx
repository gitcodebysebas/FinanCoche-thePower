import { useState } from "react";
import toast from "react-hot-toast";
import Button from "../../components/ui/Button.jsx";
import FiadorForm from "../../components/financiacion/FiadorForm.jsx";
import { nombreCoche } from "../../utils/estados.js";
import { ESTADOS_SOLICITUD } from "../../utils/estados.js";
import Aviso from "../../components/vehiculos/Aviso.jsx";
import VehiculoForm from "../../components/vehiculos/VehiculoForm.jsx";
import { useApi } from "../../hooks/useApi.js";
import { borrarVehiculo, editarVehiculo, getMisVehiculos } from "../../services/vehiculos.js";
import { getMisSolicitudes } from "../../services/solicitudes.js";
import { mensajeError } from "../../services/http.js";
import { formatEuro } from "../../utils/format.js";

export default function MiCuentaPage() {
    const coches = useApi(getMisVehiculos);
    const solicitudes = useApi(getMisSolicitudes);
    const [fiadorEn, setFiadorEn] = useState(null);
    const [accion, setAccion] = useState(null); // { id, tipo: "editar" | "borrar" }

    const ejecutar = async (peticion, mensaje) => {
        try {
        await peticion();
        toast.success(mensaje);
        setAccion(null);
        coches.recargar();
        } catch (e) {
        toast.error(mensajeError(e));
        }
    };

    return (
        <section className="container section">
            <h1>Mi cuenta</h1>
        <div className="acciones">
            <Button to="/mi-cuenta/favoritos" variant="ghost">Mis favoritos</Button>
            <Button to="/mi-cuenta/financiacion" variant="ghost">Perfil de financiación</Button>
        </div>

        <h2>Mis coches</h2>
        <Aviso cargando={coches.cargando} error={coches.error} />
            {coches.datos?.length === 0 && <p className="text-muted">Aún no has subido ningún coche.</p>}
            <div className="acciones"><Button to="/vender-coche">Vender coche</Button></div>
            {coches.datos?.map((c) => (
        <article key={c._id} className="card">
            <strong>{c.marca} {c.modelo} · {c.matricula}</strong>
            <p>{formatEuro(c.precio)} · Revisión: {c.revision} · Venta: {c.estado}</p>
            {c.motivoRechazo && <p className="auth__error">Motivo: {c.motivoRechazo}</p>}

            {c.estado === "disponible" && (
                <div className="acciones">
                {accion?.id === c._id ? (
                <>
                    {accion.tipo === "borrar" && (
                    <Button onClick={() => ejecutar(() => borrarVehiculo(c._id), "Coche eliminado")}>Sí, eliminar</Button>
                    )}
                    <Button variant="ghost" onClick={() => setAccion(null)}>Cancelar</Button>
                </>
                ) : (
                <>
                    <Button variant="ghost" onClick={() => setAccion({ id: c._id, tipo: "editar" })}>Editar</Button>
                    <Button variant="ghost" onClick={() => setAccion({ id: c._id, tipo: "borrar" })}>Eliminar</Button>
                </>
                )}
                </div>
            )}
            {accion?.id === c._id && accion.tipo === "editar" && (
                <VehiculoForm
                    inicial={c}
                    textoBoton="Guardar y enviar a revisión"
                    onGuardar={(datos) => ejecutar(() => editarVehiculo(c._id, datos), "Cambios enviados a revisión")}
                />
            )}
            </article>
        ))}

        <h2>Mis solicitudes</h2>
        <Aviso cargando={solicitudes.cargando} error={solicitudes.error} />
            {solicitudes.datos?.length === 0 && <p className="text-muted">No tienes solicitudes.</p>}
            <div className="acciones"><Button to="/comprar-coche">Elegir coche</Button></div>
        {solicitudes.datos?.map((s) => (
            <article key={s._id} className="card solicitud">
                <strong>
                    {nombreCoche(s)} · {s.tipo === "compra" ? "Compra" : "Financiación"}
                </strong>
                <span className={`estado estado--${s.estado}`}>{ESTADOS_SOLICITUD[s.estado]}</span>
                {s.fiador && <p className="text-muted">Con fiador: {s.fiador.nombre} {s.fiador.apellidos}</p>}
                {s.motivoRechazo && <p className="text-muted">Motivo: {s.motivoRechazo}</p>}
                {s.tipo === "financiacion" && s.estado === "rechazada" && !s.fiador && (s.vehiculo || s.cocheExterno) && (
                    fiadorEn === s._id ? (
                        <FiadorForm solicitudId={s._id} onEnviado={() => { setFiadorEn(null); solicitudes.recargar(); }} />
                    ) : (
                        <div className="acciones">
                            <Button onClick={() => setFiadorEn(s._id)}>Añadir un fiador</Button>
                        </div>
                    )
                )}
            </article>
        ))}
    </section>
    );
}


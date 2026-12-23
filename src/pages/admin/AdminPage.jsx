import { useState } from "react";
import toast from "react-hot-toast";
import Button from "../../components/ui/Button.jsx";
import Aviso from "../../components/vehiculos/Aviso.jsx";
import Decision from "../../components/admin/Decision.jsx";
import Documentos from "../../components/admin/Documentos.jsx";
import { useApi } from "../../hooks/useApi.js";
import * as admin from "../../services/admin.js";
import { mensajeError } from "../../services/http.js";
import { formatEuro } from "../../utils/format.js";
import { ESTADOS_SOLICITUD, nombreCoche } from "../../utils/estados.js";
import "../../components/vehiculos/Vehiculos.css";

export default function AdminPage() {
  const coches = useApi(admin.getPendientes);
  const solicitudes = useApi(admin.getSolicitudes);
  const [filtro, setFiltro] = useState("pendiente");

  const ejecutar = async (peticion, mensaje) => {
    try {
      await peticion();
      toast.success(mensaje);
    } catch (e) {
      toast.error(mensajeError(e));
    }
    // recargamos siempre: otro admin puede haber resuelto lo mismo
    coches.recargar();
    solicitudes.recargar();
  };

  const lista = (solicitudes.datos ?? []).filter((s) => !filtro || s.estado === filtro);

  return (
    <section className="container section">
      <h1>Panel de administración</h1>

      <h2>Coches pendientes de revisión</h2>
      <Aviso cargando={coches.cargando} error={coches.error} />
      {coches.datos?.length === 0 && <p className="text-muted">No hay coches pendientes.</p>}
      {coches.datos?.map((c) => (
        <article key={c._id} className="card">
          <strong>{c.marca} {c.modelo} · {c.matricula}</strong>
          <p>{c.anio} · {c.km.toLocaleString("es-ES")} km · {c.combustible} · {c.cambio} · {formatEuro(c.precio)}</p>
          <p className="text-muted">Subido por {c.propietario?.userName} ({c.propietario?.email})</p>
          <div className="coches">
            {c.imagenes.map((img) => (
              <a key={img.publicId} href={img.url} target="_blank" rel="noreferrer">
                <img className="coche__foto" src={img.url} alt={`${c.marca} ${c.modelo}`} />
              </a>
            ))}
          </div>
          <Decision
            onAprobar={() => ejecutar(() => admin.revisarVehiculo(c._id, { revision: "aprobado" }), "Coche publicado")}
            onRechazar={(motivoRechazo) => ejecutar(() => admin.revisarVehiculo(c._id, { revision: "rechazado", motivoRechazo }), "Coche rechazado")}
          />
        </article>
      ))}

      <h2>Solicitudes</h2>
      <div className="filtros">
        <select aria-label="Estado" value={filtro} onChange={(e) => setFiltro(e.target.value)}>
          <option value="pendiente">En estudio</option>
          <option value="aprobada">Aprobadas</option>
          <option value="rechazada">Rechazadas</option>
          <option value="">Todas</option>
        </select>
      </div>
      <Aviso cargando={solicitudes.cargando} error={solicitudes.error} />
      {solicitudes.datos && lista.length === 0 && <p className="text-muted">No hay solicitudes en este estado.</p>}
      {lista.map((s) => (
        <article key={s._id} className="card">
          <strong>
            {s.tipo === "compra" ? "Compra" : "Financiación"} · {nombreCoche(s)}{(s.vehiculo ?? s.cocheExterno) && ` · ${formatEuro((s.vehiculo ?? s.cocheExterno).precio)}`}
          </strong>
          <p>{s.usuario?.userName} ({s.usuario?.email}) · <span className={`estado estado--${s.estado}`}>{ESTADOS_SOLICITUD[s.estado]}</span></p>
          {s.tipo === "financiacion" && <p>Entrada {formatEuro(s.entrada)} · {s.plazoMeses} meses</p>}
          {s.cliente && (
            <>
              <p className="text-muted">
                {s.cliente.nombre} {s.cliente.apellidos} · {s.cliente.telefono} · Ingresos {formatEuro(s.cliente.ingresosMensuales)}/mes · {s.cliente.situacionLaboral}
              </p>
              <Documentos id={s.cliente._id} />
            </>
          )}
          {s.fiador && (
            <>
              <p className="text-muted">
                Fiador: {s.fiador.nombre} {s.fiador.apellidos} · {s.fiador.telefono} · Ingresos {formatEuro(s.fiador.ingresosMensuales)}/mes
              </p>
              <Documentos id={s._id} peticion={admin.getDocumentosFiador} texto="Ver documentos del fiador" />
            </>
          )}
          {s.motivoRechazo && <p className="text-muted">Motivo: {s.motivoRechazo}</p>}
          {s.estado === "pendiente" && (
            <Decision
              onAprobar={() => ejecutar(() => admin.resolverSolicitud(s._id, { estado: "aprobada" }), "Solicitud aprobada")}
              onRechazar={(motivoRechazo) => ejecutar(() => admin.resolverSolicitud(s._id, { estado: "rechazada", motivoRechazo }), "Solicitud rechazada")}
            />
          )}
          {s.estado === "aprobada" && s.vehiculo?.estado === "reservado" && (
            <div className="acciones">
              <Button variant="ghost" onClick={() => ejecutar(() => admin.marcarVendido(s.vehiculo._id), "Coche marcado como vendido")}>Marcar como vendido</Button>
            </div>
          )}
        </article>
      ))}
    </section>
  );
}

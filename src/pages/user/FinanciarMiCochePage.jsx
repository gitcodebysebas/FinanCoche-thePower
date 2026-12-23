import { useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../../components/ui/Button.jsx";
import Aviso from "../../components/vehiculos/Aviso.jsx";
import Campo from "../public/Campo.jsx";
import { useApi } from "../../hooks/useApi.js";
import { getMiPerfil } from "../../services/clientes.js";
import { crearSolicitud } from "../../services/solicitudes.js";
import { mensajeError } from "../../services/http.js";
import { calcularCuota } from "../../features/simulador/utils/finance.js";
import { FINANCIACION_CATALOGO, LIMITES } from "../../features/simulador/utils/constants.js";
import { documentacionCompleta } from "../../utils/documentos.js";
import { formatEuroExacto } from "../../utils/format.js";
import "../public/Auth.css";
import "../../components/vehiculos/Vehiculos.css";

const { tin, meses } = FINANCIACION_CATALOGO;

export default function FinanciarMiCochePage() {
  const [params] = useSearchParams();
  const { pathname, search } = useLocation();
  const { datos: perfil, cargando, error } = useApi(getMiPerfil);
  const [datos, setDatos] = useState({
    marca: "",
    modelo: "",
    anio: "",
    precio: params.get("precio") ?? "",
    entrada: params.get("entrada") ?? "0",
    plazo: params.get("plazo") ?? String(meses),
  });
  const [envio, setEnvio] = useState("inicial"); // inicial | enviando | enviada

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });
  const precio = Number(datos.precio);
  const entrada = Number(datos.entrada);
  const plazo = Number(datos.plazo);
  const valida = precio > 0 && entrada >= 0 && entrada < precio && plazo >= LIMITES.plazo.min && plazo <= LIMITES.plazo.max;

  const enviar = async (e) => {
    e.preventDefault();
    setEnvio("enviando");
    try {
      const { marca, modelo, anio } = datos;
      await crearSolicitud({ cocheExterno: { marca, modelo, anio: Number(anio), precio }, entrada, plazoMeses: plazo });
      toast.success("Solicitud enviada");
      setEnvio("enviada");
    } catch (err) {
      toast.error(mensajeError(err));
      setEnvio("inicial");
    }
  };

  const contenido = () => {
    if (cargando || error) return <Aviso cargando={cargando} error={error} />;
    if (envio === "enviada") {
      return <p><span className="estado estado--pendiente">En estudio</span> Síguela en <Link to="/mi-cuenta">Mi cuenta</Link>.</p>;
    }
    if (!documentacionCompleta(perfil)) {
      return (
        <p className="card">
          Primero completa tu perfil y sube el DNI por las dos caras y la nómina.{" "}
          <Link to="/mi-cuenta/financiacion" state={{ volver: pathname + search }}>Completar perfil</Link>
        </p>
      );
    }
    return (
      <form className="card coche-form" onSubmit={enviar}>
        <Campo label="Marca" name="marca" value={datos.marca} onChange={cambiar} required />
        <Campo label="Modelo" name="modelo" value={datos.modelo} onChange={cambiar} required />
        <Campo label="Año" name="anio" type="number" min="1990" max={new Date().getFullYear()} value={datos.anio} onChange={cambiar} required />
        <Campo label="Precio del coche (€)" name="precio" type="number" min="1" value={datos.precio} onChange={cambiar} required />
        <Campo label="Entrada (€)" name="entrada" type="number" min="0" value={datos.entrada} onChange={cambiar} required />
        <Campo label="Plazo (meses)" name="plazo" type="number" min={LIMITES.plazo.min} max={LIMITES.plazo.max} value={datos.plazo} onChange={cambiar} required />
        <p aria-live="polite">
          {valida ? <>Cuota: <strong>{formatEuroExacto(calcularCuota(precio - entrada, tin, plazo))}/mes</strong> (TIN {tin * 100} %)</> : "Revisa el precio, la entrada y el plazo."}
        </p>
        <Button type="submit" disabled={!valida || envio === "enviando"}>Solicitar financiación</Button>
      </form>
    );
  };

  return (
    <section className="container section">
      <title>Financiar mi coche | FinanCoche</title>
      <h1>Financiar mi coche</h1>
      <p className="text-muted">¿Ya tienes el coche elegido? Cuéntanos cuál es y estudiamos tu financiación.</p>
      {contenido()}
    </section>
  );
}

import { useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../ui/Button.jsx";
import Aviso from "../vehiculos/Aviso.jsx";
import { useApi } from "../../hooks/useApi.js";
import { getMiPerfil } from "../../services/clientes.js";
import { crearSolicitud } from "../../services/solicitudes.js";
import { mensajeError } from "../../services/http.js";
import { calcularCuota } from "../../features/simulador/utils/finance.js";
import { ESTADO_INICIAL } from "../../features/simulador/utils/constants.js";
import { formatEuroExacto } from "../../utils/format.js";

export default function FinanciarPanel({ coche }) {
  const [params] = useSearchParams();
  const { pathname, search } = useLocation();
  const { datos: perfil, cargando, error } = useApi(getMiPerfil);
  const [entrada, setEntrada] = useState(params.get("entrada") ?? "0");
  const [plazo, setPlazo] = useState(params.get("plazo") ?? String(ESTADO_INICIAL.plazo));
  const [envio, setEnvio] = useState("inicial"); // inicial | enviando | enviada

  if (cargando || error) return <Aviso cargando={cargando} error={error} />;

  if (!perfil?.numDocumentos) {
    return (
      <p className="card">
        Para financiar necesitas tu perfil y al menos un documento.{" "}
        <Link to="/mi-cuenta/financiacion" state={{ volver: pathname + search }}>Completar perfil</Link>
      </p>
    );
  }

  if (envio === "enviada") return <p>Solicitud enviada. Síguela en <Link to="/mi-cuenta">Mi cuenta</Link>.</p>;

  const valida = Number(entrada) >= 0 && Number(entrada) < coche.precio && Number(plazo) >= 12 && Number(plazo) <= 120;
  const cuota = calcularCuota(coche.precio - Number(entrada), ESTADO_INICIAL.tinPct / 100, Number(plazo));

  const enviar = async (evento) => {
    evento.preventDefault();
    setEnvio("enviando");
    try {
      await crearSolicitud({ tipo: "financiacion", vehiculo: coche._id, entrada: Number(entrada), plazoMeses: Number(plazo) });
      toast.success("Solicitud enviada");
      setEnvio("enviada");
    } catch (e) {
      toast.error(mensajeError(e));
      setEnvio("inicial");
    }
  };

  return (
    <form className="card coche-form" onSubmit={enviar}>
      <label className="auth__campo">
        Entrada (€)
        <input type="number" min="0" value={entrada} onChange={(e) => setEntrada(e.target.value)} />
      </label>
      <label className="auth__campo">
        Plazo (meses)
        <input type="number" min="12" max="120" value={plazo} onChange={(e) => setPlazo(e.target.value)} />
      </label>
      <p>
        {valida ? <>Cuota orientativa: <strong>{formatEuroExacto(cuota)}</strong> al mes (TIN {ESTADO_INICIAL.tinPct} %)</> : "Revisa la entrada y el plazo (12 a 120 meses)."}
      </p>
      <Button type="submit" disabled={!valida || envio === "enviando"}>Solicitar financiación</Button>
    </form>
  );
}

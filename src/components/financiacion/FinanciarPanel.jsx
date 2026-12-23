import { useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../ui/Button.jsx";
import RangeField from "../ui/RangeField.jsx";
import Aviso from "../vehiculos/Aviso.jsx";
import { useApi } from "../../hooks/useApi.js";
import { useAuth } from "../../hooks/useAuth.js";
import { getMiPerfil } from "../../services/clientes.js";
import { crearSolicitud } from "../../services/solicitudes.js";
import { mensajeError } from "../../services/http.js";
import { calcularCuota } from "../../features/simulador/utils/finance.js";
import {
  ENTRADA_MAXIMA_SOBRE_PRECIO,
  FINANCIACION_CATALOGO,
  LIMITES,
} from "../../features/simulador/utils/constants.js";
import { documentacionCompleta } from "../../utils/documentos.js";
import { formatEuro, formatEuroExacto } from "../../utils/format.js";
import "../vehiculos/Vehiculos.css";

const { tin, meses, entradaPct } = FINANCIACION_CATALOGO;
const sinPerfil = () => Promise.resolve(null); // visitante: no pedimos perfil
const limitar = (valor, min, max) => Math.min(Math.max(valor, min), max);

export default function FinanciarPanel({ coche }) {
  const [params] = useSearchParams();
  const { pathname, search } = useLocation();
  const { usuario } = useAuth();
  const { datos: perfil, cargando, error } = useApi(usuario ? getMiPerfil : sinPerfil);

  const entradaMax = Math.floor(coche.precio * ENTRADA_MAXIMA_SOBRE_PRECIO);
  const entrada20 = Math.round(coche.precio * entradaPct);

  // Si vienes del simulador, se respetan la entrada y el plazo elegidos
  const [entrada, setEntrada] = useState(() =>
    limitar(Number(params.get("entrada") ?? entrada20) || 0, 0, entradaMax)
  );
  const [plazo, setPlazo] = useState(() =>
    limitar(Number(params.get("plazo") ?? meses) || meses, LIMITES.plazo.min, LIMITES.plazo.max)
  );
  const [envio, setEnvio] = useState("inicial"); // inicial | enviando | enviada

  const cuota = (conEntrada) => formatEuroExacto(calcularCuota(coche.precio - conEntrada, tin, plazo));

  const enviar = async () => {
    setEnvio("enviando");
    try {
      await crearSolicitud({ tipo: "financiacion", vehiculo: coche._id, entrada, plazoMeses: plazo });
      toast.success("Solicitud enviada");
      setEnvio("enviada");
    } catch (e) {
      toast.error(mensajeError(e));
      setEnvio("inicial");
    }
  };

  const completa = documentacionCompleta(perfil);
  const ruta = pathname + search;

  // El botón está siempre: lleva a iniciar sesión, a subir documentos o envía la solicitud
  const solicitar = () => {
    if (!usuario) {
      return <Button to="/login" state={{ desde: ruta }} className="financiar__boton">Financiar este coche</Button>;
    }
    if (cargando || error) return <Aviso cargando={cargando} error={error} />;
    if (envio === "enviada") {
      return <p><span className="estado estado--pendiente">En estudio</span> Síguela en <Link to="/mi-cuenta">Mi cuenta</Link>.</p>;
    }
    if (!completa) {
      return (
        <>
          <Button to="/mi-cuenta/financiacion" state={{ volver: ruta }} className="financiar__boton">Financiar este coche</Button>
          <p className="text-muted">Primero te pediremos tu perfil, el DNI por las dos caras y una nómina.</p>
        </>
      );
    }
    return (
      <Button onClick={enviar} disabled={envio === "enviando"} className="financiar__boton">
        {envio === "enviando" ? "Enviando…" : "Financiar este coche"}
      </Button>
    );
  };

  return (
    <div className="card financiar">
      <div className="financiar__opciones">
        <button type="button" className="financiar__opcion" aria-pressed={entrada === 0} onClick={() => setEntrada(0)}>
          <span>100 % financiado</span>
          <strong>{cuota(0)}/mes</strong>
        </button>
        <button type="button" className="financiar__opcion" aria-pressed={entrada === entrada20} onClick={() => setEntrada(entrada20)}>
          <span>Con 20 % de entrada ({formatEuro(entrada20)})</span>
          <strong>{cuota(entrada20)}/mes</strong>
        </button>
      </div>

      <RangeField label="Tu entrada" value={entrada} min={0} max={entradaMax} step={10} onChange={setEntrada} formatear={formatEuro} />
      <RangeField label="Plazo" value={plazo} {...LIMITES.plazo} onChange={setPlazo} formatear={(m) => `${m} meses`} />

      <p className="financiar__total" aria-live="polite">
        Tu cuota: <strong>{cuota(entrada)}/mes</strong> durante {plazo} meses (TIN {tin * 100} %)
      </p>
      {solicitar()}
    </div>
  );
}


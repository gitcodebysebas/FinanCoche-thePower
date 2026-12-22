import { Link, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import PerfilForm from "../../components/financiacion/PerfilForm.jsx";
import Aviso from "../../components/vehiculos/Aviso.jsx";
import { useApi } from "../../hooks/useApi.js";
import { getMiPerfil, guardarMiPerfil } from "../../services/clientes.js";
import { mensajeError } from "../../services/http.js";

export default function PerfilPage() {
  const { state } = useLocation();
  const { datos: perfil, cargando, error, recargar } = useApi(getMiPerfil);

  const guardar = async (datos, documentos) => {
    try {
      await guardarMiPerfil(datos, documentos);
      toast.success("Perfil guardado");
      recargar();
      return true;
    } catch (e) {
      toast.error(mensajeError(e));
      return false;
    }
  };

  return (
    <section className="container section">
      <Link to={state?.volver ?? "/mi-cuenta"}>← Volver</Link>
      <h1>Perfil de financiación</h1>
      <Aviso cargando={cargando} error={error} />
      {!cargando && !error && (
        <>
          <p className="text-muted">Sube el DNI por delante, por detrás y tu última nómina (PDF, JPG o PNG).</p>
          <PerfilForm perfil={perfil} onGuardar={guardar} />
        </>
      )}
    </section>
  );
}
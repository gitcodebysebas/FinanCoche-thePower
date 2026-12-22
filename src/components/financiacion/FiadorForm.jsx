import { useState } from "react";
import toast from "react-hot-toast";
import Button from "../ui/Button.jsx";
import Campo from "../../pages/public/Campo.jsx";
import { añadirFiador } from "../../services/solicitudes.js";
import { mensajeError } from "../../services/http.js";
import { DOCUMENTOS } from "../../utils/documentos.js";
import "../../pages/public/Auth.css";
import "../vehiculos/Vehiculos.css";

export default function FiadorForm({ solicitudId, onEnviado }) {
  const [enviando, setEnviando] = useState(false);

  const enviar = async (evento) => {
    evento.preventDefault();
    const form = new FormData(evento.target);
    if (DOCUMENTOS.some(({ tipo }) => form.get(tipo).size > 5 * 1024 * 1024))
      return toast.error("Cada documento debe pesar menos de 5 MB");
    setEnviando(true);
    try {
      const { message } = await añadirFiador(solicitudId, form);
      toast.success(message);
      onEnviado();
    } catch (e) {
      toast.error(mensajeError(e));
      setEnviando(false);
    }
  };

  return (
    <form className="coche-form" onSubmit={enviar}>
      <Campo label="Nombre del fiador" name="nombre" required />
      <Campo label="Apellidos" name="apellidos" required />
      <Campo label="Teléfono" name="telefono" type="tel" required />
      <Campo label="Ingresos mensuales (€)" name="ingresosMensuales" type="number" min="0" required />
      {DOCUMENTOS.map(({ tipo, etiqueta }) => (
        <Campo key={tipo} label={`${etiqueta} del fiador`} name={tipo} type="file" accept="application/pdf,image/jpeg,image/png" required />
      ))}
      <Button type="submit" disabled={enviando}>{enviando ? "Enviando…" : "Enviar a estudio"}</Button>
    </form>
  );
}

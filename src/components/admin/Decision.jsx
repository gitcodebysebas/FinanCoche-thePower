import { useState } from "react";
import Button from "../ui/Button.jsx";

// Aprobar directamente, o rechazar escribiendo el motivo
export default function Decision({ onAprobar, onRechazar }) {
  const [rechazando, setRechazando] = useState(false);
  const [motivo, setMotivo] = useState("");
  const [enviando, setEnviando] = useState(false);

  const ejecutar = async (accion) => {
    setEnviando(true);
    await accion();
    setEnviando(false);
  };

  if (!rechazando) {
    return (
      <div className="acciones">
        <Button onClick={() => ejecutar(onAprobar)} disabled={enviando}>Aprobar</Button>
        <Button variant="ghost" onClick={() => setRechazando(true)} disabled={enviando}>Rechazar</Button>
      </div>
    );
  }

  return (
    <div className="acciones">
      <input aria-label="Motivo del rechazo" placeholder="Motivo del rechazo" value={motivo} onChange={(e) => setMotivo(e.target.value)} />
      <Button onClick={() => ejecutar(() => onRechazar(motivo.trim()))} disabled={enviando || !motivo.trim()}>Confirmar rechazo</Button>
      <Button variant="ghost" onClick={() => setRechazando(false)}>Cancelar</Button>
    </div>
  );
}

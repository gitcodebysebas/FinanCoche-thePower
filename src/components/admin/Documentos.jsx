import { useState } from "react";
import toast from "react-hot-toast";
import Button from "../ui/Button.jsx";
import { getDocumentos } from "../../services/admin.js";
import { DOCUMENTOS } from "../../utils/documentos.js";
import { mensajeError } from "../../services/http.js";

// Los enlaces caducan a los 10 minutos, por eso se piden al pulsar
export default function Documentos({ clienteId }) {
  const [enlaces, setEnlaces] = useState(null);

  const cargar = () =>
    getDocumentos(clienteId)
      .then(setEnlaces)
      .catch((e) => toast.error(mensajeError(e)));

  return (
    <div className="acciones">
      <Button variant="ghost" onClick={cargar}>Ver documentación</Button>
      {enlaces?.length === 0 && <span className="text-muted">Sin documentos</span>}
      {enlaces?.map(({ tipo, url }, i) => (
        <a key={url} href={url} target="_blank" rel="noreferrer">
          {DOCUMENTOS.find((d) => d.tipo === tipo)?.etiqueta ?? `Documento ${i + 1}`}
        </a>
      ))}
    </div>
  );
}

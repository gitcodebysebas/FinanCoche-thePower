import { MODOS } from "../utils/constants.js";
import "./ModoSelector.css";

const OPCIONES = [
  { valor: MODOS.PRECIO, titulo: "Tengo un coche en mente", detalle: "Calcula la cuota de su precio" },
  { valor: MODOS.CUOTA, titulo: "Sé cuánto puedo pagar", detalle: "Descubre qué coche te encaja" },
];

export default function ModoSelector({ modo, onChange }) {
  return (
    <div className="modo" role="radiogroup" aria-label="¿Cómo quieres simular?">
      {OPCIONES.map(({ valor, titulo, detalle }) => (
        <button
          key={valor}
          type="button"
          role="radio"
          aria-checked={modo === valor}
          className={`modo__opcion ${modo === valor ? "modo__opcion--activa" : ""}`}
          onClick={() => onChange(valor)}
        >
          <strong>{titulo}</strong>
          <span>{detalle}</span>
        </button>
      ))}
    </div>
  );
}

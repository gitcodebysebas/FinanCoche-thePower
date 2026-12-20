import { useId } from "react";
import "./RangeField.css";

/**
 * Control deslizante con etiqueta y valor visible.
 * `formatear` convierte el número en texto (por ejemplo "18.000 €").
 */
export default function RangeField({ label, value, min, max, step, onChange, formatear, ayuda }) {
  const id = useId();

  return (
    <div className="range-field">
      <div className="range-field__header">
        <label htmlFor={id} className="range-field__label">
          {label}
        </label>
        <output htmlFor={id} className="range-field__value">
          {formatear(value)}
        </output>
      </div>

      <input
        id={id}
        className="range-field__input"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(evento) => onChange(Number(evento.target.value))}
      />

      <div className="range-field__limits" aria-hidden="true">
        <span>{formatear(min)}</span>
        <span>{formatear(max)}</span>
      </div>

      {ayuda && <p className="range-field__help">{ayuda}</p>}
    </div>
  );
}

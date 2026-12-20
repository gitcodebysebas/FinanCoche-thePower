import { formatEuro, formatEuroExacto } from "../../../utils/format.js";
import { MODOS } from "../utils/constants.js";
import "./ResultadoPanel.css";

export default function ResultadoPanel({ modo, plazo, resultado }) {
  const { cuotaMensual, precioCoche, importeFinanciado, totalIntereses, totalAPagar } = resultado;

  const filas = [
    { etiqueta: "Importe a financiar", valor: formatEuro(importeFinanciado) },
    { etiqueta: "Total de intereses", valor: formatEuro(totalIntereses) },
    { etiqueta: "Total a pagar (con entrada)", valor: formatEuro(totalAPagar) },
  ];

  return (
    <section className="resultado card" aria-live="polite" aria-label="Resultado de la simulación">
      {modo === MODOS.PRECIO ? (
        <>
          <p className="resultado__etiqueta">Tu cuota mensual</p>
          <p className="resultado__principal">
            {formatEuroExacto(cuotaMensual)}
            <small> / mes · {plazo} meses</small>
          </p>
        </>
      ) : (
        <>
          <p className="resultado__etiqueta">Con {formatEuroExacto(cuotaMensual)} al mes puedes comprar un coche de hasta</p>
          <p className="resultado__principal">
            {formatEuro(precioCoche)}
            <small> · {plazo} meses</small>
          </p>
        </>
      )}

      <dl className="resultado__detalle">
        {filas.map(({ etiqueta, valor }) => (
          <div key={etiqueta} className="resultado__fila">
            <dt>{etiqueta}</dt>
            <dd>{valor}</dd>
          </div>
        ))}
      </dl>

      <p className="resultado__aviso">
        Simulación orientativa con cuota constante, sin comisiones ni seguros. La aprobación final depende del
        estudio de tu solicitud.
      </p>
    </section>
  );
}

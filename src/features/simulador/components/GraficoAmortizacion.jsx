import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatEuro } from "../../../utils/format.js";
import "./GraficoAmortizacion.css";

// Cada barra es un año de la financiación: cuánto de lo que pagas es deuda
// que devuelves (capital) y cuánto es el coste del préstamo (intereses).
export default function GraficoAmortizacion({ datos }) {
  return (
    <section className="grafico card" aria-labelledby="titulo-grafico">
      <h2 id="titulo-grafico" className="grafico__titulo">
        ¿A dónde va tu dinero cada año?
      </h2>
      <p className="text-muted grafico__texto">
        Al principio pagas más intereses; con el tiempo, cada cuota amortiza más deuda.
      </p>

      <div className="grafico__area">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={datos} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
            <XAxis dataKey="etiqueta" tickLine={false} stroke="var(--color-muted)" />
            <YAxis tickFormatter={formatEuro} width={72} tickLine={false} axisLine={false} stroke="var(--color-muted)" />
            <Tooltip formatter={(valor) => formatEuro(valor)} cursor={{ fill: "var(--color-primary-soft)" }} />
            <Legend />
            <Bar dataKey="capital" name="Capital" stackId="anio" fill="var(--color-primary)" />
            <Bar dataKey="intereses" name="Intereses" stackId="anio" fill="var(--color-accent)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

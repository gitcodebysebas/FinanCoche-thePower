import Button from "../../components/ui/Button.jsx";
import "./HomePage.css";

// Cada propuesta de valor responde a un problema real del comprador
const VENTAJAS = [
  {
    titulo: "Empieza por la cuota",
    texto: "Casi nadie compra un coche pensando en el precio total, sino en lo que paga cada mes. Aquí también.",
  },
  {
    titulo: "Sin sorpresas",
    texto: "Ves el total de intereses y cómo se reparte cada cuota entre capital e intereses antes de decidir.",
  },
  {
    titulo: "Sigue tu solicitud",
    texto: "Sube tu documentación online y consulta en qué estado está tu financiación, sin llamadas ni esperas.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <span className="eyebrow">Coches de segunda mano con financiación</span>
          <h1>Elige tu coche por lo que puedes pagar al mes</h1>
          <p className="hero__texto">
            Calcula tu cuota en segundos, descubre qué coches encajan en tu presupuesto y tramita tu financiación
            online.
          </p>
          <div className="hero__acciones">
            <Button to="/financia-coche">Probar el simulador</Button>
          </div>
        </div>
      </section>

      <section className="container section">
        <ul className="ventajas">
          {VENTAJAS.map(({ titulo, texto }) => (
            <li key={titulo} className="ventajas__item card">
              <h2>{titulo}</h2>
              <p className="text-muted">{texto}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

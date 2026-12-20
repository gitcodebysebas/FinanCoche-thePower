import Button from "../../components/ui/Button.jsx";
import "./EnConstruccionPage.css";

// Página provisional para las secciones que todavía no están construidas.
// Se sustituye por la página real cuando exista.
export default function EnConstruccionPage({ titulo }) {
  return (
    <div className="container section en-construccion">
      <title>{`${titulo} | FinanCoche`}</title>
      <span className="eyebrow">Próximamente</span>
      <h1>{titulo}</h1>
      <p className="text-muted">Estamos preparando esta sección.</p>
      <Button to="/financia-coche">Probar el simulador</Button>
    </div>
  );
}

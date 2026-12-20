import Button from "../../components/ui/Button.jsx";

export default function NotFoundPage() {
  return (
    <div className="container section" style={{ display: "grid", gap: "var(--space-4)", justifyItems: "start" }}>
      <span className="eyebrow">Error 404</span>
      <h1>Esta página no existe</h1>
      <p className="text-muted">Puede que el enlace esté mal escrito o que la página se haya movido.</p>
      <Button to="/">Volver al inicio</Button>
    </div>
  );
}

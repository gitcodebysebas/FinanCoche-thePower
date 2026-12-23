import Button from "../../components/ui/Button.jsx";
import "./SobreNosotrosPage.css";

const PASOS = [
  { titulo: "1. Simula", texto: "Calcula tu cuota al 6 % TIN, sin registrarte." },
  { titulo: "2. Sube tus documentos", texto: "DNI por las dos caras y nómina, desde tu cuenta." },
  { titulo: "3. Sigue el estudio", texto: "Mira si está en estudio, aprobada o rechazada. Si la rechazan, puedes añadir un fiador." },
];

export default function SobreNosotrosPage() {
  return (
    <section className="container section sobre">
      <title>Sobre nosotros | FinanCoche</title>
      <h1>Sobre FinanCoche</h1>
      <p className="text-muted">
        En FinanCoche queremos que estrenar coche, aunque sea de segunda mano, sea sencillo y claro.
        Aquí puedes comprar, vender y financiar tu coche en un mismo sitio, sabiendo lo que vas a pagar cada mes.
      </p>

      <div className="sobre__pasos">
        {PASOS.map(({ titulo, texto }) => (
          <article key={titulo} className="card">
            <h2>{titulo}</h2>
            <p className="text-muted">{texto}</p>
          </article>
        ))}
      </div>

      <div className="card sobre__llamada">
        <h2>¿Ya tienes el coche pero no la financiación?</h2>
        <p>Te financiamos el coche, previo estudio de tu solicitud.</p>
        <div className="acciones">
          <Button to="/financia-coche">Simular</Button>
          <Button to="/financiar-mi-coche" variant="ghost">Financiar mi coche</Button>
        </div>
      </div>
    </section>
  );
}

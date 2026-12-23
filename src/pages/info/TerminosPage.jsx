import InfoPage from "./InfoPage.jsx";

const SECCIONES = [
  { subtitulo: "Uso de la web", texto: "Puedes consultar el catálogo y usar el simulador sin registrarte. Para comprar, vender o pedir financiación necesitas una cuenta." },
  { subtitulo: "Venta de coches", texto: "Los coches que subas se revisan antes de publicarse. Los datos y las fotos deben ser veraces y tuyos o con permiso de uso." },
  { subtitulo: "Financiación", texto: "Las cuotas se calculan con un TIN del 6 % y son orientativas, sin comisiones ni seguros. Toda solicitud queda sujeta a estudio y puede ser aprobada o rechazada." },
  { subtitulo: "Fiador", texto: "Si se rechaza tu financiación puedes añadir un fiador. Debe estar de acuerdo en que envíes sus datos y documentos." },
];

export default function TerminosPage() {
  return <InfoPage titulo="Términos y condiciones" intro="Condiciones de uso de FinanCoche." secciones={SECCIONES} />;
}

import InfoPage from "./InfoPage.jsx";

// Datos de ejemplo: cámbialos si quieres mostrar un contacto real
const SECCIONES = [
  { subtitulo: "Correo", texto: "contacto@financoche.example (dirección de ejemplo)" },
  { subtitulo: "Horario de atención", texto: "De lunes a viernes, de 9:00 a 18:00." },
  { subtitulo: "Sobre tu solicitud", texto: "Puedes ver si está en estudio, aprobada o rechazada en Mi cuenta." },
];

export default function ContactoPage() {
  return <InfoPage titulo="Contacto" intro="¿Tienes dudas sobre comprar, vender o financiar un coche?" secciones={SECCIONES} />;
}

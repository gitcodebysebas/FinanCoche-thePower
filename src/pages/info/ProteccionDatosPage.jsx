import InfoPage from "./InfoPage.jsx";

const SECCIONES = [
  { subtitulo: "Qué datos guardamos", texto: "Los de tu cuenta (nombre y correo), tu perfil de financiación (teléfono, ciudad, ingresos y situación laboral), tus documentos, tus coches, solicitudes y favoritos y, si lo añades, los datos del fiador." },
  { subtitulo: "Para qué se usan", texto: "Para gestionar tu cuenta, publicar tus coches y estudiar tus solicitudes de financiación." },
  { subtitulo: "Dónde se guardan", texto: "Los datos en MongoDB y los archivos en Cloudinary. Las contraseñas se guardan cifradas y los documentos son privados: el administrador los consulta con enlaces temporales." },
  { subtitulo: "En tu navegador", texto: "Guardamos un identificador de sesión para que no tengas que iniciar sesión cada vez. Se borra al cerrar sesión." },
  { subtitulo: "Tus derechos", texto: "Puedes pedir acceder a tus datos, corregirlos o eliminarlos escribiendo a contacto@financoche.example (dirección de ejemplo). Al ser una demostración, no subas documentos reales." },
];

export default function ProteccionDatosPage() {
  return <InfoPage titulo="Protección de datos" intro="Qué hacemos con tu información." secciones={SECCIONES} />;
}

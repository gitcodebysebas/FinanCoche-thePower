import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { inicioSegunRol } from "../../context/authContext.js";
import "./Footer.css";

const SERVICIOS = [
  { to: "/vender-coche", label: "Vender coche" },
  { to: "/comprar-coche", label: "Comprar coche" },
  { to: "/financia-coche", label: "Financia coche" },
];

const ATENCION = [
  { to: "/contacto", label: "Contacto" },
  { to: "/terminos", label: "Términos y condiciones" },
  { to: "/proteccion-datos", label: "Protección de datos" },
];

function Columna({ titulo, enlaces }) {
  return (
    <nav className="footer__columna" aria-label={titulo}>
      <h2>{titulo}</h2>
      <ul>
        {enlaces.map(({ to, label }) => (
          <li key={to}>
            <Link to={to}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const { usuario } = useAuth();

  const acceso = usuario
    ? { to: inicioSegunRol(usuario), label: "Mi cuenta" }
    : { to: "/login", label: "Inicia sesión" };

  return (
    <footer className="footer">
      <div className="container footer__columnas">
        <Columna titulo="Servicios" enlaces={[...SERVICIOS, acceso]} />
        <Columna titulo="Servicio al cliente" enlaces={ATENCION} />
      </div>
      <div className="container footer__inner">
        <p>
          <strong>FinanCoche</strong> © {new Date().getFullYear()}
        </p>
        <p className="text-muted">
          Las simulaciones son orientativas y no constituyen una oferta vinculante.
        </p>
      </div>
    </footer>
  );
}
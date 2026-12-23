import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { inicioSegunRol } from "../../context/authContext.js";
import NavDropdown from "./NavDropdown.jsx";
import "./Navbar.css";

// Opciones del menú Servicios. Añadir una página es añadir una línea.
const SERVICIOS = [
  { to: "/comprar-coche", label: "Comprar coche" },
  { to: "/vender-coche", label: "Vender coche" },
  { to: "/financia-coche", label: "Financia coche" },
];

function IconoUsuario() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-4.4 0-8 2.2-8 5v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1c0-2.8-3.6-5-8-5Z" />
    </svg>
  );
}

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const cerrarMenu = () => setAbierto(false);
  const { usuario, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  const salir = () => {
    cerrarSesion();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo" onClick={cerrarMenu}>
          Finan<span>Coche</span>
        </Link>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={abierto}
          aria-controls="menu-principal"
          onClick={() => setAbierto((valor) => !valor)}
        >
          <span className="visually-hidden">{abierto ? "Cerrar menú" : "Abrir menú"}</span>
          <span aria-hidden="true">{abierto ? "✕" : "☰"}</span>
        </button>

        <div id="menu-principal" className={`navbar__panel ${abierto ? "navbar__panel--abierto" : ""}`}>
          <nav className="navbar__menu" aria-label="Principal">
            <NavLink to="/comprar-coche" className="navbar__link" onClick={cerrarMenu}>
              Comprar coche
            </NavLink>
            <NavDropdown label="Servicios" items={SERVICIOS} onNavigate={cerrarMenu} />
            <NavLink to="/sobre-nosotros" className="navbar__link" onClick={cerrarMenu}>
              Sobre nosotros
            </NavLink>
          </nav>

          {usuario ? (
            <div className="navbar__sesion">
              <NavDropdown
                label={usuario.userName}
                items={[
                  { to: inicioSegunRol(usuario), label: usuario.role === "admin" ? "Panel" : "Mi cuenta" },
                  ...(usuario.role === "user" ? [{ to: "/mi-cuenta/favoritos", label: "Mis favoritos" }] : []),
                  { label: "Cerrar sesión", onClick: salir },
                ]}
                onNavigate={cerrarMenu}
              />
            </div>
          ) : (
            <NavLink to="/login" className="navbar__login" onClick={cerrarMenu}>
              <IconoUsuario />
              Iniciar sesión
            </NavLink>
          )}
        </div>
      </div>
    </header>
  );
}


import { useEffect, useId, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./NavDropdown.css";

/**
 * Menú desplegable de la navbar.
 * items: [{ to, label }]
 * Se cierra al elegir una opción, al pulsar fuera o con la tecla Escape.
 */
export default function NavDropdown({ label, items, onNavigate }) {
  const [abierto, setAbierto] = useState(false);
  const contenedorRef = useRef(null);
  const botonRef = useRef(null);
  const listaId = useId();
  const { pathname } = useLocation();

  // El botón se marca como activo cuando la página actual es una de sus opciones
  const activo = items.some(({ to }) => to && pathname.startsWith(to));

  useEffect(() => {
    if (!abierto) return;

    const alPulsarFuera = (evento) => {
      if (!contenedorRef.current?.contains(evento.target)) setAbierto(false);
    };
    const alTeclear = (evento) => {
      if (evento.key === "Escape") {
        setAbierto(false);
        botonRef.current?.focus(); // devuelve el foco al botón para no perder la posición
      }
    };

    document.addEventListener("mousedown", alPulsarFuera);
    document.addEventListener("keydown", alTeclear);
    return () => {
      document.removeEventListener("mousedown", alPulsarFuera);
      document.removeEventListener("keydown", alTeclear);
    };
  }, [abierto]);

  const alElegirOpcion = () => {
    setAbierto(false);
    onNavigate?.();
  };

  return (
    <div className="nav-dropdown" ref={contenedorRef}>
      <button
        ref={botonRef}
        type="button"
        className={`navbar__link nav-dropdown__boton ${activo ? "active" : ""}`}
        aria-expanded={abierto}
        aria-controls={listaId}
        onClick={() => setAbierto((valor) => !valor)}
      >
        {label}
        <svg
          className={`nav-dropdown__flecha ${abierto ? "nav-dropdown__flecha--abierta" : ""}`}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {abierto && (
        <ul id={listaId} className="nav-dropdown__lista">
          {items.map(({ to, label: etiqueta, onClick }) => (
            <li key={etiqueta}>
              {to ? (
                <NavLink to={to} className="nav-dropdown__opcion" onClick={alElegirOpcion}>
                  {etiqueta}
                </NavLink>
              ) : (
                <button
                  type="button"
                  className="nav-dropdown__opcion nav-dropdown__accion"
                  onClick={() => {
                    alElegirOpcion();
                    onClick();
                  }}
                >
                  {etiqueta}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
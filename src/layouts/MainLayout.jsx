import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import "./MainLayout.css";

// Estructura común a todas las páginas: navbar, contenido y footer
export default function MainLayout() {
  const { pathname } = useLocation();

  // Cada página nueva empieza arriba (por ejemplo al pulsar un enlace del pie)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="layout">
      <a className="layout__skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido" className="layout__main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
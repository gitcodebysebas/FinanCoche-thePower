import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import "./MainLayout.css";

// Estructura común a todas las páginas: navbar, contenido y footer
export default function MainLayout() {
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

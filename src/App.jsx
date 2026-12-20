import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
import HomePage from "./pages/home/HomePage.jsx";
import EnConstruccionPage from "./pages/EnConstruccion/EnConstruccionPage.jsx";
import NotFoundPage from "./pages/NotFound/NotFoundPage.jsx";

// El simulador carga la librería de gráficos (la parte más pesada de la app),
// así que se descarga solo cuando el usuario entra en esa página.
const SimuladorPage = lazy(() => import("./pages/Simulador/SimuladorPage.jsx"));

// Todas las rutas de la aplicación en un único sitio.
// Las secciones marcadas como EnConstruccion se irán sustituyendo por su página real.
export default function App() {
  return (
    <Suspense fallback={<p className="container section text-muted">Cargando…</p>}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="financia-coche" element={<SimuladorPage />} />
          <Route path="comprar-coche" element={<EnConstruccionPage titulo="Comprar coche" />} />
          <Route path="vender-coche" element={<EnConstruccionPage titulo="Vender coche" />} />
          <Route path="sobre-nosotros" element={<EnConstruccionPage titulo="Sobre nosotros" />} />
          <Route path="login" element={<EnConstruccionPage titulo="Iniciar sesión" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

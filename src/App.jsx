import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
import HomePage from "./pages/Home/HomePage.jsx";
import NotFoundPage from "./pages/NotFound/NotFoundPage.jsx";

// El simulador carga la librería de gráficos (la parte más pesada de la app),
// así que se descarga solo cuando el usuario entra en esa página.
const SimuladorPage = lazy(() => import("./pages/Simulador/SimuladorPage.jsx"));

// Todas las rutas de la aplicación en un único sitio.
// Cuando exista la autenticación, aquí se añadirán las rutas protegidas.
export default function App() {
  return (
    <Suspense fallback={<p className="container section text-muted">Cargando…</p>}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="simulador" element={<SimuladorPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

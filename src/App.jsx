import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
import HomePage from "./pages/home/HomePage.jsx";
import EnConstruccionPage from "./pages/EnConstruccion/EnConstruccionPage.jsx";
import NotFoundPage from "./pages/NotFound/NotFoundPage.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import LoginPage from "./pages/public/LoginPage.jsx";
import RegisterPage from "./pages/public/RegisterPage.jsx";

const SimuladorPage = lazy(() => import("./pages/Simulador/SimuladorPage.jsx"));

export default function App() {
  return (
    <Suspense fallback={<p className="container section text-muted">Cargando…</p>}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="financia-coche" element={<SimuladorPage />} />
          <Route path="comprar-coche" element={<EnConstruccionPage titulo="Comprar coche" />} />
          <Route element={<ProtectedRoute />}>
            <Route path="vender-coche" element={<EnConstruccionPage titulo="Vender coche" />} />
          </Route>
          <Route element={<ProtectedRoute rol="user" />}>
            <Route path="mi-cuenta" element={<EnConstruccionPage titulo="Mi cuenta" />} />
          </Route>
          <Route element={<ProtectedRoute rol="admin" />}>
            <Route path="admin" element={<EnConstruccionPage titulo="Panel de administración" />} />
          </Route>
          <Route path="sobre-nosotros" element={<EnConstruccionPage titulo="Sobre nosotros" />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="registro" element={<RegisterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
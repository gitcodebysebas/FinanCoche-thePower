import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
import HomePage from "./pages/home/HomePage.jsx";
import SobreNosotrosPage from "./pages/public/SobreNosotrosPage.jsx";
import ContactoPage from "./pages/info/ContactoPage.jsx";
import TerminosPage from "./pages/info/TerminosPage.jsx";
import ProteccionDatosPage from "./pages/info/ProteccionDatosPage.jsx";
import FavoritosPage from "./pages/user/FavoritosPage.jsx";
import FinanciarMiCochePage from "./pages/user/FinanciarMiCochePage.jsx";
import NotFoundPage from "./pages/NotFound/NotFoundPage.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import LoginPage from "./pages/public/LoginPage.jsx";
import RegisterPage from "./pages/public/RegisterPage.jsx";
import CatalogoPage from "./pages/public/CatalogoPage.jsx";
import VehiculoPage from "./pages/public/VehiculoPage.jsx";
import VenderPage from "./pages/user/VenderPage.jsx";
import MiCuentaPage from "./pages/user/MiCuentaPage.jsx";
import PerfilPage from "./pages/user/PerfilPage.jsx";
import AdminPage from "./pages/admin/AdminPage.jsx";

const SimuladorPage = lazy(() => import("./pages/Simulador/SimuladorPage.jsx"));

export default function App() {
  return (
    <Suspense fallback={<p className="container section text-muted">Cargando…</p>}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="financia-coche" element={<SimuladorPage />} />
          <Route path="comprar-coche" element={<CatalogoPage />} />
          <Route path="comprar-coche/:id" element={<VehiculoPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="vender-coche" element={<VenderPage />} />
          </Route>
          <Route element={<ProtectedRoute rol="user" />}>
            <Route path="mi-cuenta" element={<MiCuentaPage />} />
            <Route path="mi-cuenta/favoritos" element={<FavoritosPage />} />
            <Route path="financiar-mi-coche" element={<FinanciarMiCochePage />} />
            <Route path="mi-cuenta/financiacion" element={<PerfilPage />} />
          </Route>
          <Route element={<ProtectedRoute rol="admin" />}>
            <Route path="admin" element={<AdminPage />} />
          </Route>
          <Route path="sobre-nosotros" element={<SobreNosotrosPage />} />
          <Route path="contacto" element={<ContactoPage />} />
          <Route path="terminos" element={<TerminosPage />} />
          <Route path="proteccion-datos" element={<ProteccionDatosPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="registro" element={<RegisterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import { inicioSegunRol } from "../context/authContext.js";

// <ProtectedRoute /> exige sesión; <ProtectedRoute rol="admin" /> exige además el rol
export default function ProtectedRoute({ rol }) {
    const { usuario, cargando } = useAuth();
    const location = useLocation();

    if (cargando) return <p className="container section text-muted">Cargando…</p>;
    if (!usuario) return <Navigate to="/login" replace state={{ desde: location.pathname + location.search }} />;
    if (rol && usuario.role !== rol) return <Navigate to={inicioSegunRol(usuario)} replace />;
    return <Outlet />;
}

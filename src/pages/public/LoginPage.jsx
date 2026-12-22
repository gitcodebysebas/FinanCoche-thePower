import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, Navigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../../components/ui/Button.jsx";
import Campo from "./Campo.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { inicioSegunRol } from "../../context/authContext.js";
import { mensajeError } from "../../services/http.js";
import "./Auth.css";

const esquema = z.object({
    email: z.email("Escribe un email válido"),
    password: z.string().min(1, "Escribe tu contraseña"),
});

export default function LoginPage() {
    const { usuario, iniciarSesion } = useAuth();
    const { state } = useLocation();
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(esquema),
    });

    if (usuario) return <Navigate to={state?.desde ?? inicioSegunRol(usuario)} replace />;

    const enviar = (datos) => iniciarSesion(datos).catch((error) => toast.error(mensajeError(error)));

    return (
    <section className="container section">
        <form className="card auth container" onSubmit={handleSubmit(enviar)} noValidate>
            <h1>Iniciar sesión</h1>
            <Campo label="Email" type="email" autoComplete="email" error={errors.email} {...register("email")} />
            <Campo label="Contraseña" type="password" autoComplete="current-password" error={errors.password} {...register("password")} />
            <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Entrando…" : "Entrar"}</Button>
            <p className="text-muted">¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
        </form>
        </section>
    );
}

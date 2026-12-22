import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, Navigate } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../../components/ui/Button.jsx";
import Campo from "./Campo.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { inicioSegunRol } from "../../context/authContext.js";
import { registrar } from "../../services/auth.js";
import { mensajeError } from "../../services/http.js";
import "./Auth.css";

const esquema = z.object({
    userName: z.string().trim().min(1, "Escribe tu nombre"),
    email: z.email("Escribe un email válido"),
    password: z.string().min(8, "Mínimo 8 caracteres"),
});

export default function RegisterPage() {
    const { usuario, iniciarSesion } = useAuth();
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(esquema),
    });

    if (usuario) return <Navigate to={inicioSegunRol(usuario)} replace />;

    const enviar = async (datos, evento) => {
    try {
        const userImg = evento.target.elements.userImg.files[0];
        await registrar({ ...datos, userImg });
        await iniciarSesion({ email: datos.email, password: datos.password });
        toast.success("Cuenta creada");
    } catch (error) {
        toast.error(mensajeError(error));
    }
    };

    return (
        <section className="container section">
        <form className="card auth container" onSubmit={handleSubmit(enviar)} noValidate>
            <h1>Crear cuenta</h1>
            <Campo label="Nombre" autoComplete="name" error={errors.userName} {...register("userName")} />
            <Campo label="Email" type="email" autoComplete="email" error={errors.email} {...register("email")} />
            <Campo label="Contraseña" type="password" autoComplete="new-password" error={errors.password} {...register("password")} />
            <Campo label="Foto de perfil (opcional)" type="file" name="userImg" accept="image/jpeg,image/png,image/webp" />
            <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Creando…" : "Registrarme"}</Button>
            <p className="text-muted">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
        </form>
        </section>
    );
}

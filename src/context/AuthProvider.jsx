import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { AuthContext } from "./authContext.js";
import * as auth from "../services/auth.js";
import { TOKEN_KEY, mensajeError } from "../services/http.js";

export default function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(null);
    const [cargando, setCargando] = useState(() => Boolean(localStorage.getItem(TOKEN_KEY)));

  // Al recargar la página recuperamos la sesión con el token guardado
    useEffect(() => {
        if (!localStorage.getItem(TOKEN_KEY)) return;
        auth
            .getMe()
            .then(setUsuario)
            .catch((error) => toast.error(mensajeError(error), { id: "sesion" }))
            .finally(() => setCargando(false));
    }, []);

    useEffect(() => {
        const salir = () => setUsuario(null);
        window.addEventListener("sesion-caducada", salir);
        return () => window.removeEventListener("sesion-caducada", salir);
    }, []);

    const iniciarSesion = async (datos) => {
        const { token, usuario } = await auth.login(datos);
        localStorage.setItem(TOKEN_KEY, token);
        setUsuario(usuario);
    };

    const cerrarSesion = () => {
        localStorage.removeItem(TOKEN_KEY);
        setUsuario(null);
    };

    return (
        <AuthContext.Provider value={{ usuario, cargando, iniciarSesion, cerrarSesion }}>
        {children}
        </AuthContext.Provider>
    );
}

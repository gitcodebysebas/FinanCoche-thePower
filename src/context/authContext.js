import { createContext } from "react";

export const AuthContext = createContext(null);

export const inicioSegunRol = (usuario) => (usuario?.role === "admin" ? "/admin" : "/mi-cuenta");

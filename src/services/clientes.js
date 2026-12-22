import { http } from "./http.js";

// El back responde 404 si todavía no hay perfil: no es un error, es un perfil vacío
export const getMiPerfil = () =>
  http
    .get("/clientes/me")
    .then((r) => r.data)
    .catch((error) => {
      if (error.response?.status === 404) return null;
      throw error;
    });

export const guardarMiPerfil = (datos, documentos) => {
  const form = new FormData();
  Object.entries(datos).forEach(([campo, valor]) => form.append(campo, valor));
  documentos.forEach(({ tipo, archivo }) => form.append(tipo, archivo));
  return http.put("/clientes/me", form).then((r) => r.data);
};
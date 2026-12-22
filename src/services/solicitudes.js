import { http } from "./http.js";

export const crearSolicitud = (datos) => http.post("/solicitudes", datos).then((r) => r.data);
export const añadirFiador = (id, form) => http.patch(`/solicitudes/${id}/fiador`, form).then((r) => r.data);
export const getMisSolicitudes = () => http.get("/solicitudes/mias").then((r) => r.data);

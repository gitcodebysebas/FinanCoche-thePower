import { http } from "./http.js";

const datos = (r) => r.data;

export const getPendientes = () => http.get("/vehiculos/pendientes").then(datos);
export const revisarVehiculo = (id, cuerpo) => http.patch(`/vehiculos/${id}/revision`, cuerpo).then(datos);
export const marcarVendido = (id) => http.patch(`/vehiculos/${id}`, { estado: "vendido" }).then(datos);
export const getSolicitudes = () => http.get("/solicitudes").then(datos);
export const resolverSolicitud = (id, cuerpo) => http.patch(`/solicitudes/${id}`, cuerpo).then(datos);
export const getDocumentosFiador = (id) => http.get(`/solicitudes/${id}/fiador/documentos`).then(datos);
export const getDocumentos = (clienteId) => http.get(`/clientes/${clienteId}/documentos`).then(datos);

import { http } from "./http.js";

export const getCatalogo = () => http.get("/vehiculos").then((r) => r.data);
export const getVehiculo = (id) => http.get(`/vehiculos/${id}`).then((r) => r.data);
export const getMisVehiculos = () => http.get("/vehiculos/mios").then((r) => r.data);
export const editarVehiculo = (id, datos) => http.patch(`/vehiculos/${id}`, datos).then((r) => r.data);
export const borrarVehiculo = (id) => http.delete(`/vehiculos/${id}`).then((r) => r.data);

export const venderVehiculo = (datos, fotos) => {
    const form = new FormData();
    Object.entries(datos).forEach(([campo, valor]) => form.append(campo, valor));
    fotos.forEach((foto) => form.append("imagenes", foto));
    return http.post("/vehiculos", form).then((r) => r.data);
};

// Texto que ve la persona para cada estado de la base de datos
export const ESTADOS_SOLICITUD = {
  pendiente: "En estudio",
  aprobada: "Aprobada",
  rechazada: "Rechazada",
};

export function nombreCoche({ vehiculo, cocheExterno }) {
  if (vehiculo) return `${vehiculo.marca} ${vehiculo.modelo}`;
  if (cocheExterno) return `${cocheExterno.marca} ${cocheExterno.modelo} (coche propio)`;
  return "Vehículo retirado";
}

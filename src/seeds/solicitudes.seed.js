import path from "node:path";
import Solicitud from "../models/Solicitud.js";
import { readCsv } from "../utils/readCsv.js";
import { DATA_DIR } from "../config/paths.js";

const RUTA_CSV = path.join(DATA_DIR, "solicitudes.csv");

// Email del cliente de la primera solicitud (lo usa la semilla de usuarios)
export const emailPrimerSolicitante = () => readCsv(RUTA_CSV)[0].cliente_email;

// Convierte una fila del CSV en una Solicitud, ya con los _id de sus relaciones
export const fromRow = (fila, vehiculoId, clienteId) => ({
  referencia: fila.referencia,
  vehiculo: vehiculoId,
  cliente: clienteId,
  fechaSolicitud: new Date(fila.fecha_solicitud),
  entrada: Number(fila.entrada),
  plazoMeses: Number(fila.plazo_meses),
  tin: Number(fila.tin),
  precioVehiculo: Number(fila.precio_vehiculo),
  importeFinanciado: Number(fila.importe_financiado),
  cuotaMensual: Number(fila.cuota_mensual),
  estado: fila.estado,
  documentacion: fila.documentacion,
});

// Las relaciones se resuelven con los campos únicos: matrícula y email
export async function seedSolicitudes(vehiculosPorMatricula, clientesPorEmail) {
  const filas = readCsv(RUTA_CSV);

  const documentos = filas.map((fila) => {
    const vehiculoId = vehiculosPorMatricula.get(fila.vehiculo_matricula);
    const cliente = clientesPorEmail.get(fila.cliente_email);

    if (!vehiculoId) {
      throw new Error(`${fila.referencia}: no existe el vehículo ${fila.vehiculo_matricula}`);
    }
    if (!cliente) {
      throw new Error(`${fila.referencia}: no existe el cliente ${fila.cliente_email}`);
    }
    return fromRow(fila, vehiculoId, cliente._id);
  });

  const docs = await Solicitud.insertMany(documentos);
  console.log(`Solicitudes creadas: ${docs.length}`);
}

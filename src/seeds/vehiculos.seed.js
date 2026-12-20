import path from "node:path";
import Vehiculo from "../models/Vehiculo.js";
import { readCsv } from "../utils/readCsv.js";
import { DATA_DIR } from "../config/paths.js";

// Convierte una fila del CSV (texto) en un documento de Vehiculo
export const fromRow = (fila) => ({
  matricula: fila.matricula,
  marca: fila.marca,
  modelo: fila.modelo,
  anio: Number(fila.anio),
  km: Number(fila.km),
  combustible: fila.combustible,
  cambio: fila.cambio,
  color: fila.color,
  precio: Number(fila.precio),
  estado: fila.estado,
  imagen: fila.imagen,
});

// Devuelve un Map matricula -> _id para enlazar las solicitudes
export async function seedVehiculos() {
  const filas = readCsv(path.join(DATA_DIR, "vehiculos.csv"));
  const docs = await Vehiculo.insertMany(filas.map(fromRow));
  console.log(`Vehículos creados: ${docs.length}`);
  return new Map(docs.map((doc) => [doc.matricula, doc._id]));
}

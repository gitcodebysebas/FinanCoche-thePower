import path from "node:path";
import Cliente from "../api/models/Cliente.js";
import { readCsv } from "../utils/readCsv.js";
import { DATA_DIR } from "../config/paths.js";

// Devuelve un Map email -> cliente
export async function seedClientes(usuariosPorEmail) {
  const filas = readCsv(path.join(DATA_DIR, "clientes.csv"));
  const docs = await Cliente.insertMany(
    filas.map((f) => ({
      usuario: usuariosPorEmail.get(f.email)._id,
      nombre: f.nombre,
      apellidos: f.apellidos,
      telefono: f.telefono,
      ciudad: f.ciudad,
      ingresosMensuales: Number(f.ingresos_mensuales),
      situacionLaboral: f.situacion_laboral,
    }))
  );
  console.log(`Clientes creados: ${docs.length}`);
  return new Map(filas.map((f, i) => [f.email, docs[i]]));
}

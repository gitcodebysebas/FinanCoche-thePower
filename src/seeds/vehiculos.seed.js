import path from "node:path";
import Vehiculo from "../api/models/Vehiculo.js";
import { readCsv } from "../utils/readCsv.js";
import { DATA_DIR } from "../config/paths.js";

// Coches del concesionario (propietario: admin), ya aprobados.
// Devuelve un Map matricula -> _id
export async function seedVehiculos(adminId) {
  const filas = readCsv(path.join(DATA_DIR, "vehiculos.csv"));
  const docs = await Vehiculo.insertMany(
    filas.map((f) => ({
      ...f,
      anio: Number(f.anio),
      km: Number(f.km),
      precio: Number(f.precio),
      propietario: adminId,
      revision: "aprobado",
    }))
  );
  console.log(`Vehículos creados: ${docs.length}`);
  return new Map(docs.map((d) => [d.matricula, d._id]));
}


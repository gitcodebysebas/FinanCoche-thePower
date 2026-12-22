import path from "node:path";
import Vehiculo from "../api/models/Vehiculo.js";
import { readCsv } from "../utils/readCsv.js";
import { DATA_DIR } from "../config/paths.js";

// Coches del concesionario (propietario: admin), ya aprobados.
// Devuelve un Map matricula -> _id
export async function seedVehiculos(adminId) {
  const filas = readCsv(path.join(DATA_DIR, "vehiculos.csv"));
  const docs = await Vehiculo.insertMany(
    filas.map(({ imagen, ...f }) => ({
      ...f,
      anio: Number(f.anio),
      km: Number(f.km),
      precio: Number(f.precio),
      propietario: adminId,
      revision: "aprobado",
      imagenes: imagen?.trim() ? [{ url: imagen.trim(), publicId: `semilla-${f.matricula}` }] : [],
    }))
  );
  const conFoto = docs.filter((d) => d.imagenes.length > 0).length;
  console.log(`Vehículos creados: ${docs.length} (con foto: ${conFoto})`);
  return new Map(docs.map((d) => [d.matricula, d._id]));
}

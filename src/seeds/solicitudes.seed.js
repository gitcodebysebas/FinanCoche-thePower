import path from "node:path";
import Solicitud from "../api/models/Solicitud.js";
import Vehiculo from "../api/models/Vehiculo.js";
import { readCsv } from "../utils/readCsv.js";
import { DATA_DIR } from "../config/paths.js";

const ESTADOS = {
  aprobada: "aprobada",
  rechazada: "rechazada",
  en_revision: "pendiente",
  pendiente_documentacion: "pendiente",
};

export async function seedSolicitudes(vehiculosPorMatricula, clientesPorEmail) {
  const filas = readCsv(path.join(DATA_DIR, "solicitudes.csv"));

  const datos = filas.map((f) => {
    const vehiculo = vehiculosPorMatricula.get(f.vehiculo_matricula);
    const cliente = clientesPorEmail.get(f.cliente_email);
    if (!vehiculo || !cliente) throw new Error(`${f.referencia}: falta el vehículo o el cliente`);
    return {
      tipo: "financiacion",
      usuario: cliente.usuario,
      cliente: cliente._id,
      vehiculo,
      entrada: Number(f.entrada),
      plazoMeses: Number(f.plazo_meses),
      estado: ESTADOS[f.estado],
    };
  });

  const docs = await Solicitud.insertMany(datos);

  // Un coche con solicitud aprobada queda reservado
  await Vehiculo.updateMany(
    { _id: { $in: datos.filter((d) => d.estado === "aprobada").map((d) => d.vehiculo) } },
    { estado: "reservado" }
  );
  console.log(`Solicitudes creadas: ${docs.length}`);
}
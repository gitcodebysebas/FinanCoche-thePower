import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import Vehiculo from "../models/Vehiculo.js";
import Cliente from "../models/Cliente.js";
import Solicitud from "../models/Solicitud.js";
import Usuario from "../models/Usuario.js";
import { seedVehiculos } from "./vehiculos.seed.js";
import { seedClientes } from "./clientes.seed.js";
import { seedUsuarios } from "./usuarios.seed.js";
import { seedSolicitudes, emailPrimerSolicitante } from "./solicitudes.seed.js";

// Uso: npm run seed
// Borra las colecciones y las vuelve a crear desde los CSV de backend/data
async function ejecutarSemillas() {
  await connectDB();

  await Promise.all([
    Solicitud.deleteMany(),
    Usuario.deleteMany(),
    Vehiculo.deleteMany(),
    Cliente.deleteMany(),
  ]);

  // El orden importa: primero lo que otras colecciones referencian
  const vehiculos = await seedVehiculos();
  const clientes = await seedClientes();
  await seedUsuarios(clientes, emailPrimerSolicitante());
  await seedSolicitudes(vehiculos, clientes);

  console.log("Base de datos poblada correctamente");
}

ejecutarSemillas()
  .catch((error) => {
    console.error("Error en la semilla:", error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());

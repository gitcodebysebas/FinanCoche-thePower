import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import Usuario from "../api/models/Usuario.js";
import Cliente from "../api/models/Cliente.js";
import Vehiculo from "../api/models/Vehiculo.js";
import Solicitud from "../api/models/Solicitud.js";
import { seedUsuarios } from "./usuarios.seed.js";
import { seedClientes } from "./clientes.seed.js";
import { seedVehiculos } from "./vehiculos.seed.js";
import { seedSolicitudes } from "./solicitudes.seed.js";

// Uso: npm run seed  (BORRA las colecciones y las vuelve a crear)
async function ejecutarSemillas() {
  if (!process.argv.includes("--borrar")) throw new Error("Añade --borrar para confirmar");
  for (const variable of ["SEED_ADMIN_PASSWORD", "SEED_USER_PASSWORD"])
    if ((process.env[variable]?.length ?? 0) < 8)
      throw new Error(`Define ${variable} en el .env (mínimo 8 caracteres)`);

  await connectDB();
  await Promise.all([Usuario, Cliente, Vehiculo, Solicitud].map((modelo) => modelo.deleteMany()));

  // El orden importa: primero lo que otras colecciones referencian
  const { admin, porEmail } = await seedUsuarios();
  const clientes = await seedClientes(porEmail);
  const vehiculos = await seedVehiculos(admin._id);
  await seedSolicitudes(vehiculos, clientes);
  console.log("Base de datos poblada correctamente");
}

ejecutarSemillas()
  .catch((error) => {
    console.error("Error en la semilla:", error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());

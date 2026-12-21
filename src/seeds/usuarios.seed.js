import path from "node:path";
import Usuario from "../api/models/Usuario.js";
import { readCsv } from "../utils/readCsv.js";
import { DATA_DIR } from "../config/paths.js";

function passwordDeEntorno(variable) {
  const valor = process.env[variable];
  if (!valor || valor.length < 8) throw new Error(`Define ${variable} en el .env (mínimo 8 caracteres)`);
  return valor;
}

// Un admin y una cuenta por cada cliente del CSV.
// Se usa create() para que se encripte la contraseña.
export async function seedUsuarios() {
  const passAdmin = passwordDeEntorno("SEED_ADMIN_PASSWORD");
  const passUser = passwordDeEntorno("SEED_USER_PASSWORD");
  const filas = readCsv(path.join(DATA_DIR, "clientes.csv"));

  const admin = await Usuario.create({
    userName: "Administrador", email: "admin@concesionario-demo.es", password: passAdmin, role: "admin",
  });
  const usuarios = await Usuario.create(
    filas.map((f) => ({ userName: f.nombre, email: f.email, password: passUser }))
  );

  console.log(`Usuarios creados: ${usuarios.length + 1}`);
  return { admin, porEmail: new Map(usuarios.map((u) => [u.email, u])) };
}

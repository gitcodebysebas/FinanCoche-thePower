import Usuario from "../models/Usuario.js";

function passwordDeEntorno(nombreVariable) {
  const valor = process.env[nombreVariable];
  if (!valor || valor.length < 8) {
    throw new Error(`Define ${nombreVariable} en el .env (mínimo 8 caracteres)`);
  }
  return valor;
}

// Crea una cuenta admin y una cuenta de usuario enlazada a un cliente con solicitudes.
// Se usa create() y no insertMany() para que se ejecute el hash de la contraseña.
export async function seedUsuarios(clientesPorEmail, emailClienteDemo) {
  const clienteDemo = clientesPorEmail.get(emailClienteDemo);
  if (!clienteDemo) {
    throw new Error(`No existe el cliente demo ${emailClienteDemo}`);
  }

  await Usuario.create({
    nombre: "Administrador",
    email: "admin@concesionario-demo.es",
    password: passwordDeEntorno("SEED_ADMIN_PASSWORD"),
    rol: "admin",
  });

  await Usuario.create({
    nombre: clienteDemo.nombre,
    email: clienteDemo.email,
    password: passwordDeEntorno("SEED_USER_PASSWORD"),
    rol: "user",
    cliente: clienteDemo._id,
  });

  console.log(`Usuarios creados: 2 (admin y ${clienteDemo.email})`);
}

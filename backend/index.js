import "dotenv/config"; // tiene que ser el primer import
import express from "express";
import cors from "cors";
import { connectDB } from "./src/config/db.js";
import { comprobarCloudinary } from "./src/config/cloudinary.js";
import usuarioRoutes from "./src/api/routes/usuario.routes.js";
import vehiculoRoutes from "./src/api/routes/vehiculo.routes.js";
import clienteRoutes from "./src/api/routes/cliente.routes.js";
import solicitudRoutes from "./src/api/routes/solicitud.routes.js";
import { manejarErrores } from "./src/middlewares/errores.js";

const app = express();
app.use(cors({ origin: process.env.FRONT_URL || "http://localhost:5173" }));
app.use(express.json());

app.use("/api/usuarios", usuarioRoutes);
app.use("/api/vehiculos", vehiculoRoutes);
app.use("/api/clientes", clienteRoutes);
app.use("/api/solicitudes", solicitudRoutes);

app.use((req, res) => res.status(404).json({ message: "Ruta no encontrada" }));
app.use(manejarErrores);

const PORT = process.env.PORT || 3000;

try {
  await connectDB();
  await comprobarCloudinary();
  app.listen(PORT, () => console.log(`API en http://localhost:${PORT}/api`));
} catch (error) {
  console.error("No se pudo arrancar el servidor:", error.message);
  process.exit(1);
}
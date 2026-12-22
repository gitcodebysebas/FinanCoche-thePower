requiere("dotenv").config();
const express = require("express");
const { connectDB } = require("./src/config/db.js");
import cors from "cors";
import mongoose from "mongoose";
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

await mongoose.connect(process.env.MONGO_URI);


connectDB();

app.listen(3000, () => {
  console.log("Servidor levantado en: http://localhost:5173/")
})
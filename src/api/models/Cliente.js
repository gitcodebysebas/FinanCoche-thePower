import { fileURLToPath } from "node:url";

// Carpeta backend/data, donde están los CSV exportados del Excel
export const DATA_DIR = fileURLToPath(new URL("./data", import.meta.url));

import mongoose from "mongoose";
import archivoSchema from "./archivo.schema.js";

export const SITUACIONES_LABORALES = ["Indefinido", "Temporal", "Autónomo", "Funcionario", "Pensionista"];

// Perfil financiero de un Usuario (el email ya está en Usuario)
const clienteSchema = new mongoose.Schema(
    {
        usuario: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true, unique: true },
        nombre: { type: String, required: true, trim: true },
        apellidos: { type: String, required: true, trim: true },
        telefono: { type: String, required: true, trim: true },
        ciudad: { type: String, trim: true },
        ingresosMensuales: { type: Number, required: true, min: 0 },
        situacionLaboral: { type: String, enum: SITUACIONES_LABORALES, required: true },
        documentos: [archivoSchema],
    },
    { timestamps: true }
);

export default mongoose.model("Cliente", clienteSchema, "clientes");

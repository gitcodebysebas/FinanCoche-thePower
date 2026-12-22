import mongoose from "mongoose";
import archivoSchema from "./archivo.schema.js";

export const COMBUSTIBLES = ["Gasolina", "Diésel", "Híbrido", "Eléctrico"];
export const CAMBIOS = ["Manual", "Automático"];
export const ESTADOS_VEHICULO = ["disponible", "reservado", "vendido"];
export const REVISIONES = ["pendiente", "aprobado", "rechazado"];

const vehiculoSchema = new mongoose.Schema(
  {
    propietario: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true },
    matricula: { type: String, required: true, unique: true, uppercase: true, trim: true },
    marca: { type: String, required: true, trim: true },
    modelo: { type: String, required: true, trim: true },
    anio: { type: Number, required: true, min: 1990 },
    km: { type: Number, required: true, min: 0 },
    combustible: { type: String, enum: COMBUSTIBLES, required: true },
    cambio: { type: String, enum: CAMBIOS, required: true },
    color: { type: String, trim: true },
    precio: { type: Number, required: true, min: 0 },
    imagenes: [archivoSchema],
    revision: { type: String, enum: REVISIONES, default: "pendiente" }, // decide el admin
    motivoRechazo: String,
    estado: { type: String, enum: ESTADOS_VEHICULO, default: "disponible" }, // situación de venta
  },
  { timestamps: true }
);

export default mongoose.model("Vehiculo", vehiculoSchema, "vehiculos");

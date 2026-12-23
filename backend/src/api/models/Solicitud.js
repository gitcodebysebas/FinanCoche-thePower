import mongoose from "mongoose";
import archivoSchema from "./archivo.schema.js";

const { ObjectId } = mongoose.Schema.Types;

// Avalista que el usuario añade si le rechazan la financiación
const fiadorSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true },
    apellidos: { type: String, required: true, trim: true },
    telefono: { type: String, required: true, trim: true },
    ingresosMensuales: { type: Number, required: true, min: 0 },
    documentos: [archivoSchema],
  },
  { _id: false }
);

// Coche que el usuario ya tiene (o compra fuera) y quiere financiar
const cocheExternoSchema = new mongoose.Schema(
  {
    marca: { type: String, required: true, trim: true },
    modelo: { type: String, required: true, trim: true },
    anio: { type: Number, required: true, min: 1990 },
    precio: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const solicitudSchema = new mongoose.Schema(
  {
    tipo: { type: String, enum: ["compra", "financiacion"], required: true },
    usuario: { type: ObjectId, ref: "Usuario", required: true },
    vehiculo: { type: ObjectId, ref: "Vehiculo", required: function () { return !this.cocheExterno; } },
    cocheExterno: cocheExternoSchema,
    cliente: { type: ObjectId, ref: "Cliente" },
    entrada: { type: Number, min: 0, default: 0 },
    plazoMeses: { type: Number, min: 12, max: 120, required: function () { return this.tipo === "financiacion"; } },
    estado: { type: String, enum: ["pendiente", "aprobada", "rechazada"], default: "pendiente" },
    motivoRechazo: String,
    fiador: fiadorSchema,
  },
  { timestamps: true }
);

export default mongoose.model("Solicitud", solicitudSchema, "solicitudes");

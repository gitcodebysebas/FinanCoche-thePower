import mongoose from "mongoose";

export const SITUACIONES_LABORALES = [
  "Indefinido",
  "Temporal",
  "Autónomo",
  "Funcionario",
  "Pensionista",
];

const clienteSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true },
    apellidos: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    telefono: { type: String, trim: true },
    ciudad: { type: String, trim: true },
    ingresosMensuales: { type: Number, required: true, min: 0 },
    situacionLaboral: { type: String, enum: SITUACIONES_LABORALES },
  },
  { timestamps: true }
);

export default mongoose.model("Cliente", clienteSchema, "clientes");

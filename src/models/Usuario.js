import mongoose from "mongoose";

export const COMBUSTIBLES = ["Gasolina", "Diésel", "Híbrido", "Eléctrico"];
export const CAMBIOS = ["Manual", "Automático"];
export const ESTADOS_VEHICULO = ["disponible", "reservado", "vendido"];

const vehiculoSchema = new mongoose.Schema(
  {
    matricula: { type: String, required: true, unique: true, uppercase: true, trim: true },
    marca: { type: String, required: true, trim: true },
    modelo: { type: String, required: true, trim: true },
    anio: { type: Number, required: true, min: 1990 },
    km: { type: Number, required: true, min: 0 },
    combustible: { type: String, enum: COMBUSTIBLES, required: true },
    cambio: { type: String, enum: CAMBIOS, required: true },
    color: { type: String, trim: true },
    precio: { type: Number, required: true, min: 0 },
    estado: { type: String, enum: ESTADOS_VEHICULO, default: "disponible" },
    imagen: { type: String, default: "" }, // URL de Cloudinary
  },
  { timestamps: true }
);

export default mongoose.model("Vehiculo", vehiculoSchema, "vehiculos");

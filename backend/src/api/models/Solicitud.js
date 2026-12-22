import mongoose from "mongoose";

const { ObjectId } = mongoose.Schema.Types;

const solicitudSchema = new mongoose.Schema(
  {
    tipo: { type: String, enum: ["compra", "financiacion"], required: true },
    usuario: { type: ObjectId, ref: "Usuario", required: true },
    vehiculo: { type: ObjectId, ref: "Vehiculo", required: true },
    cliente: { type: ObjectId, ref: "Cliente" },
    entrada: { type: Number, min: 0, default: 0 },
    plazoMeses: { type: Number, min: 12, max: 120, required: function () { return this.tipo === "financiacion"; } },
    estado: { type: String, enum: ["pendiente", "aprobada", "rechazada"], default: "pendiente" },
    motivoRechazo: String,
  },
  { timestamps: true }
);

export default mongoose.model("Solicitud", solicitudSchema, "solicitudes");

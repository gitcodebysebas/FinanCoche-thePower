import mongoose from "mongoose";
import bcrypt from "bcrypt";
import archivoSchema from "./archivo.schema.js";

const usuarioSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 8, select: false },
    userName: { type: String, required: true, trim: true },
    userImg: archivoSchema,
    favoritos: [{ type: mongoose.Schema.Types.ObjectId, ref: "Vehiculo" }],
    role: { type: String, enum: ["user", "admin"], default: "user" },
  },
  { timestamps: true }
);

usuarioSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

export default mongoose.model("Usuario", usuarioSchema, "usuarios");

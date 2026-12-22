import { borrarSubidos } from "../utils/archivos.js";

export const manejarErrores = async (error, req, res, next) => {
    await borrarSubidos(req);
    console.error(error);
    if (error.code === 11000) return res.status(409).json({ message: "Ese registro ya existe" });
    if (["ValidationError", "CastError"].includes(error.name) || error.name === "MulterError")
        return res.status(400).json({ message: error.message });
    return res.status(500).json({ message: "Error interno del servidor" });
};

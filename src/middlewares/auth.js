import jwt from "jsonwebtoken";
import Usuario from "../api/models/Usuario.js";

export const isAuth = async (req, res, next) => {
    const token = req.headers.authorization?.replace("Bearer ", "");
    if (!token) return res.status(401).json({ message: "No autorizado" });
    try {
        const { id } = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await Usuario.findById(id);
    } catch {
        return res.status(401).json({ message: "Token no válido" });
    }
    if (!req.user) return res.status(401).json({ message: "No autorizado" });
    next();
};

export const isAdmin = (req, res, next) =>
    req.user.role === "admin" ? next() : res.status(403).json({ message: "Solo administradores" });

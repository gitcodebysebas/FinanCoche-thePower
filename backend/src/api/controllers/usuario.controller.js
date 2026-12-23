import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Usuario from "../models/Usuario.js";
import Cliente from "../models/Cliente.js";
import Vehiculo from "../models/Vehiculo.js";
import Solicitud from "../models/Solicitud.js";
import { aArchivo, borrarArchivos } from "../../utils/archivos.js";

export const register = async (req, res) => {
    const { email, password, userName } = req.body ?? {};
    const usuario = new Usuario({ email, password, userName });
    if (req.file) usuario.userImg = aArchivo(req.file);
  await usuario.save(); // email repetido -> 409
    const { password: _, ...datos } = usuario.toObject();
    res.status(201).json(datos);
};

export const login = async (req, res) => {
    const { email, password } = req.body ?? {};
    const usuario = await Usuario.findOne({ email: String(email).toLowerCase() }).select("+password");
    if (!usuario || !(await bcrypt.compare(String(password), usuario.password)))
        return res.status(401).json({ message: "Usuario o contraseña incorrecta" });

    const token = jwt.sign({ id: usuario._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    const { password: _, ...datos } = usuario.toObject();
    res.json({ token, usuario: datos });
};

export const getUsuarios = async (req, res) => res.json(await Usuario.find());

export const cambiarRol = async (req, res) => {
    const usuario = await Usuario.findByIdAndUpdate(
        req.params.id,
        { role: req.body?.role },
        { new: true, runValidators: true }
    );
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });
    res.json(usuario);
};

export const deleteUsuario = async (req, res) => {
    const { id } = req.params;
    if (req.user.role !== "admin" && req.user.id !== id)
        return res.status(403).json({ message: "No puedes eliminar esta cuenta" });

    const usuario = await Usuario.findById(id);
        if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });

    const cliente = await Cliente.findOneAndDelete({ usuario: id });
    await borrarArchivos(cliente?.documentos, "authenticated");

    const reservas = await Solicitud.find({ usuario: id, estado: "aprobada" });
    await Vehiculo.updateMany(
        { _id: { $in: reservas.map((s) => s.vehiculo) }, estado: "reservado" },
        { estado: "disponible" }
    );

    const vehiculos = await Vehiculo.find({ propietario: id, estado: { $ne: "vendido" } });
    const ids = vehiculos.map((v) => v._id);
    await Solicitud.updateMany(
        { vehiculo: { $in: ids } },
        { estado: "rechazada", motivoRechazo: "Vehículo retirado" }
    );
    const propias = await Solicitud.find({ usuario: id });
    await borrarArchivos(propias.flatMap((s) => s.fiador?.documentos ?? []), "authenticated");
    await Solicitud.deleteMany({ usuario: id });
    await borrarArchivos(vehiculos.flatMap((v) => v.imagenes));
    await Vehiculo.deleteMany({ _id: { $in: ids } });

    await borrarArchivos([usuario.userImg]);
    await usuario.deleteOne();
    res.json({ message: "Usuario eliminado" });
};

export const getMe = async (req, res) => res.json(req.user);

// FAVORITOS del usuario que ha iniciado sesión, solo coches que siguen a la venta!
export const getFavoritos = async (req, res) => {
    const usuario = await Usuario.findById(req.user._id).populate({
        path: "favoritos",
        match: { revision: "aprobado", estado: "disponible" },
        select: "-propietario -matricula -motivoRechazo",
    });
    res.json(usuario.favoritos);
};

export const addFavorito = async (req, res) => {
    const { id } = req.params;
    if (!(await Vehiculo.exists({ _id: id, revision: "aprobado", estado: "disponible" })))
        return res.status(404).json({ message: "Vehículo no disponible" });
    await Usuario.updateOne({ _id: req.user._id }, { $addToSet: { favoritos: id } });
    res.json({ message: "Añadido a favoritos" });
};

export const removeFavorito = async (req, res) => {
    await Usuario.updateOne({ _id: req.user._id }, { $pull: { favoritos: req.params.id } });
    res.json({ message: "Quitado de favoritos" });
};

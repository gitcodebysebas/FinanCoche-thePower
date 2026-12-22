import Vehiculo from "../models/Vehiculo.js";
import Solicitud from "../models/Solicitud.js";
import { aArchivo, borrarArchivos } from "../../utils/archivos.js";

// Solo estos campos se aceptan del cliente (nunca revision, estado o propietario)
const CAMPOS = ["matricula", "marca", "modelo", "anio", "km", "combustible", "cambio", "color", "precio"];
const filtrar = (body = {}) => Object.fromEntries(CAMPOS.filter((c) => c in body).map((c) => [c, body[c]]));
const PRIVADOS = "-propietario -matricula -motivoRechazo";

// COMPRAR: catálogo público
export const getCatalogo = async (req, res) =>
    res.json(await Vehiculo.find({ revision: "aprobado", estado: "disponible" }).select(PRIVADOS));

export const getMisVehiculos = async (req, res) =>
    res.json(await Vehiculo.find({ propietario: req.user._id }));

export const getPendientes = async (req, res) =>
    res.json(await Vehiculo.find({ revision: "pendiente" }).populate("propietario", "userName email"));

// VENDER: el usuario sube su coche y queda pendiente
export const postVehiculo = async (req, res) => {
    if (!req.files?.length) return res.status(400).json({ message: "Sube al menos una foto" });
    const vehiculo = await Vehiculo.create({
    ...filtrar(req.body),
    propietario: req.user._id,
    imagenes: req.files.map(aArchivo),
    });
    res.status(201).json(vehiculo);
};

export const updateVehiculo = async (req, res) => {
    const vehiculo = await Vehiculo.findById(req.params.id);
    if (!vehiculo) return res.status(404).json({ message: "Vehículo no encontrado" });
    const esAdmin = req.user.role === "admin";
    if (!esAdmin && !vehiculo.propietario.equals(req.user._id))
    return res.status(403).json({ message: "No es tu vehículo" });
    if (!esAdmin && vehiculo.estado !== "disponible")
    return res.status(409).json({ message: "Ya está reservado o vendido" });

    vehiculo.set(filtrar(req.body));
  if (!esAdmin) vehiculo.revision = "pendiente"; // si el dueño cambia algo, se revisa otra vez
    if (esAdmin && req.body?.estado) vehiculo.estado = req.body.estado;
    await vehiculo.save();
    res.json(vehiculo);
};

// ADMIN: aprobar o rechazar
export const revisarVehiculo = async (req, res) => {
    const { revision, motivoRechazo } = req.body ?? {};
    if (!["aprobado", "rechazado"].includes(revision))
    return res.status(400).json({ message: "revision debe ser aprobado o rechazado" });
    const vehiculo = await Vehiculo.findOneAndUpdate(
    { _id: req.params.id, revision: "pendiente" },
    { revision, motivoRechazo: revision === "rechazado" ? motivoRechazo : "" },
    { new: true }
    );
    if (!vehiculo) return res.status(404).json({ message: "No hay vehículo pendiente con ese id" });
    res.json(vehiculo);
};

export const deleteVehiculo = async (req, res) => {
    const vehiculo = await Vehiculo.findById(req.params.id);
    if (!vehiculo) return res.status(404).json({ message: "Vehículo no encontrado" });
    if (req.user.role !== "admin" && !vehiculo.propietario.equals(req.user._id))
        return res.status(403).json({ message: "No es tu vehículo" });
    if (vehiculo.estado !== "disponible")
        return res.status(409).json({ message: "No se puede borrar: reservado o vendido" });

    await Solicitud.updateMany({ vehiculo: vehiculo._id }, { estado: "rechazada", motivoRechazo: "Vehículo retirado" });
    await borrarArchivos(vehiculo.imagenes);
    await vehiculo.deleteOne();
    res.json({ message: "Vehículo eliminado" });
};

export const getVehiculo = async (req, res) => {
    const vehiculo = await Vehiculo.findOne({
        _id: req.params.id, revision: "aprobado", estado: "disponible",
    }).select(PRIVADOS);
    if (!vehiculo) return res.status(404).json({ message: "Vehículo no encontrado" });
    res.json(vehiculo);
};

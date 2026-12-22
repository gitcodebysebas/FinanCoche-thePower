import Solicitud from "../models/Solicitud.js";
import Vehiculo from "../models/Vehiculo.js";
import Cliente, { TIPOS_DOCUMENTO } from "../models/Cliente.js";

// COMPRAR o FINANCIAR
export const postSolicitud = async (req, res) => {
    const { tipo, vehiculo, entrada, plazoMeses } = req.body ?? {};
    const coche = await Vehiculo.findOne({ _id: vehiculo, revision: "aprobado", estado: "disponible" });
    if (!coche) return res.status(404).json({ message: "Vehículo no disponible" });
    if (coche.propietario.equals(req.user._id))
    return res.status(400).json({ message: "No puedes comprar tu propio coche" });

    if (Number(entrada ?? 0) >= coche.precio)
        return res.status(400).json({ message: "La entrada debe ser menor que el precio" });

    const cliente = await Cliente.findOne({ usuario: req.user._id });
    const completa = TIPOS_DOCUMENTO.every((t) => cliente?.documentos.some((d) => d.tipo === t));
    if (tipo === "financiacion" && !completa)
    return res.status(400).json({ message: "Completa tu perfil y sube tu documentación" });

    const repetida = await Solicitud.exists({ usuario: req.user._id, vehiculo, estado: "pendiente" });
    if (repetida) return res.status(409).json({ message: "Ya tienes una solicitud pendiente" });

    const solicitud = await Solicitud.create({
        tipo, vehiculo, entrada, plazoMeses, usuario: req.user._id, cliente: cliente?._id,
    });
    res.status(201).json(solicitud);
};

export const getMisSolicitudes = async (req, res) =>
    res.json(await Solicitud.find({ usuario: req.user._id }).populate("vehiculo", "marca modelo precio"));

export const getSolicitudes = async (req, res) =>
    res.json(await Solicitud.find().populate("usuario", "userName email").populate("vehiculo cliente", "-documentos"));

// ADMIN: aprobar o rechazar
export const resolverSolicitud = async (req, res) => {
    const { estado, motivoRechazo } = req.body ?? {};
    if (!["aprobada", "rechazada"].includes(estado))
    return res.status(400).json({ message: "estado debe ser aprobada o rechazada" });

    const solicitud = await Solicitud.findOne({ _id: req.params.id, estado: "pendiente" });
    if (!solicitud) return res.status(404).json({ message: "No hay solicitud pendiente con ese id" });

    if (estado === "aprobada") {
    // Reserva atómica: evita aprobar dos solicitudes para el mismo coche
    const coche = await Vehiculo.findOneAndUpdate(
        { _id: solicitud.vehiculo, estado: "disponible", revision: "aprobado" },
        { estado: "reservado" }
    );
    if (!coche) return res.status(409).json({ message: "El coche ya no está disponible" });
    }

    solicitud.set({ estado, motivoRechazo: estado === "rechazada" ? motivoRechazo : "" });
    await solicitud.save();
    res.json(solicitud);
};
import Solicitud from "../models/Solicitud.js";
import Vehiculo from "../models/Vehiculo.js";
import Cliente, { TIPOS_DOCUMENTO } from "../models/Cliente.js";
import { aArchivo, borrarSubidos, enlaceTemporal } from "../../utils/archivos.js";

const documentacionCompleta = (cliente) =>
    TIPOS_DOCUMENTO.every((t) => cliente?.documentos.some((d) => d.tipo === t));

// FINANCIAR un coche que no está en el catálogo
const financiarCocheExterno = async (req, res) => {
    const { cocheExterno, entrada, plazoMeses } = req.body;
    if (Number(entrada ?? 0) >= Number(cocheExterno.precio))
        return res.status(400).json({ message: "La entrada debe ser menor que el precio" });

    const cliente = await Cliente.findOne({ usuario: req.user._id });
    if (!documentacionCompleta(cliente))
        return res.status(400).json({ message: "Completa tu perfil y sube tu documentación" });

    const repetida = await Solicitud.exists({ usuario: req.user._id, cocheExterno: { $exists: true }, estado: "pendiente" });
    if (repetida) return res.status(409).json({ message: "Ya tienes una financiación en estudio para tu coche" });

    const solicitud = await Solicitud.create({
        tipo: "financiacion", cocheExterno, entrada, plazoMeses, usuario: req.user._id, cliente: cliente._id,
    });
    res.status(201).json(solicitud);
};

// COMPRAR o FINANCIAR
export const postSolicitud = async (req, res) => {
    if (req.body?.cocheExterno) return financiarCocheExterno(req, res);
    const { tipo, vehiculo, entrada, plazoMeses } = req.body ?? {};
    const coche = await Vehiculo.findOne({ _id: vehiculo, revision: "aprobado", estado: "disponible" });
    if (!coche) return res.status(404).json({ message: "Vehículo no disponible" });
    if (coche.propietario.equals(req.user._id))
    return res.status(400).json({ message: "No puedes comprar tu propio coche" });

    if (Number(entrada ?? 0) >= coche.precio)
        return res.status(400).json({ message: "La entrada debe ser menor que el precio" });

    const cliente = await Cliente.findOne({ usuario: req.user._id });
    if (tipo === "financiacion" && !documentacionCompleta(cliente))
    return res.status(400).json({ message: "Completa tu perfil y sube tu documentación" });

    const repetida = await Solicitud.exists({ usuario: req.user._id, vehiculo, estado: "pendiente" });
    if (repetida) return res.status(409).json({ message: "Ya tienes una solicitud pendiente" });

    const solicitud = await Solicitud.create({
        tipo, vehiculo, entrada, plazoMeses, usuario: req.user._id, cliente: cliente?._id,
    });
    res.status(201).json(solicitud);
};

export const getMisSolicitudes = async (req, res) =>
    res.json(await Solicitud.find({ usuario: req.user._id }).select("-fiador.documentos").populate("vehiculo", "marca modelo precio"));

export const getSolicitudes = async (req, res) =>
    res.json(await Solicitud.find().select("-fiador.documentos").populate("usuario", "userName email").populate("vehiculo cliente", "-documentos"));

// ADMIN: aprobar o rechazar
export const resolverSolicitud = async (req, res) => {
    const { estado, motivoRechazo } = req.body ?? {};
    if (!["aprobada", "rechazada"].includes(estado))
    return res.status(400).json({ message: "estado debe ser aprobada o rechazada" });

    const solicitud = await Solicitud.findOne({ _id: req.params.id, estado: "pendiente" });
    if (!solicitud) return res.status(404).json({ message: "No hay solicitud pendiente con ese id" });

    if (estado === "aprobada" && solicitud.vehiculo) {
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

// USUARIO: añade un fiador a una financiación rechazada y vuelve a estudio
export const añadirFiador = async (req, res) => {
    // Si no se puede aceptar, hay que borrar lo ya subido a Cloudinary
    const rechazar = async (codigo, message) => {
        await borrarSubidos(req);
        return res.status(codigo).json({ message });
    };

    const solicitud = await Solicitud.findOne({
        _id: req.params.id, usuario: req.user._id, tipo: "financiacion", estado: "rechazada",
    });
    if (!solicitud) return rechazar(404, "No hay una financiación rechazada con ese id");
    if (solicitud.fiador) return rechazar(409, "Esta solicitud ya se estudió con un fiador");
    if (!TIPOS_DOCUMENTO.every((t) => req.files?.[t]))
        return rechazar(400, "Sube el DNI por las dos caras y la nómina del fiador");

    if (solicitud.vehiculo) {
        const libre = await Vehiculo.exists({ _id: solicitud.vehiculo, estado: "disponible", revision: "aprobado" });
        if (!libre) return rechazar(409, "El coche ya no está disponible");
        const repetida = await Solicitud.exists({ usuario: req.user._id, vehiculo: solicitud.vehiculo, estado: "pendiente" });
        if (repetida) return rechazar(409, "Ya tienes una solicitud en estudio para este coche");
    }

    const { nombre, apellidos, telefono, ingresosMensuales } = req.body ?? {};
    solicitud.fiador = {
        nombre, apellidos, telefono, ingresosMensuales,
        documentos: TIPOS_DOCUMENTO.map((tipo) => ({ ...aArchivo(req.files[tipo][0]), tipo })),
    };
    solicitud.set({ estado: "pendiente", motivoRechazo: "" });
    await solicitud.save();
    res.json({ message: "Fiador añadido. Tu financiación vuelve a estar en estudio" });
};

// ADMIN: documentos del fiador con enlaces que caducan
export const getDocumentosFiador = async (req, res) => {
    const solicitud = await Solicitud.findById(req.params.id);
    if (!solicitud?.fiador) return res.status(404).json({ message: "Sin fiador" });
    res.json(solicitud.fiador.documentos.map((d) => ({ tipo: d.tipo, url: enlaceTemporal(d) })));
};

import Cliente from "../models/Cliente.js";
import { aArchivo, enlaceTemporal } from "../../utils/archivos.js";

const CAMPOS = ["nombre", "apellidos", "telefono", "ciudad", "ingresosMensuales", "situacionLaboral"];
const resumen = (cliente) => {
    const { documentos, ...datos } = cliente.toObject();
    return { ...datos, numDocumentos: documentos.length };
};

// Crea o actualiza mi perfil y añade los documentos que se suban
export const guardarMiPerfil = async (req, res) => {
    const cliente = (await Cliente.findOne({ usuario: req.user._id })) ?? new Cliente({ usuario: req.user._id });
    for (const campo of CAMPOS) if (req.body?.[campo] !== undefined) cliente[campo] = req.body[campo];
    cliente.documentos.push(...(req.files ?? []).map(aArchivo));
    await cliente.save();
    res.json(resumen(cliente));
};

export const getMiPerfil = async (req, res) => {
    const cliente = await Cliente.findOne({ usuario: req.user._id });
    if (!cliente) return res.status(404).json({ message: "Aún no tienes perfil" });
    res.json(resumen(cliente));
};

// ADMIN: ver documentación con enlaces que caducan
export const getDocumentos = async (req, res) => {
    const cliente = await Cliente.findById(req.params.id);
    if (!cliente) return res.status(404).json({ message: "Cliente no encontrado" });
    res.json(cliente.documentos.map(enlaceTemporal));
};
import cloudinary from "../config/cloudinary.js";

const FORMATOS = { "application/pdf": "pdf", "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export const aArchivo = (file) => ({
    url: file.path,
    publicId: file.filename,
    formato: FORMATOS[file.mimetype],
});

export const borrarArchivos = (archivos = [], type = "upload") =>
    Promise.allSettled(
        archivos.filter((a) => a?.publicId).map((a) => cloudinary.uploader.destroy(a.publicId, { type }))
    );

export const borrarSubidos = (req) => {
    // req.files es un array (.array) o un objeto por campo (.fields)
    const files = req.file ? [req.file] : Object.values(req.files ?? {}).flat();
    const privado = req.originalUrl.startsWith("/api/clientes") || req.originalUrl.includes("/fiador");
    const type = privado ? "authenticated" : "upload";
    return borrarArchivos(files.map(aArchivo), type);
};

// Enlace temporal (10 min) para que el admin vea un documento privado
export const enlaceTemporal = ({ publicId, formato }) =>
    cloudinary.utils.private_download_url(publicId, formato, {
        type: "authenticated",
        expires_at: Math.floor(Date.now() / 1000) + 600,
    });